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

export interface MissingAddressNoticeData {
  id: string;
  title: string;
  message: string;
  focusInputId?: string;
  timestamp: number;
}

export interface SubmitOrderOptions {
  orderId?: string;
  transferCode?: string;
  gatewayTransactionId?: string;
  webhookVerified?: boolean;
  webhookVerifiedAt?: string;
  webhookGateway?: 'vnpay' | 'vietqr' | 'momo';
}

interface CartContextType {
  items: CartItem[];
  selectedItemIds: string[];
  selectedItems: CartItem[];
  toggleItemSelection: (itemId: string) => void;
  toggleSelectAllItems: () => void;
  removeSelectedItems: () => void;
  addToCart: (
    product: PlantProduct,
    quantity?: number,
    selectedPotVariant?: { id: string; name: string; extraPrice: number },
    openCartPage?: boolean
  ) => boolean;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  selectedSubtotal: number;
  selectedDiscount: number;
  selectedShippingFee: number;
  selectedTotal: number;
  totalItems: number;
  selectedTotalQuantity: number;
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
  missingAddressNotice: MissingAddressNoticeData | null;
  triggerMissingAddressNotice: (payload?: {
    title?: string;
    message?: string;
    focusInputId?: string;
  }) => void;
  dismissMissingAddressNotice: () => void;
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
  markOrderPaidByWebhook: (
    orderId: string,
    details: {
      transactionId?: string;
      gateway?: 'vnpay' | 'vietqr' | 'momo';
      verifiedAt?: string;
    }
  ) => void;
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;
  submitOrder: (
    customer: CustomerInfo,
    paymentMethod: PaymentMethod,
    options?: SubmitOrderOptions
  ) => Promise<Order>;
  deliveryPreviewAddress: { city: string; district: string; address: string };
  setDeliveryPreviewAddress: React.Dispatch<
    React.SetStateAction<{ city: string; district: string; address: string }>
  >;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_PREFIX = '3l_tech_cart_v2_';
const CART_SELECTED_PREFIX = '3l_tech_cart_selected_v1_';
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

  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(() => {
    if (!currentUser?.id) return [];
    try {
      const savedSelected = localStorage.getItem(`${CART_SELECTED_PREFIX}${currentUser.id}`);
      if (savedSelected) {
        const parsed = JSON.parse(savedSelected);
        if (Array.isArray(parsed)) return parsed;
      }
      const savedCart = localStorage.getItem(`${CART_STORAGE_PREFIX}${currentUser.id}`);
      if (savedCart) {
        const parsedCart: CartItem[] = JSON.parse(savedCart);
        return parsedCart.map((i) => i.id);
      }
      return [];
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
  const [missingAddressNotice, setMissingAddressNotice] =
    useState<MissingAddressNoticeData | null>(null);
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
  const addressNoticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (addressNoticeTimerRef.current) clearTimeout(addressNoticeTimerRef.current);
    };
  }, []);

  const navigateToCartPage = () => {
    setIsCartOpen(false);
    if (window.location.hash !== '#cart') {
      window.location.hash = 'cart';
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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

  const dismissMissingAddressNotice = () => {
    if (addressNoticeTimerRef.current) clearTimeout(addressNoticeTimerRef.current);
    setMissingAddressNotice(null);
  };

  const triggerMissingAddressNotice = (payload?: {
    title?: string;
    message?: string;
    focusInputId?: string;
  }) => {
    if (addressNoticeTimerRef.current) clearTimeout(addressNoticeTimerRef.current);
    setMissingAddressNotice({
      id: `addr-${Date.now()}`,
      title: payload?.title || 'Chưa nhập địa chỉ chi tiết',
      message:
        payload?.message ||
        'Vui lòng nhập đầy đủ số nhà, tên đường, tòa nhà hoặc khu công nghiệp để xác nhận giao hàng chính xác.',
      focusInputId: payload?.focusInputId,
      timestamp: Date.now()
    });
    addressNoticeTimerRef.current = setTimeout(() => {
      setMissingAddressNotice(null);
    }, 5500);
  };

  // Load user-scoped cart and checked selections when auth state changes
  useEffect(() => {
    if (!currentUser?.id) {
      setItems([]);
      setSelectedItemIds([]);
      setCoupon(null);
      setToastNotification(null);
      return;
    }
    try {
      const saved = localStorage.getItem(`${CART_STORAGE_PREFIX}${currentUser.id}`);
      const loadedItems: CartItem[] = saved ? JSON.parse(saved) : [];
      setItems(loadedItems);

      const savedSel = localStorage.getItem(`${CART_SELECTED_PREFIX}${currentUser.id}`);
      if (savedSel) {
        const parsedSel: string[] = JSON.parse(savedSel);
        const validIds = new Set(loadedItems.map((i) => i.id));
        setSelectedItemIds(parsedSel.filter((id) => validIds.has(id)));
      } else {
        setSelectedItemIds(loadedItems.map((i) => i.id));
      }
    } catch {
      setItems([]);
      setSelectedItemIds([]);
    }
  }, [currentUser?.id]);

  // Sync authenticated user's cart to localStorage and prune orphaned selections
  useEffect(() => {
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(`${CART_STORAGE_PREFIX}${currentUser.id}`, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
    const validIds = new Set(items.map((i) => i.id));
    setSelectedItemIds((prev) => {
      const filtered = prev.filter((id) => validIds.has(id));
      return filtered.length === prev.length ? prev : filtered;
    });
  }, [items, currentUser?.id]);

  // Persist selected cart item IDs per user
  useEffect(() => {
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(`${CART_SELECTED_PREFIX}${currentUser.id}`, JSON.stringify(selectedItemIds));
    } catch (e) {
      console.error('Failed to save selected cart items', e);
    }
  }, [selectedItemIds, currentUser?.id]);

  // Sync orders to local storage
  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }, [orders]);

