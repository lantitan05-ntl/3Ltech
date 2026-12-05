import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { PlantProduct, CartItem, Coupon, Order, CustomerInfo, PaymentMethod } from '../types';
import { AVAILABLE_COUPONS } from '../data/plants';
import { appendActivityLog } from '../data/activityLogs';
import { useAuth } from './AuthContext';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

export interface CartToastData {
  id: string;
  product: PlantProduct;
  quantity: number;
  selectedPotVariant?: { id: string; name: string; extraPrice: number };
  timestamp: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: PlantProduct,
    quantity?: number,
    selectedPotVariant?: { id: string; name: string; extraPrice: number },
    openDrawer?: boolean
  ) => boolean;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  totalItems: number;
  freeShippingThreshold: number;
  coupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isCartShaking: boolean;
  toastNotification: CartToastData | null;
  dismissToast: () => void;
  selectedProduct: PlantProduct | null;
  setSelectedProduct: (product: PlantProduct | null) => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  isCareGuideOpen: boolean;
  openCareGuide: () => void;
  closeCareGuide: () => void;
  isOrderLookupOpen: boolean;
  openOrderLookup: () => void;
  closeOrderLookup: () => void;
  orders: Order[];
  myOrders: Order[];
  updateOrderStatus: (orderId: string, status: Order['deliveryStatus']) => void;
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;
  submitOrder: (customer: CustomerInfo, paymentMethod: PaymentMethod) => Promise<Order>;
  deliveryPreviewAddress: { city: string; district: string; address: string };
  setDeliveryPreviewAddress: React.Dispatch<
    React.SetStateAction<{ city: string; district: string; address: string }>
  >;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_PREFIX = '3l_tech_cart_v1_';