  const toggleItemSelection = (itemId: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const toggleSelectAllItems = () => {
    if (items.length === 0) return;
    const allSelected = items.every((i) => selectedItemIds.includes(i.id));
    if (allSelected) {
      setSelectedItemIds([]);
    } else {
      setSelectedItemIds(items.map((i) => i.id));
    }
  };

  const removeSelectedItems = () => {
    const toRemove = new Set(selectedItemIds);
    setItems((prev) => prev.filter((item) => !toRemove.has(item.id)));
    setSelectedItemIds([]);
  };

  const addToCart = (
    product: PlantProduct,
    quantity = 1,
    selectedPotVariant?: { id: string; name: string; extraPrice: number },
    openCartPage = false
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

    // Ensure newly added item is ticked for payment
    setSelectedItemIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));

    triggerCartShake();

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

    if (openCartPage) {
      navigateToCartPage();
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
    setSelectedItemIds((prev) => prev.filter((id) => id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    setSelectedItemIds([]);
    setCoupon(null);
  };

  const freeShippingThreshold = 2000000;

  // Full cart sums
  const subtotal = items.reduce((sum, item) => {
    const itemPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
    return sum + itemPrice * item.quantity;
  }, 0);

  let discount = 0;
  if (coupon && subtotal > 0) {
    if (coupon.discountPercent) {
      discount = Math.round((subtotal * coupon.discountPercent) / 100);
    } else if (coupon.discountAmount) {
      discount = coupon.discountAmount;
    }
  }

  let shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 60000;
  if (coupon?.code === 'FREESHIP' && subtotal >= (coupon.minOrder || 0)) {
    shippingFee = 0;
    discount = 0;
  }

  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // Selected items sums (for selective checkout)
  const selectedItems = useMemo(() => {
    const idSet = new Set(selectedItemIds);
    return items.filter((item) => idSet.has(item.id));
  }, [items, selectedItemIds]);

  const selectedSubtotal = useMemo(() => {
    return selectedItems.reduce((sum, item) => {
      const itemPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
      return sum + itemPrice * item.quantity;
    }, 0);
  }, [selectedItems]);

  let selectedDiscount = 0;
  if (coupon && selectedSubtotal > 0) {
    if (coupon.discountPercent) {
      selectedDiscount = Math.round((selectedSubtotal * coupon.discountPercent) / 100);
    } else if (coupon.discountAmount) {
      selectedDiscount = Math.min(coupon.discountAmount, selectedSubtotal);
    }
  }

  let selectedShippingFee =
    selectedSubtotal >= freeShippingThreshold || selectedSubtotal === 0 ? 0 : 60000;
  if (coupon?.code === 'FREESHIP' && selectedSubtotal > 0 && selectedSubtotal >= (coupon.minOrder || 0)) {
    selectedShippingFee = 0;
    selectedDiscount = 0;
  }

  const selectedTotal = Math.max(0, selectedSubtotal - selectedDiscount + selectedShippingFee);
  const selectedTotalQuantity = selectedItems.reduce((sum, item) => sum + item.quantity, 0);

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
    const checkSubtotal = selectedSubtotal > 0 ? selectedSubtotal : subtotal;
    if (found.minOrder && checkSubtotal < found.minOrder) {
      return {
        success: false,
        message: `Mã này chỉ áp dụng cho phần sản phẩm đã chọn từ ${found.minOrder.toLocaleString('vi-VN')}₫ trở lên.`
      };
    }
    setCoupon(found);
    return { success: true, message: `Áp dụng thành công: ${found.description}` };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const submitOrder = async (
    customer: CustomerInfo,
    paymentMethod: PaymentMethod,
    options?: SubmitOrderOptions
  ): Promise<Order> => {
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const orderId = options?.orderId || `3L-${randomDigits}`;
    const invoiceNumDigits = orderId.replace(/\D/g, '') || String(randomDigits);
    const invoiceNumber = `HD-${new Date().getFullYear()}-${invoiceNumDigits}`;
    const transferCode = options?.transferCode || `3LTECH${invoiceNumDigits}`;

    const orderItems = selectedItems.length > 0 ? selectedItems : items;
    const orderSubtotal = selectedItems.length > 0 ? selectedSubtotal : subtotal;
    const orderDiscount = selectedItems.length > 0 ? selectedDiscount : discount;
    const orderShippingFee = selectedItems.length > 0 ? selectedShippingFee : shippingFee;
    const orderTotal = selectedItems.length > 0 ? selectedTotal : total;

    const est = calculateShippingEstimate({
      city: customer.city,
      district: customer.district,
      address: customer.address,
      items: orderItems
    });

    const isPaid =
      paymentMethod === 'card' || Boolean(options?.webhookVerified);

    const newOrder: Order = {
      id: orderId,
      invoiceNumber,
      userId: currentUser?.id,
      createdAt: new Date().toISOString(),
      items: [...orderItems],
      customer,
      paymentMethod,
      paymentStatus: isPaid ? 'paid' : 'pending',
      transferCode,
      gatewayTransactionId: options?.gatewayTransactionId,
      webhookVerified: Boolean(options?.webhookVerified),
      webhookVerifiedAt: options?.webhookVerifiedAt,
      webhookGateway: options?.webhookGateway,
      subtotal: orderSubtotal,
      discount: orderDiscount,
      shippingFee: orderShippingFee,
      total: orderTotal,
      appliedCoupon: coupon?.code,
      deliveryStatus: 'confirmed',
      shippingEstimate: {
        zoneLabel: est.zoneLabel,
        durationLabel: est.durationLabel,
        estimatedDateRange: est.estimatedDateRange,
        methodLabel: est.methodLabel
      }
    };

    if (paymentMethod === 'vnpay' || paymentMethod === 'vietqr' || paymentMethod === 'momo') {
      fetch('/api/payments/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          transferCode,
          expectedAmount: orderTotal,
          gateway: paymentMethod
        })
      }).catch(() => {});
    }

    setOrders((prev) => [newOrder, ...prev]);
    setCurrentOrder(newOrder);

    // Only remove purchased (selected) items from the cart; keep unchecked items untouched
    const orderedIds = new Set(orderItems.map((i) => i.id));
    setItems((prev) => prev.filter((item) => !orderedIds.has(item.id)));
    setSelectedItemIds([]);
    setCoupon(null);
    setIsCheckoutOpen(false);

    try {
      appendActivityLog({
        actor: `Khách hàng ${customer.fullName}`,
        actorRole: 'customer',
        category: 'order',
        action: 'CREATE_ORDER',
        title: `Đơn hàng mới tiếp nhận #${orderId}`,
        description: `Khách hàng đặt mua ${orderItems.length} thiết bị, tổng tiền ${orderTotal.toLocaleString('vi-VN')}₫ qua hình thức ${paymentMethod.toUpperCase()}${options?.webhookVerified ? ' (Đã xác thực Webhook)' : ''}.`,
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

  const markOrderPaidByWebhook = (
    orderId: string,
    details: {
      transactionId?: string;
      gateway?: 'vnpay' | 'vietqr' | 'momo';
      verifiedAt?: string;
    }
  ) => {
    const verifiedAt = details.verifiedAt || new Date().toISOString();
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              paymentStatus: 'paid',
              webhookVerified: true,
              gatewayTransactionId: details.transactionId || o.gatewayTransactionId,
              webhookGateway: details.gateway || o.webhookGateway,
              webhookVerifiedAt: verifiedAt
            }
          : o
      )
    );
    setCurrentOrder((prev) =>
      prev && prev.id === orderId
        ? {
            ...prev,
            paymentStatus: 'paid',
            webhookVerified: true,
            gatewayTransactionId: details.transactionId || prev.gatewayTransactionId,
            webhookGateway: details.gateway || prev.webhookGateway,
            webhookVerifiedAt: verifiedAt
          }
        : prev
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
        selectedItemIds,
        selectedItems,
        toggleItemSelection,
        toggleSelectAllItems,
        removeSelectedItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        discount,
        shippingFee,
        total,
        selectedSubtotal,
        selectedDiscount,
        selectedShippingFee,
        selectedTotal,
        totalItems,
        selectedTotalQuantity,
        freeShippingThreshold,
        coupon,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        openCart: navigateToCartPage,
        closeCart: () => setIsCartOpen(false),
        isCartShaking,
        toastNotification,
        dismissToast,
        missingAddressNotice,
        triggerMissingAddressNotice,
        dismissMissingAddressNotice,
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
        markOrderPaidByWebhook,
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