const ORDERS_STORAGE_KEY = '3l_tech_orders_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, openAuth } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => {
    if (!currentUser?.id) return [];
    try {
      const saved = localStorage.getItem(`${CART_STORAGE_PREFIX}${currentUser.id}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartShaking, setIsCartShaking] = useState(false);
  const [toastNotification, setToastNotification] = useState<CartToastData | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<PlantProduct | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);
  const [isOrderLookupOpen, setIsOrderLookupOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [deliveryPreviewAddress, setDeliveryPreviewAddress] = useState({
    city: 'Hải Phòng',
    district: 'An Dương (P. An Phong)',
    address: ''
  });

  const shakeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerCartShake = () => {
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    setIsCartShaking(true);
    shakeTimerRef.current = setTimeout(() => {
      setIsCartShaking(false);
    }, 750);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastNotification(null);
  };

  // Load user-scoped cart when auth state changes; clear visible cart when logged out
  useEffect(() => {
    if (!currentUser?.id) {
      setItems([]);
      setCoupon(null);
      setToastNotification(null);
      return;
    }
    try {
      const saved = localStorage.getItem(`${CART_STORAGE_PREFIX}${currentUser.id}`);
      setItems(saved ? JSON.parse(saved) : []);
    } catch {
      setItems([]);
    }
  }, [currentUser?.id]);

  // Sync authenticated user's cart to localStorage
  useEffect(() => {
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(`${CART_STORAGE_PREFIX}${currentUser.id}`, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items, currentUser?.id]);

  // Sync orders to local storage
  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }, [orders]);

  const addToCart = (
    product: PlantProduct,
    quantity = 1,
    selectedPotVariant?: { id: string; name: string; extraPrice: number },
    openDrawer = false
  ): boolean => {
    if (!currentUser) {
      openAuth(
        'login',
        'Vui lòng đăng nhập hoặc đăng ký tài khoản (Khách hàng, Nhân viên hoặc Admin) để thêm và xem sản phẩm trong giỏ hàng.'
      );
      return false;
    }

    const itemId = selectedPotVariant ? `${product.id}-${selectedPotVariant.id}` : product.id;
    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === itemId);
      if (existing) {
        return prevItems.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { id: itemId, product, quantity, selectedPotVariant }];
    });

    // 1. Trigger gentle cart shake animation
    triggerCartShake();

    // 2. Trigger toast notification
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastNotification({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      product,
      quantity,
      selectedPotVariant,
      timestamp: Date.now()
    });

    toastTimerRef.current = setTimeout(() => {
      setToastNotification(null);
    }, 4200);

    // Optional immediate drawer open
    if (openDrawer) {
      setIsCartOpen(true);
    }

    return true;
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
  };

  const subtotal = items.reduce((sum, item) => {
    const itemPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
    return sum + itemPrice * item.quantity;
  }, 0);

  const freeShippingThreshold = 2000000; // Miễn phí vận chuyển cho đơn hàng từ 2.000.000₫

  let discount = 0;
  if (coupon) {
    if (coupon.discountPercent) {
      discount = Math.round((subtotal * coupon.discountPercent) / 100);
    } else if (coupon.discountAmount) {
      discount = coupon.discountAmount;
    }
  }

  // Base shipping fee: 60.000đ (bảo hiểm thiết bị mạng & điện tử), miễn phí nếu subtotal >= 2.000.000đ hoặc mã FREESHIP
  let shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 60000;
  if (coupon?.code === 'FREESHIP' && subtotal >= (coupon.minOrder || 0)) {
    shippingFee = 0;
    discount = 0; // The discount is the free shipping itself
  }

  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const applyCoupon = (code: string) => {
    if (!currentUser) {
      openAuth('login', 'Vui lòng đăng nhập để sử dụng mã ưu đãi trong giỏ hàng.');
      return { success: false, message: 'Vui lòng đăng nhập tài khoản trước khi áp dụng mã.' };
    }
    const cleanCode = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Mã giảm giá không tồn tại hoặc đã hết hạn.' };
    }
    if (found.minOrder && subtotal < found.minOrder) {
      return {
        success: false,
        message: `Mã này chỉ áp dụng cho đơn hàng từ ${found.minOrder.toLocaleString('vi-VN')}₫ trở lên.`
      };
    }
    setCoupon(found);
    return { success: true, message: `Áp dụng thành công: ${found.description}` };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const submitOrder = async (customer: CustomerInfo, paymentMethod: PaymentMethod): Promise<Order> => {
    // Generate clean order code e.g. 3L-88294
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const orderId = `3L-${randomDigits}`;

    const est = calculateShippingEstimate({
      city: customer.city,
      district: customer.district,
      address: customer.address,
      items
    });

    const newOrder: Order = {
      id: orderId,
      userId: currentUser?.id,
      createdAt: new Date().toISOString(),
      items: [...items],
      customer,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      subtotal,
      discount,
      shippingFee,
      total,
      appliedCoupon: coupon?.code,
      deliveryStatus: 'confirmed',
      shippingEstimate: {
        zoneLabel: est.zoneLabel,
        durationLabel: est.durationLabel,
        estimatedDateRange: est.estimatedDateRange,
        methodLabel: est.methodLabel
      }
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    clearCart();
    setIsCheckoutOpen(false);

    try {
      appendActivityLog({
        actor: `Khách hàng ${customer.fullName}`,
        actorRole: 'customer',
        category: 'order',
        action: 'CREATE_ORDER',
        title: `Đơn hàng mới tiếp nhận #${orderId}`,
        description: `Khách hàng đặt mua ${items.length} thiết bị, tổng tiền ${total.toLocaleString('vi-VN')}₫ qua hình thức ${paymentMethod.toUpperCase()}.`,
        status: 'success',
        targetId: orderId,
        device: 'Trình duyệt Web Khách Hàng'
      });
    } catch (e) {
      console.error('Failed to log order activity:', e);
    }

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['deliveryStatus']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, deliveryStatus: status } : o))
    );
  };

  const myOrders = useMemo(() => {
    if (!currentUser) return [];
    const userEmail = (currentUser.email || '').trim().toLowerCase();
    const userPhone = (currentUser.phone || '').replace(/\D/g, '');

    return orders.filter((order) => {
      if (order.userId) {
        return order.userId === currentUser.id;
      }
      const orderEmail = (order.customer?.email || '').trim().toLowerCase();
      const orderPhone = (order.customer?.phone || '').replace(/\D/g, '');
      const matchEmail = Boolean(userEmail && orderEmail && userEmail === orderEmail);
      const matchPhone = Boolean(userPhone && orderPhone && userPhone === orderPhone);
      return matchEmail || matchPhone;
    });
  }, [orders, currentUser]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        discount,
        shippingFee,
        total,
        totalItems,
        freeShippingThreshold,
        coupon,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        isCartShaking,
        toastNotification,
        dismissToast,
        selectedProduct,
        setSelectedProduct,
        isCheckoutOpen,
        openCheckout: () => {
          if (!currentUser) {
            openAuth('login', 'Vui lòng đăng nhập hoặc đăng ký tài khoản trước khi tiến hành đặt hàng.');
            return;
          }
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        },
        closeCheckout: () => setIsCheckoutOpen(false),
        isCareGuideOpen,
        openCareGuide: () => setIsCareGuideOpen(true),
        closeCareGuide: () => setIsCareGuideOpen(false),
        isOrderLookupOpen,
        openOrderLookup: () => setIsOrderLookupOpen(true),
        closeOrderLookup: () => setIsOrderLookupOpen(false),
        orders,
        myOrders,
        updateOrderStatus,
        currentOrder,
        setCurrentOrder,
        submitOrder,
        deliveryPreviewAddress,
        setDeliveryPreviewAddress
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
