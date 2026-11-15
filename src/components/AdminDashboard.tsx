import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Package,
  ShoppingBag,
  Tag,
  DollarSign,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  ExternalLink,
  Search,
  Filter,
  Eye,
  LogOut,
  Sparkles,
  KeyRound,
  Pencil,
  Users,
  UserPlus,
  Lock,
  Unlock,
  TrendingUp,
  BarChart3,
  FileDown,
  X,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  Calendar,
  CreditCard,
  QrCode,
  Wallet,
  History,
  ClipboardList,
  Activity,
  FileText,
  AlertTriangle,
  Info,
  XCircle,
  RotateCcw,
  Download,
  RefreshCw,
  SlidersHorizontal,
  Star,
  Award,
  Trophy,
  MessageSquareQuote,
  ThumbsUp,
  EyeOff,
  Settings,
  Store,
  MapPin,
  Phone,
  Mail,
  User as UserIcon,
  Layers,
  Image as ImageIcon,
  BadgeDollarSign,
  Boxes,
  TicketPercent,
  Reply,
  Check,
  Leaf,
  Sprout,
  ArrowUpDown,
  PackageCheck,
  Send,
  Briefcase
} from 'lucide-react';
import { useAuth, ADMIN_CREDENTIALS, User } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PLANT_PRODUCTS } from '../data/plants';
import {
  PlantProduct,
  Order,
  PageId,
  PlantCategory,
  CareLevel,
  LightRequirement,
  ActivityLog,
  ActivityLogCategory,
  ActivityLogStatus,
  ActivityLogActorRole,
  ProductReview,
  ReviewStatus
} from '../types';
import { getActivityLogs, saveActivityLogs, appendActivityLog, INITIAL_ACTIVITY_LOGS } from '../data/activityLogs';
import { getStoredReviews, saveStoredReviews, recalculateSingleProductRating } from '../data/reviews';

interface AdminDashboardProps {
  onNavigate: (page: PageId) => void;
  products?: PlantProduct[];
  onUpdateProducts?: (products: PlantProduct[]) => void;
}

const PRESET_PLANT_IMAGES = [
  { label: 'Bonsai Mai Chiếu Thủy', path: '/src/assets/images/plant_water_jasmine_1794140395178.jpg' },
  { label: 'Cây Hạnh Phúc Đại Cát', path: '/src/assets/images/plant_fortune_tree_1794140394758.jpg' },
  { label: 'Đa Búp Đỏ Cẩm Thạch Ruby', path: '/src/assets/images/plant_ficus_ruby_1794140413786.jpg' },
  { label: 'Trầu Bà Thanh Xuân Xanadu', path: '/src/assets/images/plant_selloum_leaf_1794140411477.jpg' },
  { label: 'Cây Phú Quý Đỏ May Mắn', path: '/src/assets/images/plant_aglaonema_red_1794140429220.jpg' },
  { label: 'Bonsai Sanh Cổ Thụ Ôm Đá', path: '/src/assets/images/plant_sanh_bonsai_1794140429429.jpg' },
  { label: 'Cây Kim Tiền Để Bàn', path: '/src/assets/images/plant_office_zz_1794107120209.jpg' },
  { label: 'Cây Lan Ý Lọc Bức Xạ', path: '/src/assets/images/plant_office_peacelily_1794107134540.jpg' },
  { label: 'Trầu Bà Đế Vương Đỏ', path: '/src/assets/images/plant_office_imperial_red_1794107148898.jpg' },
  { label: 'Chậu Thạch Bích & Sen Đá', path: '/src/assets/images/plant_office_jade_succulent_1794107162908.jpg' },
  { label: 'Cỏ Lan Chi Dây Nhện', path: '/src/assets/images/plant_office_spider_plant_1794107178461.jpg' },
  { label: 'Bonsai Tùng Thông', path: '/src/assets/images/plant_bonsai_pine_1792897860886.jpg' },
  { label: 'Cây Trầu Bà Lá Xẻ (Monstera)', path: '/src/assets/images/plant_monstera_deliciosa_1792897860627.jpg' },
  { label: 'Cây Bàng Singapore', path: '/src/assets/images/plant_fiddle_leaf_1792897857914.jpg' },
  { label: 'Cây Kim Ngân', path: '/src/assets/images/plant_money_tree_1792897860982.jpg' },
  { label: 'Cây Lưỡi Hổ', path: '/src/assets/images/plant_snake_plant_1792897862584.jpg' },
  { label: 'Cây Đuôi Công Calathea', path: '/src/assets/images/plant_calathea_orbifolia_1792897913886.jpg' },
  { label: 'Chậu Gốm Sa Sành Bát Tràng', path: '/src/assets/images/ceramic_planter_pot_1792897914515.jpg' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onNavigate,
  products: parentProducts,
  onUpdateProducts: parentUpdateProducts
}) => {
  const { currentUser, isAdmin, login, logout, allUsers, addUser, updateUser, deleteUser } = useAuth();
  const { orders, updateOrderStatus } = useCart();

  // Activity Logs State & Persistence
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => getActivityLogs());
  const [logSearch, setLogSearch] = useState('');
  const [logCategoryFilter, setLogCategoryFilter] = useState<string>('all');
  const [logRoleFilter, setLogRoleFilter] = useState<string>('all');
  const [logStatusFilter, setLogStatusFilter] = useState<string>('all');
  const [logTimeFilter, setLogTimeFilter] = useState<string>('all');

  // Modal: Log Detail
  const [selectedLogDetail, setSelectedLogDetail] = useState<ActivityLog | null>(null);

  // Modal: Add Manual Activity Note
  const [isAddLogNoteOpen, setIsAddLogNoteOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteDesc, setNoteDesc] = useState('');
  const [noteCategory, setNoteCategory] = useState<ActivityLogCategory>('system');
  const [noteStatus, setNoteStatus] = useState<ActivityLogStatus>('info');

  // Modal: Reset / Clear Logs Confirmation
  const [isResetLogsModalOpen, setIsResetLogsModalOpen] = useState(false);

  // Admin gate form state
  const [adminUserInput, setAdminUserInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminLoginError, setAdminLoginError] = useState<string | null>(null);

  const handleAdminGateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError(null);
    const res = login(adminUserInput, adminPassInput);
    if (!res.success) {
      setAdminLoginError(res.message);
    } else {
      const newLog = appendActivityLog({
        actor: 'Admin (Quản trị viên)',
        actorRole: 'admin',
        category: 'auth',
        action: 'LOGIN_ADMIN',
        title: 'Đăng nhập vào Bảng Quản Trị',
        description: 'Quản trị viên đăng nhập thành công vào phiên làm việc.',
        status: 'success'
      });
      setActivityLogs((prev) => [newLog, ...prev]);
    }
  };

  // Active Tab: products, revenue, reviews, accounts, orders, logs, vouchers, settings
  const [activeTab, setActiveTab] = useState<'products' | 'revenue' | 'reviews' | 'accounts' | 'orders' | 'logs' | 'vouchers' | 'settings'>('products');

  // ==========================================
  // REVIEWS & PRODUCT RANKING STATES
  // ==========================================
  const [reviews, setReviews] = useState<ProductReview[]>(() => getStoredReviews());
  const [reviewsSubTab, setReviewsSubTab] = useState<'ranking' | 'list'>('ranking');

  // Ranking filters
  const [rankingSearch, setRankingSearch] = useState('');
  const [rankingCatFilter, setRankingCatFilter] = useState<string>('all');
  const [rankingSort, setRankingSort] = useState<'rating_desc' | 'reviews_desc' | 'rating_asc' | 'name_asc'>('rating_desc');

  // Reviews list filters
  const [reviewSearch, setReviewSearch] = useState('');
  const [reviewProductFilter, setReviewProductFilter] = useState<string>('all');
  const [reviewRatingFilter, setReviewRatingFilter] = useState<string>('all');
  const [reviewStatusFilter, setReviewStatusFilter] = useState<string>('all');

  // Modal: Edit Product Ranking / Star Score
  const [editingRankProduct, setEditingRankProduct] = useState<PlantProduct | null>(null);
  const [rankRating, setRankRating] = useState<number>(5.0);
  const [rankReviewCount, setRankReviewCount] = useState<number>(0);
  const [rankBadge, setRankBadge] = useState<string>('');

  // Modal: Add / Edit Review & Admin Reply
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ProductReview | null>(null);
  const [revProductId, setRevProductId] = useState<string>('');
  const [revCustomerName, setRevCustomerName] = useState<string>('');
  const [revCustomerEmail, setRevCustomerEmail] = useState<string>('');
  const [revRating, setRevRating] = useState<number>(5);
  const [revTitle, setRevTitle] = useState<string>('');
  const [revComment, setRevComment] = useState<string>('');
  const [revStatus, setRevStatus] = useState<ReviewStatus>('approved');
  const [revVerified, setRevVerified] = useState<boolean>(true);
  const [revAdminReply, setRevAdminReply] = useState<string>('');

  // Modal: Delete Review Confirmation
  const [reviewToDelete, setReviewToDelete] = useState<ProductReview | null>(null);

  // Internal product list fallback if not supplied by parent
  const [localProducts, setLocalProducts] = useState<PlantProduct[]>(() => {
    try {
      const saved = localStorage.getItem('3l_garden_custom_products');
      if (saved) {
        const parsed: PlantProduct[] = JSON.parse(saved);
        const existingIds = new Set(parsed.map((p) => p.id));
        const missingDefaults = PLANT_PRODUCTS.filter((p) => !existingIds.has(p.id));
        if (missingDefaults.length > 0) {
          const merged = [...parsed, ...missingDefaults];
          try {
            localStorage.setItem('3l_garden_custom_products', JSON.stringify(merged));
          } catch {}
          return merged;
        }
        return parsed;
      }
      return PLANT_PRODUCTS;
    } catch {
      return PLANT_PRODUCTS;
    }
  });

  const productList = parentProducts || localProducts;

  const updateProductList = (updated: PlantProduct[]) => {
    if (parentUpdateProducts) {
      parentUpdateProducts(updated);
    } else {
      setLocalProducts(updated);
      localStorage.setItem('3l_garden_custom_products', JSON.stringify(updated));
    }
  };

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2800);
  };

  // ==========================================
  // PRODUCT MANAGEMENT STATES
  // ==========================================
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<string>('all');
  const [productStockFilter, setProductStockFilter] = useState<'all' | 'inStock' | 'outOfStock'>('all');

  // Modal: Add / Edit Product
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<PlantProduct | null>(null);

  // Form Fields for Add/Edit
  const [prodName, setProdName] = useState('');
  const [prodVietName, setProdVietName] = useState('');
  const [prodSciName, setProdSciName] = useState('');
  const [prodCategory, setProdCategory] = useState<PlantCategory>('bonsai');
  const [prodPrice, setProdPrice] = useState(1200000);
  const [prodOriginalPrice, setProdOriginalPrice] = useState<number | undefined>(undefined);
  const [prodBadge, setProdBadge] = useState('');
  const [prodImage, setProdImage] = useState(PRESET_PLANT_IMAGES[0].path);
  const [prodCustomImageUrl, setProdCustomImageUrl] = useState('');
  const [prodHeight, setProdHeight] = useState('35cm - 45cm');
  const [prodWatering, setProdWatering] = useState('2-3 ngày/lần khi đất se khô');
  const [prodCareLevel, setProdCareLevel] = useState<CareLevel>('Dễ chăm sóc');
  const [prodLight, setProdLight] = useState<LightRequirement>('Ánh sáng khuếch tán');
  const [prodFengShui, setProdFengShui] = useState<'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' | 'Đa năng'>('Mộc');
  const [prodShortDesc, setProdShortDesc] = useState('');
  const [prodFullDesc, setProdFullDesc] = useState('');
  const [prodInStock, setProdInStock] = useState(true);

  // Modal: Delete Confirmation
  const [productToDelete, setProductToDelete] = useState<PlantProduct | null>(null);

  // Open modal for Adding
  const openAddProductModal = () => {
    setEditingProduct(null);
    setProdName('');
    setProdVietName('');
    setProdSciName('');
    setProdCategory('bonsai');
    setProdPrice(1500000);
    setProdOriginalPrice(1800000);
    setProdBadge('Tuyển Chọn Mới');
    setProdImage(PRESET_PLANT_IMAGES[0].path);
    setProdCustomImageUrl('');
    setProdHeight('40cm - 55cm');
    setProdWatering('2-3 ngày/lần khi đất se khô');
    setProdCareLevel('Dễ chăm sóc');
    setProdLight('Ánh sáng khuếch tán');
    setProdFengShui('Mộc');
    setProdShortDesc('Cây cảnh bonsai thuần khí hậu nhiệt đới, dưỡng rễ khỏe mạnh tại vườn 3L Garden.');
    setProdFullDesc('Tác phẩm được chăm sóc kỳ công bởi nghệ nhân, kết hợp chậu gốm sa sành Bát Tràng đượm chất wabi-sabi.');
    setProdInStock(true);
    setIsProductModalOpen(true);
  };

  // Open modal for Editing
  const openEditProductModal = (product: PlantProduct) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdVietName(product.vietnameseName);
    setProdSciName(product.scientificName);
    setProdCategory(product.category);
    setProdPrice(product.price);
    setProdOriginalPrice(product.originalPrice);
    setProdBadge(product.badge || '');
    setProdImage(product.image);
    setProdCustomImageUrl('');
    setProdHeight(product.height);
    setProdWatering(product.watering);
    setProdCareLevel(product.careLevel);
    setProdLight(product.lightRequirement);
    setProdFengShui(product.fengShuiElement);
    setProdShortDesc(product.shortDescription);
    setProdFullDesc(product.fullDescription);
    setProdInStock(product.inStock);
    setIsProductModalOpen(true);
  };

  // Submit Add or Edit Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) {
      showToast('Vui lòng nhập tên sản phẩm!');
      return;
    }

    const categoryLabels: Record<string, string> = {
      bonsai: 'Bonsai Nghệ Thuật',
      indoor: 'Cây Lọc Không Khí',
      fengshui: 'Cây Phong Thủy',
      desktop: 'Cây Để Bàn Mini',
      planters: 'Chậu Gốm Sa Sành'
    };

    const finalImage = prodCustomImageUrl.trim() ? prodCustomImageUrl.trim() : prodImage;

    if (editingProduct) {
      // UPDATE
      const updated = productList.map((p) => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: prodName.trim(),
            vietnameseName: prodVietName.trim() || prodName.trim(),
            scientificName: prodSciName.trim() || 'Botanical specimen',
            category: prodCategory as any,
            categoryLabel: categoryLabels[prodCategory] || 'Cây Cảnh',
            price: Number(prodPrice),
            originalPrice: prodOriginalPrice ? Number(prodOriginalPrice) : undefined,
            badge: prodBadge.trim() || undefined,
            image: finalImage,
            height: prodHeight.trim(),
            watering: prodWatering.trim(),
            careLevel: prodCareLevel,
            lightRequirement: prodLight,
            fengShuiElement: prodFengShui,
            shortDescription: prodShortDesc.trim(),
            fullDescription: prodFullDesc.trim(),
            inStock: prodInStock
          };
        }
        return p;
      });
      updateProductList(updated);
      setIsProductModalOpen(false);
      const newLog = appendActivityLog({
        actor: currentUser?.fullName || 'Admin',
        actorRole: 'admin',
        category: 'product',
        action: 'UPDATE_PRODUCT',
        title: `Cập nhật cây cảnh: ${prodVietName || prodName}`,
        description: `Chỉnh sửa thông số, giá bán ${Number(prodPrice).toLocaleString('vi-VN')}₫. Trạng thái: ${prodInStock ? 'Còn hàng' : 'Tạm hết'}.`,
        status: 'info',
        targetId: editingProduct.id
      });
      setActivityLogs((prev) => [newLog, ...prev]);
      showToast(`Đã cập nhật sản phẩm "${prodName}" thành công!`);
    } else {
      // CREATE
      const newPlant: PlantProduct = {
        id: `plant-${Date.now()}`,
        name: prodName.trim(),
        vietnameseName: prodVietName.trim() || prodName.trim(),
        scientificName: prodSciName.trim() || 'Botanical specimen',
        category: prodCategory as any,
        categoryLabel: categoryLabels[prodCategory] || 'Cây Cảnh',
        price: Number(prodPrice),
        originalPrice: prodOriginalPrice ? Number(prodOriginalPrice) : undefined,
        rating: 5.0,
        reviewCount: 1,
        image: finalImage,
        badge: prodBadge.trim() || 'Mới Nhập Vườn',
        shortDescription: prodShortDesc.trim() || 'Tác phẩm cây cảnh tuyển chọn tại vườn ươm 3L Garden.',
        fullDescription: prodFullDesc.trim() || 'Được ươm dưỡng rễ khỏe mạnh, kết hợp chậu gốm sa sành thủ công.',
        careLevel: prodCareLevel,
        lightRequirement: prodLight,
        watering: prodWatering.trim(),
        height: prodHeight.trim(),
        potMaterial: 'Chậu gốm sa sành Bát Tràng',
        fengShuiElement: prodFengShui,
        benefits: ['Làm sạch không khí', 'Chiêu tài hút lộc', 'Giảm căng thẳng'],
        careGuide: {
          light: prodLight,
          water: prodWatering,
          soil: 'Hỗn hợp xơ dừa, perlite, trấu hun và akadama hữu cơ vi sinh.',
          fertilizer: 'Bón phân hữu cơ chậm tan 2 tháng/lần.',
          proTip: 'Dùng khăn ẩm lau bụi trên tán lá 2 tuần/lần để cây quang hợp tối ưu.'
        },
        inStock: prodInStock
      };

      const updated = [newPlant, ...productList];
      updateProductList(updated);
      setIsProductModalOpen(false);
      const newLog = appendActivityLog({
        actor: currentUser?.fullName || 'Admin',
        actorRole: 'admin',
        category: 'product',
        action: 'CREATE_PRODUCT',
        title: `Thêm cây cảnh mới: ${newPlant.vietnameseName || newPlant.name}`,
        description: `Khởi tạo sản phẩm giá ${newPlant.price.toLocaleString('vi-VN')}₫, Danh mục: ${newPlant.categoryLabel}.`,
        status: 'success',
        targetId: newPlant.id
      });
      setActivityLogs((prev) => [newLog, ...prev]);
      showToast(`Đã thêm cây cảnh mới "${newPlant.name}" vào vườn!`);
    }
  };

  // Confirm and Execute Delete
  const handleConfirmDeleteProduct = () => {
    if (!productToDelete) return;
    const updated = productList.filter((p) => p.id !== productToDelete.id);
    updateProductList(updated);
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'DELETE_PRODUCT',
      title: `Xóa cây cảnh: ${productToDelete.name}`,
      description: `Đã xóa tác phẩm mã #${productToDelete.id} khỏi hệ thống cửa hàng.`,
      status: 'warning',
      targetId: productToDelete.id
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast(`Đã xóa cây cảnh "${productToDelete.name}" khỏi vườn!`);
    setProductToDelete(null);
  };

  // Toggle in-stock inline
  const handleToggleStock = (productId: string) => {
    const updated = productList.map((p) => {
      if (p.id === productId) {
        return { ...p, inStock: !p.inStock };
      }
      return p;
    });
    updateProductList(updated);
    const target = productList.find((p) => p.id === productId);
    const nextStock = target ? !target.inStock : true;
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'TOGGLE_STOCK',
      title: `Đổi trạng thái kho: ${target?.vietnameseName || target?.name || productId}`,
      description: `Cập nhật sang: ${nextStock ? 'Còn hàng' : 'Tạm hết hàng'}.`,
      status: 'info',
      targetId: productId
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast('Đã đổi trạng thái kho hàng!');
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return productList.filter((p) => {
      if (productCatFilter !== 'all' && p.category !== productCatFilter) return false;
      if (productStockFilter === 'inStock' && !p.inStock) return false;
      if (productStockFilter === 'outOfStock' && p.inStock) return false;
      if (productSearch.trim()) {
        const q = productSearch.toLowerCase();
        const mName = p.name.toLowerCase().includes(q);
        const mViet = p.vietnameseName.toLowerCase().includes(q);
        const mCat = p.categoryLabel.toLowerCase().includes(q);
        if (!mName && !mViet && !mCat) return false;
      }
      return true;
    });
  }, [productList, productCatFilter, productStockFilter, productSearch]);

  // ==========================================
  // REVENUE MANAGEMENT ANALYTICS
  // ==========================================
  const totalRevenue = useMemo(() => {
    return orders.reduce((acc, order) => acc + order.total, 0);
  }, [orders]);

  const totalItemsSold = useMemo(() => {
    return orders.reduce((acc, order) => acc + order.items.reduce((sum, item) => sum + item.quantity, 0), 0);
  }, [orders]);

  const averageOrderValue = useMemo(() => {
    return orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
  }, [totalRevenue, orders.length]);

  // Revenue by payment method
  const revenueByPayment = useMemo(() => {
    const stats = {
      vietqr: { count: 0, total: 0, label: 'Chuyển Khoản VietQR' },
      momo: { count: 0, total: 0, label: 'Ví Điện Tử MoMo' },
      card: { count: 0, total: 0, label: 'Thẻ Quốc Tế Visa / Master' },
      cod: { count: 0, total: 0, label: 'Thanh Toán Tiền Mặt (COD)' }
    };

    orders.forEach((o) => {
      const pm = (o.paymentMethod || 'cod') as keyof typeof stats;
      if (stats[pm]) {
        stats[pm].count += 1;
        stats[pm].total += o.total;
      }
    });

    return stats;
  }, [orders]);

  // Revenue by product category
  const revenueByCategory = useMemo(() => {
    const catMap: Record<string, { total: number; count: number; label: string }> = {
      bonsai: { total: 0, count: 0, label: 'Bonsai Nghệ Thuật' },
      indoor: { total: 0, count: 0, label: 'Cây Lọc Không Khí' },
      fengshui: { total: 0, count: 0, label: 'Cây Phong Thủy' },
      desktop: { total: 0, count: 0, label: 'Cây Để Bàn Mini' },
      planters: { total: 0, count: 0, label: 'Chậu Gốm Sa Sành' }
    };

    orders.forEach((o) => {
      o.items.forEach((item) => {
        const cat = item.product.category || 'indoor';
        if (catMap[cat]) {
          catMap[cat].total += item.product.price * item.quantity;
          catMap[cat].count += item.quantity;
        }
      });
    });

    return catMap;
  }, [orders]);

  // Simulated 6-Month Revenue Trend
  const monthlyRevenueTrend = [
    { month: 'T5/2026', revenue: Math.round(totalRevenue * 0.15) || 12500000, orders: 8 },
    { month: 'T6/2026', revenue: Math.round(totalRevenue * 0.18) || 16200000, orders: 11 },
    { month: 'T7/2026', revenue: Math.round(totalRevenue * 0.22) || 21400000, orders: 15 },
    { month: 'T8/2026', revenue: Math.round(totalRevenue * 0.25) || 26800000, orders: 18 },
    { month: 'T9/2026', revenue: Math.round(totalRevenue * 0.30) || 32900000, orders: 22 },
    { month: 'T10/2026', revenue: Math.max(totalRevenue, 38500000), orders: Math.max(orders.length, 25) }
  ];

  const maxMonthRev = Math.max(...monthlyRevenueTrend.map((m) => m.revenue), 1);

  // ==========================================
  // ACCOUNT MANAGEMENT STATES
  // ==========================================
  const [accountSearch, setAccountSearch] = useState('');
  const [accountRoleFilter, setAccountRoleFilter] = useState<'all' | 'admin' | 'staff' | 'customer'>('all');

  // Modal: Add / Edit Account
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [accName, setAccName] = useState('');
  const [accEmail, setAccEmail] = useState('');
  const [accPhone, setAccPhone] = useState('');
  const [accPassword, setAccPassword] = useState('');
  const [accRole, setAccRole] = useState<'staff' | 'customer'>('customer');
  const [accStatus, setAccStatus] = useState<'active' | 'locked'>('active');

  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Open modal for Adding Account
  const openAddAccountModal = () => {
    setEditingUser(null);
    setAccName('');
    setAccEmail('');
    setAccPhone('');
    setAccPassword('');
    setAccRole('customer');
    setAccStatus('active');
    setIsAccountModalOpen(true);
  };

  // Open modal for Editing Account
  const openEditAccountModal = (u: User) => {
    setEditingUser(u);
    setAccName(u.fullName);
    setAccEmail(u.email);
    setAccPhone(u.phone);
    setAccPassword('');
    setAccRole(u.role === 'staff' ? 'staff' : 'customer');
    setAccStatus(u.status || 'active');
    setIsAccountModalOpen(true);
  };

  // Submit Account Save
  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accName.trim()) {
      showToast('Vui lòng nhập họ tên!');
      return;
    }

    if (editingUser) {
      const isEditingRootAdmin = editingUser.id === 'admin-root' || editingUser.role === 'admin' || editingUser.isAdmin === true;
      const resolvedRoleLabel = isEditingRootAdmin
        ? 'Quản trị viên (Admin)'
        : accRole === 'staff'
        ? 'Nhân viên'
        : 'Khách hàng';

      const res = updateUser(editingUser.id, {
        fullName: accName.trim(),
        email: accEmail.trim().toLowerCase(),
        phone: accPhone.trim(),
        role: isEditingRootAdmin ? 'admin' : accRole,
        status: accStatus,
        ...(accPassword.trim() ? { password: accPassword.trim() } : {})
      });
      if (res.success) {
        const newLog = appendActivityLog({
          actor: currentUser?.fullName || 'Admin',
          actorRole: 'admin',
          category: 'account',
          action: 'UPDATE_USER',
          title: `Cập nhật tài khoản: ${accName.trim()}`,
          description: `Vai trò: ${resolvedRoleLabel}, Trạng thái: ${accStatus === 'active' ? 'Hoạt động' : 'Tạm khóa'}, Email: ${accEmail}.`,
          status: accStatus === 'locked' ? 'warning' : 'info',
          targetId: editingUser.id
        });
        setActivityLogs((prev) => [newLog, ...prev]);
        showToast(res.message);
        setIsAccountModalOpen(false);
      } else {
        showToast(res.message);
      }
    } else {
      if (!accEmail.trim() || !accPhone.trim()) {
        showToast('Vui lòng nhập email và số điện thoại!');
        return;
      }
      const res = addUser({
        fullName: accName.trim(),
        email: accEmail.trim().toLowerCase(),
        phone: accPhone.trim(),
        password: accPassword.trim() || '123',
        role: accRole
      });
      if (res.success) {
        const newLog = appendActivityLog({
          actor: currentUser?.fullName || 'Admin',
          actorRole: 'admin',
          category: 'account',
          action: 'CREATE_USER',
          title: `Tạo tài khoản mới: ${accName.trim()}`,
          description: `Email: ${accEmail.trim().toLowerCase()}, Vai trò: ${accRole === 'staff' ? 'Nhân viên' : 'Khách hàng'}, SĐT: ${accPhone.trim()}.`,
          status: 'success'
        });
        setActivityLogs((prev) => [newLog, ...prev]);
        showToast(res.message);
        setIsAccountModalOpen(false);
      } else {
        showToast(res.message);
      }
    }
  };

  const handleConfirmDeleteUser = () => {
    if (!userToDelete) return;
    const res = deleteUser(userToDelete.id);
    if (res.success) {
      const newLog = appendActivityLog({
        actor: currentUser?.fullName || 'Admin',
        actorRole: 'admin',
        category: 'account',
        action: 'DELETE_USER',
        title: `Xóa tài khoản người dùng: ${userToDelete.fullName}`,
        description: `Đã xóa vĩnh viễn tài khoản ${userToDelete.email} khỏi hệ thống.`,
        status: 'warning',
        targetId: userToDelete.id
      });
      setActivityLogs((prev) => [newLog, ...prev]);
    }
    showToast(res.message);
    setUserToDelete(null);
  };

  const filteredUsers = useMemo(() => {
    return allUsers.filter((u) => {
      if (accountRoleFilter !== 'all') {
        const isUserAdmin = u.role === 'admin' || u.isAdmin === true;
        const isUserStaff = !isUserAdmin && u.role === 'staff';
        const isUserCustomer = !isUserAdmin && !isUserStaff;
        if (accountRoleFilter === 'admin' && !isUserAdmin) return false;
        if (accountRoleFilter === 'staff' && !isUserStaff) return false;
        if (accountRoleFilter === 'customer' && !isUserCustomer) return false;
      }
      if (accountSearch.trim()) {
        const q = accountSearch.toLowerCase();
        const mName = u.fullName.toLowerCase().includes(q);
        const mEmail = u.email.toLowerCase().includes(q);
        const mPhone = u.phone.includes(q);
        if (!mName && !mEmail && !mPhone) return false;
      }
      return true;
    });
  }, [allUsers, accountRoleFilter, accountSearch]);

  // Export CSV
  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      'Mã Đơn,Khách Hàng,Số Điện Thoại,Tổng Tiền,Phương Thức,Trạng Thái,Thời Gian\n' +
      orders
        .map(
          (o) =>
            `"${o.id}","${o.customer.fullName}","${o.customer.phone}",${o.total},"${o.paymentMethod.toUpperCase()}","${o.deliveryStatus}","${new Date(o.createdAt).toLocaleString('vi-VN')}"`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `3L_Garden_Bao_Cao_Doanh_Thu_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'revenue',
      action: 'EXPORT_REPORT',
      title: 'Xuất file CSV báo cáo doanh thu',
      description: `Đã xuất ${orders.length} đơn hàng ra tệp tin CSV cho bộ phận kế toán.`,
      status: 'info'
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast('Đã tải xuống file báo cáo doanh thu CSV thành công!');
  };

  // ==========================================
  // ACTIVITY LOGS MANAGEMENT HANDLERS
  // ==========================================
  const handleExportLogsCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      'Mã Log,Thời Gian,Người Thực Hiện,Vai Trò,Phân Loại,Hành Động,Tiêu Đề,Chi Tiết,Trạng Thái,Địa Chỉ IP,Thiết Bị\n' +
      activityLogs
        .map((l) =>
          `"${l.id}","${new Date(l.timestamp).toLocaleString('vi-VN')}","${l.actor}","${l.actorRole}","${l.category}","${l.action}","${l.title.replace(/"/g, '""')}","${l.description.replace(/"/g, '""')}","${l.status}","${l.ipAddress || ''}","${l.device || ''}"`
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `3L_Garden_Nhat_Ky_Hoat_Dong_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Đã tải xuống file nhật ký hoạt động (CSV)!');
  };

  const handleSaveManualNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) {
      showToast('Vui lòng nhập tiêu đề hoạt động!');
      return;
    }
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: noteCategory,
      action: 'MANUAL_NOTE',
      title: noteTitle.trim(),
      description: noteDesc.trim() || 'Ghi chú công tác nội bộ quản lý vườn.',
      status: noteStatus
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    setIsAddLogNoteOpen(false);
    setNoteTitle('');
    setNoteDesc('');
    setNoteCategory('system');
    setNoteStatus('info');
    showToast('Đã ghi nhận nhật ký hoạt động mới!');
  };

  const handleResetToDefaultLogs = () => {
    saveActivityLogs(INITIAL_ACTIVITY_LOGS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setIsResetLogsModalOpen(false);
    showToast('Đã khôi phục nhật ký mẫu ban đầu!');
  };

  const handleClearAllLogs = () => {
    saveActivityLogs([]);
    setActivityLogs([]);
    setIsResetLogsModalOpen(false);
    showToast('Đã làm trống toàn bộ nhật ký hoạt động!');
  };

  const handleRefreshLogs = () => {
    const loaded = getActivityLogs();
    setActivityLogs(loaded);
    showToast('Đã làm mới dữ liệu nhật ký hoạt động!');
  };

  const filteredLogs = useMemo(() => {
    return activityLogs.filter((log) => {
      if (logCategoryFilter !== 'all' && log.category !== logCategoryFilter) return false;
      if (logRoleFilter !== 'all' && log.actorRole !== logRoleFilter) return false;
      if (logStatusFilter !== 'all' && log.status !== logStatusFilter) return false;
      if (logTimeFilter !== 'all') {
        const now = new Date().getTime();
        const logTime = new Date(log.timestamp).getTime();
        const diffHours = (now - logTime) / (1000 * 60 * 60);
        if (logTimeFilter === 'today' && diffHours > 24) return false;
        if (logTimeFilter === '7days' && diffHours > 24 * 7) return false;
        if (logTimeFilter === '30days' && diffHours > 24 * 30) return false;
      }
      if (logSearch.trim()) {
        const q = logSearch.toLowerCase();
        const mTitle = log.title.toLowerCase().includes(q);
        const mDesc = log.description.toLowerCase().includes(q);
        const mActor = log.actor.toLowerCase().includes(q);
        const mIp = (log.ipAddress || '').toLowerCase().includes(q);
        const mAction = log.action.toLowerCase().includes(q);
        const mTarget = (log.targetId || '').toLowerCase().includes(q);
        if (!mTitle && !mDesc && !mActor && !mIp && !mAction && !mTarget) return false;
      }
      return true;
    });
  }, [activityLogs, logCategoryFilter, logRoleFilter, logStatusFilter, logTimeFilter, logSearch]);

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['deliveryStatus']) => {
    updateOrderStatus(orderId, newStatus);
    const statusLabels: Record<Order['deliveryStatus'], string> = {
      confirmed: 'Đã xác nhận',
      packing: 'Đang đóng khung gỗ',
      shipping: 'Đang giao hàng',
      delivered: 'Đã giao thành công'
    };
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'order',
      action: 'UPDATE_ORDER_STATUS',
      title: `Cập nhật trạng thái đơn #${orderId}`,
      description: `Chuyển tiến độ giao hàng sang: "${statusLabels[newStatus]}".`,
      status: 'info',
      targetId: orderId
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast(`Đã chuyển trạng thái đơn #${orderId} sang "${statusLabels[newStatus]}"!`);
  };

  const getCategoryMeta = (cat: ActivityLogCategory) => {
    switch (cat) {
      case 'product':
        return { label: 'Cây Cảnh & Sản Phẩm', color: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: Package };
      case 'order':
        return { label: 'Đơn Hàng & Vận Chuyển', color: 'bg-amber-50 text-amber-800 border-amber-200', icon: ShoppingBag };
      case 'account':
        return { label: 'Tài Khoản & Quyền', color: 'bg-blue-50 text-blue-800 border-blue-200', icon: Users };
      case 'revenue':
        return { label: 'Doanh Thu & Báo Cáo', color: 'bg-purple-50 text-purple-800 border-purple-200', icon: BarChart3 };
      case 'auth':
        return { label: 'Đăng Nhập & Bảo Mật', color: 'bg-rose-50 text-rose-800 border-rose-200', icon: ShieldCheck };
      case 'system':
      default:
        return { label: 'Hệ Thống Tự Động', color: 'bg-stone-100 text-stone-800 border-stone-200', icon: SlidersHorizontal };
    }
  };

  const getStatusMeta = (status: ActivityLogStatus) => {
    switch (status) {
      case 'success':
        return { label: 'Thành công', color: 'bg-emerald-100 text-emerald-800 border-emerald-300', icon: CheckCircle2 };
      case 'warning':
        return { label: 'Cảnh báo', color: 'bg-amber-100 text-amber-800 border-amber-300', icon: AlertTriangle };
      case 'error':
        return { label: 'Lỗi', color: 'bg-red-100 text-red-800 border-red-300', icon: XCircle };
      case 'info':
      default:
        return { label: 'Thông tin', color: 'bg-sky-100 text-sky-800 border-sky-300', icon: Info };
    }
  };

  const formatLogRelativeTime = (isoString: string) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const diffMin = Math.floor(diffMs / 60000);
      if (diffMin < 1) return 'Vừa xong';
      if (diffMin < 60) return `${diffMin} phút trước`;
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return `${diffHours} giờ trước`;
      const diffDays = Math.floor(diffHours / 24);
      if (diffDays < 7) return `${diffDays} ngày trước`;
      return new Date(isoString).toLocaleDateString('vi-VN');
    } catch {
      return isoString;
    }
  };

  // ==========================================
  // REVIEWS & PRODUCT RANKING COMPUTED + HANDLERS
  // ==========================================
  React.useEffect(() => {
    const syncListener = () => {
      setReviews(getStoredReviews());
    };
    window.addEventListener('3l-garden-reviews-updated', syncListener);
    return () => window.removeEventListener('3l-garden-reviews-updated', syncListener);
  }, []);

  const averageCatalogRating = useMemo(() => {
    if (productList.length === 0) return 0;
    const sum = productList.reduce((acc, p) => acc + (p.rating || 0), 0);
    return Math.round((sum / productList.length) * 10) / 10;
  }, [productList]);

  const totalCatalogReviewsCount = useMemo(() => {
    return productList.reduce((acc, p) => acc + (p.reviewCount || 0), 0);
  }, [productList]);

  const pendingReviewsCount = useMemo(
    () => reviews.filter((r) => r.status === 'pending').length,
    [reviews]
  );

  const rankedProducts = useMemo(() => {
    const list = productList.filter((p) => {
      if (rankingCatFilter !== 'all' && p.category !== rankingCatFilter) return false;
      if (rankingSearch.trim()) {
        const q = rankingSearch.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.vietnameseName.toLowerCase().includes(q) &&
          !p.scientificName.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (rankingSort === 'rating_desc') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.reviewCount - a.reviewCount;
      }
      if (rankingSort === 'reviews_desc') {
        if (b.reviewCount !== a.reviewCount) return b.reviewCount - a.reviewCount;
        return b.rating - a.rating;
      }
      if (rankingSort === 'rating_asc') {
        if (a.rating !== b.rating) return a.rating - b.rating;
        return a.reviewCount - b.reviewCount;
      }
      return a.name.localeCompare(b.name, 'vi');
    });
  }, [productList, rankingCatFilter, rankingSearch, rankingSort]);

  const topRankedProduct = useMemo(() => {
    if (productList.length === 0) return null;
    return [...productList].sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    })[0];
  }, [productList]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (reviewProductFilter !== 'all' && r.productId !== reviewProductFilter) return false;
      if (reviewStatusFilter !== 'all' && r.status !== reviewStatusFilter) return false;
      if (reviewRatingFilter !== 'all') {
        if (reviewRatingFilter === 'low' && r.rating > 2) return false;
        if (reviewRatingFilter !== 'low' && r.rating !== Number(reviewRatingFilter)) return false;
      }
      if (reviewSearch.trim()) {
        const q = reviewSearch.toLowerCase();
        const productName = productList.find((p) => p.id === r.productId)?.name.toLowerCase() || '';
        const match =
          r.customerName.toLowerCase().includes(q) ||
          r.comment.toLowerCase().includes(q) ||
          (r.title || '').toLowerCase().includes(q) ||
          productName.includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [reviews, reviewProductFilter, reviewStatusFilter, reviewRatingFilter, reviewSearch, productList]);

  const openEditRankModal = (product: PlantProduct) => {
    setEditingRankProduct(product);
    setRankRating(product.rating);
    setRankReviewCount(product.reviewCount);
    setRankBadge(product.badge || '');
  };

  const handleSaveProductRanking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRankProduct) return;
    const clampedRating = Math.min(5, Math.max(1, Math.round(Number(rankRating) * 10) / 10));
    const safeCount = Math.max(0, Math.round(Number(rankReviewCount) || 0));

    const updated = productList.map((p) =>
      p.id === editingRankProduct.id
        ? {
            ...p,
            rating: clampedRating,
            reviewCount: safeCount,
            badge: rankBadge.trim() || undefined
          }
        : p
    );
    updateProductList(updated);

    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'UPDATE_PRODUCT_RANKING',
      title: `Cập nhật xếp hạng: ${editingRankProduct.name}`,
      description: `Điều chỉnh điểm đánh giá thành ${clampedRating}★ (${safeCount} lượt đánh giá).`,
      status: 'success',
      targetId: editingRankProduct.id
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    setEditingRankProduct(null);
    showToast(`Đã cập nhật xếp hạng ${clampedRating}★ cho "${editingRankProduct.name}"!`);
  };

  const handleSyncSingleProductRating = (productId: string) => {
    const target = productList.find((p) => p.id === productId);
    if (!target) return;
    const approvedCount = reviews.filter((r) => r.productId === productId && r.status === 'approved').length;
    if (approvedCount === 0) {
      showToast(`"${target.name}" chưa có đánh giá chi tiết đã duyệt để đồng bộ.`);
      return;
    }
    const updated = productList.map((p) =>
      p.id === productId ? recalculateSingleProductRating(p, reviews) : p
    );
    updateProductList(updated);
    const synced = updated.find((p) => p.id === productId);
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'SYNC_PRODUCT_RATING',
      title: `Đồng bộ điểm sao: ${target.name}`,
      description: `Tính lại điểm trung bình từ ${approvedCount} đánh giá đã duyệt: ${synced?.rating}★.`,
      status: 'info',
      targetId: productId
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast(`Đã đồng bộ "${target.name}" thành ${synced?.rating}★!`);
  };

  const handleSyncAllRatings = () => {
    const updated = productList.map((p) => recalculateSingleProductRating(p, reviews));
    updateProductList(updated);
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'SYNC_ALL_RATINGS',
      title: 'Đồng bộ xếp hạng toàn bộ sản phẩm',
      description: `Đã đồng bộ lại điểm đánh giá trung bình từ danh sách đánh giá khách hàng đã duyệt.`,
      status: 'success'
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast('Đã đồng bộ điểm xếp hạng cho tất cả sản phẩm có đánh giá!');
  };

  const openAddReviewModal = (preselectedProductId?: string) => {
    setEditingReview(null);
    setRevProductId(preselectedProductId || productList[0]?.id || '');
    setRevCustomerName('');
    setRevCustomerEmail('');
    setRevRating(5);
    setRevTitle('');
    setRevComment('');
    setRevStatus('approved');
    setRevVerified(true);
    setRevAdminReply('');
    setIsReviewModalOpen(true);
  };

  const openEditReviewModal = (review: ProductReview) => {
    setEditingReview(review);
    setRevProductId(review.productId);
    setRevCustomerName(review.customerName);
    setRevCustomerEmail(review.customerEmail || '');
    setRevRating(review.rating);
    setRevTitle(review.title || '');
    setRevComment(review.comment);
    setRevStatus(review.status);
    setRevVerified(Boolean(review.verifiedPurchase));
    setRevAdminReply(review.adminReply || '');
    setIsReviewModalOpen(true);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revProductId || !revCustomerName.trim() || !revComment.trim()) return;
    const targetProduct = productList.find((p) => p.id === revProductId);

    let updatedReviews: ProductReview[];
    if (editingReview) {
      updatedReviews = reviews.map((r) =>
        r.id === editingReview.id
          ? {
              ...r,
              productId: revProductId,
              customerName: revCustomerName.trim(),
              customerEmail: revCustomerEmail.trim() || undefined,
              rating: revRating,
              title: revTitle.trim() || undefined,
              comment: revComment.trim(),
              status: revStatus,
              verifiedPurchase: revVerified,
              adminReply: revAdminReply.trim() || undefined,
              adminReplyAt: revAdminReply.trim()
                ? r.adminReplyAt || new Date().toISOString()
                : undefined
            }
          : r
      );
      showToast('Đã cập nhật đánh giá & phản hồi quản trị!');
    } else {
      const created: ProductReview = {
        id: `rev-${Date.now().toString().slice(-6)}`,
        productId: revProductId,
        customerName: revCustomerName.trim(),
        customerEmail: revCustomerEmail.trim() || undefined,
        rating: revRating,
        title: revTitle.trim() || undefined,
        comment: revComment.trim(),
        createdAt: new Date().toISOString(),
        status: revStatus,
        verifiedPurchase: revVerified,
        adminReply: revAdminReply.trim() || undefined,
        adminReplyAt: revAdminReply.trim() ? new Date().toISOString() : undefined
      };
      updatedReviews = [created, ...reviews];
      showToast(`Đã thêm đánh giá mới cho "${targetProduct?.name || revProductId}"!`);
    }

    setReviews(updatedReviews);
    saveStoredReviews(updatedReviews);

    if (revStatus === 'approved' && targetProduct) {
      const updatedProducts = productList.map((p) =>
        p.id === revProductId
          ? {
              ...recalculateSingleProductRating(p, updatedReviews),
              reviewCount: editingReview ? p.reviewCount : p.reviewCount + 1
            }
          : p
      );
      updateProductList(updatedProducts);
    }

    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: editingReview ? 'UPDATE_REVIEW' : 'CREATE_REVIEW',
      title: `${editingReview ? 'Cập nhật' : 'Thêm'} đánh giá ${revRating}★ cho ${targetProduct?.name || revProductId}`,
      description: `Khách hàng: ${revCustomerName.trim()} · Trạng thái: ${revStatus}.`,
      status: 'success',
      targetId: revProductId
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    setIsReviewModalOpen(false);
  };

  const handleToggleReviewStatus = (review: ProductReview, nextStatus: ReviewStatus) => {
    const updatedReviews = reviews.map((r) =>
      r.id === review.id ? { ...r, status: nextStatus } : r
    );
    setReviews(updatedReviews);
    saveStoredReviews(updatedReviews);

    const targetProduct = productList.find((p) => p.id === review.productId);
    if (targetProduct) {
      const updatedProducts = productList.map((p) =>
        p.id === review.productId ? recalculateSingleProductRating(p, updatedReviews) : p
      );
      updateProductList(updatedProducts);
    }

    const statusText =
      nextStatus === 'approved' ? 'Duyệt hiển thị' : nextStatus === 'hidden' ? 'Ẩn đánh giá' : 'Chờ duyệt';
    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'MODERATE_REVIEW',
      title: `${statusText}: ${targetProduct?.name || review.productId}`,
      description: `Đánh giá của ${review.customerName} (${review.rating}★) chuyển sang trạng thái "${statusText}".`,
      status: nextStatus === 'hidden' ? 'warning' : 'success',
      targetId: review.id
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    showToast(`Đã ${statusText.toLowerCase()} đánh giá của ${review.customerName}!`);
  };

  const handleConfirmDeleteReview = () => {
    if (!reviewToDelete) return;
    const updatedReviews = reviews.filter((r) => r.id !== reviewToDelete.id);
    setReviews(updatedReviews);
    saveStoredReviews(updatedReviews);

    const targetProduct = productList.find((p) => p.id === reviewToDelete.productId);
    if (targetProduct) {
      const updatedProducts = productList.map((p) =>
        p.id === reviewToDelete.productId ? recalculateSingleProductRating(p, updatedReviews) : p
      );
      updateProductList(updatedProducts);
    }

    const newLog = appendActivityLog({
      actor: currentUser?.fullName || 'Admin',
      actorRole: 'admin',
      category: 'product',
      action: 'DELETE_REVIEW',
      title: `Xóa đánh giá #${reviewToDelete.id}`,
      description: `Đã xóa đánh giá của "${reviewToDelete.customerName}" trên sản phẩm "${targetProduct?.name || reviewToDelete.productId}".`,
      status: 'warning',
      targetId: reviewToDelete.id
    });
    setActivityLogs((prev) => [newLog, ...prev]);
    setReviewToDelete(null);
    showToast('Đã xóa đánh giá khỏi hệ thống!');
  };

  // ==========================================
  // UNAUTHENTICATED ADMIN GATE
  // ==========================================
  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-[#F5F7F4]">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#2B402E]/20 p-8 shadow-xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-4 border border-emerald-300 shadow-sm">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-serif font-bold text-[#152B19] mb-1">
            Bảng Quản Lý Trang Web 3L Garden
          </h2>
          <p className="text-xs text-[#526B57] mb-6 leading-relaxed">
            Khu vực dành riêng cho Quản trị viên để quản lý danh mục cây cảnh, kiểm tra doanh thu, quản lý tài khoản và đơn hàng.
          </p>

          <form onSubmit={handleAdminGateLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-[#182C1C] mb-1">Tài khoản Quản trị</label>
              <input
                type="text"
                value={adminUserInput}
                onChange={(e) => setAdminUserInput(e.target.value)}
                placeholder="Nhập tên tài khoản quản trị"
                className="w-full px-3 py-2.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#182C1C] mb-1">Mật khẩu</label>
              <input
                type="password"
                value={adminPassInput}
                onChange={(e) => setAdminPassInput(e.target.value)}
                placeholder="Nhập mật khẩu quản trị"
                className="w-full px-3 py-2.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-xl text-xs font-mono"
              />
            </div>

            {adminLoginError && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{adminLoginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm active:scale-98"
            >
              Đăng Nhập Vào Bảng Quản Trị
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#2B402E]/10">
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-[#526B57] hover:text-[#182C1C] transition-colors cursor-pointer"
            >
              ← Quay lại Trang Chủ
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F8F5] min-h-[calc(100vh-80px)] pb-16">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-4 z-50 bg-[#172D1B] text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-emerald-400/30 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Admin Banner */}
      <div className="bg-[#142617] text-white border-b border-white/10 py-5 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-800/40 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-sm shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="text-base sm:text-xl font-serif font-bold text-white truncate">
                  Bảng Quản Lý Trang Web
                </h1>
                <span className="px-2 py-0.5 rounded-md bg-emerald-600/30 text-emerald-300 text-[10px] sm:text-[11px] font-semibold border border-emerald-500/30">
                  Super Admin
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-100/70 mt-0.5 truncate">
                Quản trị viên: <strong>{currentUser?.fullName || 'Admin'}</strong> · Hệ thống quản lý toàn diện cây cảnh, doanh thu & người dùng
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Xem Shop Khách</span>
            </button>
            <button
              onClick={() => {
                logout();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 text-xs font-semibold border border-red-400/20 transition-all cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng Xuất Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-8 w-full max-w-full overflow-hidden">
        {/* 6 Stat Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5 mb-6 sm:mb-8">
          <div
            onClick={() => setActiveTab('products')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-emerald-600/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Cây Vườn</span>
              <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Package className="w-4 h-4" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">{productList.length}</div>
            <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium mt-1 truncate">
              {productList.filter((p) => p.inStock).length} sẵn hàng · {productList.filter((p) => !p.inStock).length} hết hàng
            </div>
          </div>

          <div
            onClick={() => setActiveTab('revenue')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-emerald-600/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Doanh Thu</span>
              <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <DollarSign className="w-4 h-4" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817] truncate">
              {totalRevenue.toLocaleString('vi-VN')}₫
            </div>
            <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium mt-1 flex items-center gap-1 truncate">
              <TrendingUp className="w-3 h-3 shrink-0" /> AOV: {averageOrderValue.toLocaleString('vi-VN')}₫
            </div>
          </div>

          <div
            onClick={() => setActiveTab('reviews')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-amber-500/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Đánh Giá</span>
              <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817] flex items-baseline gap-1">
              <span>{averageCatalogRating.toFixed(1)}</span>
              <span className="text-xs font-sans font-semibold text-amber-600">/ 5.0★</span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-[#556F58] mt-1 truncate">
              {totalCatalogReviewsCount} lượt · {pendingReviewsCount > 0 ? `${pendingReviewsCount} chờ duyệt` : `${reviews.length} phản hồi`}
            </div>
          </div>

          <div
            onClick={() => setActiveTab('accounts')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-emerald-600/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Tài Khoản</span>
              <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">{allUsers.length}</div>
            <div className="text-[10px] sm:text-[11px] text-[#556F58] mt-1 truncate">
              {allUsers.filter((u) => u.role === 'admin' || u.isAdmin).length} Admin · {allUsers.filter((u) => u.role === 'staff' && !u.isAdmin).length} NV · {allUsers.filter((u) => u.role !== 'admin' && u.role !== 'staff' && !u.isAdmin).length} Khách
            </div>
          </div>

          <div
            onClick={() => setActiveTab('orders')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-emerald-600/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Đơn Hàng</span>
              <span className="w-7 h-7 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">{orders.length}</div>
            <div className="text-[10px] sm:text-[11px] text-[#556F58] mt-1 truncate">
              {totalItemsSold} tác phẩm đã bán
            </div>
          </div>

          <div
            onClick={() => setActiveTab('logs')}
            className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#2B402E]/10 shadow-xs cursor-pointer hover:border-emerald-600/40 transition-all min-w-0"
          >
            <div className="flex items-center justify-between text-xs text-[#526856] mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Nhật Ký</span>
              <span className="w-7 h-7 rounded-lg bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                <History className="w-4 h-4" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">{activityLogs.length}</div>
            <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium mt-1 truncate">
              {activityLogs.filter((l) => l.actorRole === 'admin').length} admin · {activityLogs.filter((l) => l.status === 'warning' || l.status === 'error').length} cảnh báo
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="bg-white rounded-2xl border border-[#2B402E]/10 shadow-xs overflow-hidden mb-6 w-full max-w-full">
          <div className="flex border-b border-[#2B402E]/10 bg-[#FAFBF9] overflow-x-auto scrollbar-none w-full max-w-full min-w-0">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'products'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'products' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <Package className="w-3.5 h-3.5" />
              </span>
              <span>Sản Phẩm ({productList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'revenue'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'revenue' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <BarChart3 className="w-3.5 h-3.5" />
              </span>
              <span>Doanh Thu</span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'reviews' ? 'bg-amber-100 text-amber-700' : 'bg-amber-50 text-amber-600'}`}>
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              </span>
              <span>Đánh Giá & Xếp Hạng ({reviews.length})</span>
              {pendingReviewsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-none">
                  {pendingReviewsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('accounts')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'accounts'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'accounts' ? 'bg-sky-100 text-sky-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <Users className="w-3.5 h-3.5" />
              </span>
              <span>Tài Khoản ({allUsers.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'orders' ? 'bg-purple-100 text-purple-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <ShoppingBag className="w-3.5 h-3.5" />
              </span>
              <span>Đơn Hàng ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'logs'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'logs' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <History className="w-3.5 h-3.5" />
              </span>
              <span>Nhật Ký ({activityLogs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('vouchers')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'vouchers'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'vouchers' ? 'bg-rose-100 text-rose-700' : 'bg-stone-100 text-[#556E58]'}`}>
                <TicketPercent className="w-3.5 h-3.5" />
              </span>
              <span>Mã Giảm Giá</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3.5 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeTab === 'settings' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-[#556E58]'}`}>
                <Settings className="w-3.5 h-3.5" />
              </span>
              <span>Cấu Hình</span>
            </button>
          </div>

          {/* =========================================================
              TAB 1: PRODUCT MANAGEMENT (THÊM, SỬA, XÓA SẢN PHẨM)
              ========================================================= */}
          {activeTab === 'products' && (
            <div className="p-3.5 sm:p-6">
              {/* Header & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                    <Sprout className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Danh Sách Tác Phẩm Cây Cảnh & Bonsai Trong Vườn</span>
                  </h3>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Quản trị viên có toàn quyền thêm cây mới, sửa thông tin, đổi giá hoặc xóa tác phẩm khỏi hệ thống.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={openAddProductModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Thêm Tác Phẩm Mới</span>
                  </button>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 mb-6 p-3 sm:p-4 bg-[#F8FAF7] rounded-xl border border-[#2B402E]/10">
                <div className="sm:col-span-5 relative">
                  <Search className="w-4 h-4 text-[#69806E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Tìm theo tên cây, tên khoa học hoặc mã..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-4">
                  <select
                    value={productCatFilter}
                    onChange={(e) => setProductCatFilter(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                  >
                    <option value="all">Tất cả danh mục ({productList.length})</option>
                    <option value="bonsai">Bonsai Nghệ Thuật</option>
                    <option value="indoor">Cây Lọc Không Khí</option>
                    <option value="fengshui">Cây Phong Thủy</option>
                    <option value="desktop">Cây Để Bàn Mini</option>
                    <option value="planters">Chậu Gốm Sa Sành</option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <select
                    value={productStockFilter}
                    onChange={(e) => setProductStockFilter(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                  >
                    <option value="all">Tất cả kho hàng</option>
                    <option value="inStock">Chỉ cây Còn Hàng</option>
                    <option value="outOfStock">Chỉ cây Hết Hàng</option>
                  </select>
                </div>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto border border-[#2B402E]/10 rounded-xl w-full max-w-full">
                <table className="w-full min-w-[700px] text-left text-xs">
                  <thead className="bg-[#FAFBF9] border-b border-[#2B402E]/10 text-[#4B634F] font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Hình Ảnh</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Tên Cây Cảnh & Thông Số</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Danh Mục</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <BadgeDollarSign className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Giá Bán</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Star className="w-3.5 h-3.5 text-amber-500" />
                          <span>Xếp Hạng</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Boxes className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Kho Hàng</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Phong Thủy</span>
                        </span>
                      </th>
                      <th className="p-3 text-right">
                        <span className="inline-flex items-center gap-1.5">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Thao Tác</span>
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2B402E]/10">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F9FAF8] transition-colors">
                        <td className="p-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-lg border border-[#2B402E]/10"
                          />
                        </td>
                        <td className="p-3 font-semibold text-[#162719]">
                          <div className="truncate max-w-[220px] font-bold text-xs">{product.name}</div>
                          <span className="text-[11px] font-normal text-[#607764] block truncate">
                            {product.vietnameseName} · {product.height}
                          </span>
                        </td>
                        <td className="p-3 text-[#39503D]">
                          <span className="px-2 py-0.5 rounded-md bg-[#EEF2EC] text-[11px] font-medium">
                            {product.categoryLabel}
                          </span>
                        </td>
                        <td className="p-3 font-mono font-bold text-[#1E3E24]">
                          <div>{product.price.toLocaleString('vi-VN')}₫</div>
                          {product.originalPrice && (
                            <div className="text-[10px] text-stone-400 line-through">
                              {product.originalPrice.toLocaleString('vi-VN')}₫
                            </div>
                          )}
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={() => openEditRankModal(product)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold transition-colors cursor-pointer"
                            title="Chỉnh điểm xếp hạng & số lượt đánh giá"
                          >
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                            <span>{product.rating.toFixed(1)}</span>
                            <span className="text-[10px] text-amber-700/80 font-normal">({product.reviewCount})</span>
                          </button>
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={() => handleToggleStock(product.id)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                              product.inStock
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-red-100 text-red-800 hover:bg-red-200'
                            }`}
                          >
                            {product.inStock ? '✓ Còn Hàng' : '✕ Hết Hàng'}
                          </button>
                        </td>
                        <td className="p-3 text-[#526856]">
                          <span className="px-2 py-0.5 rounded bg-stone-100 text-[11px]">
                            Mệnh {product.fengShuiElement}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openEditProductModal(product)}
                              className="p-1.5 text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                              title="Sửa thông tin sản phẩm"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setProductToDelete(product)}
                              className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              title="Xóa cây cảnh khỏi vườn"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onNavigate('products')}
                              className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                              title="Xem trên cửa hàng"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-12 text-center text-xs text-[#526856]">
                  Không tìm thấy sản phẩm nào khớp với điều kiện tìm kiếm.
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              TAB 2: REVENUE MANAGEMENT (QUẢN LÝ DOANH THU)
              ========================================================= */}
          {activeTab === 'revenue' && (
            <div className="p-3.5 sm:p-6 space-y-6 sm:space-y-8">
              {/* Top Revenue Summary & Export */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-[#2B402E]/10 pb-4 sm:pb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Báo Cáo & Phân Tích Doanh Thu Hệ Thống</span>
                  </h3>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Tổng hợp số liệu tài chính từ tất cả đơn hàng thanh toán qua VietQR, MoMo, Thẻ quốc tế và COD.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Xuất Báo Cáo CSV</span>
                  </button>
                </div>
              </div>

              {/* 3 Analytics Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/15">
                  <span className="text-[11px] font-semibold text-[#3D6944] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <Wallet className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Tổng Thu Nhận Được</span>
                  </span>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {totalRevenue.toLocaleString('vi-VN')}₫
                  </div>
                  <p className="text-xs text-[#526856] mt-1">
                    Đã bao gồm phí vận chuyển và trừ voucher khuyến mãi.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/15">
                  <span className="text-[11px] font-semibold text-[#3D6944] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Giá Trị Đơn Trung Bình (AOV)</span>
                  </span>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {averageOrderValue.toLocaleString('vi-VN')}₫
                  </div>
                  <p className="text-xs text-[#526856] mt-1">
                    Dựa trên tổng {orders.length} đơn hàng đã phát sinh.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/15">
                  <span className="text-[11px] font-semibold text-[#3D6944] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <PackageCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Số Cây Bán Ra Thực Tế</span>
                  </span>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {totalItemsSold} Tác Phẩm
                  </div>
                  <p className="text-xs text-[#526856] mt-1">
                    Đã kiểm tra chất lượng và cố định khung gỗ an toàn.
                  </p>
                </div>
              </div>

              {/* 6-Month Visual Bar Chart */}
              <div className="p-4 sm:p-6 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
                  <div>
                    <h4 className="text-sm font-bold text-[#182C1C] flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Biểu Đồ Tăng Trưởng Doanh Số Theo Tháng</span>
                    </h4>
                    <span className="text-xs text-[#556F59]">Số liệu kinh doanh 6 tháng gần nhất của 3L Garden</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 self-start sm:self-auto">
                    +24.6% so với quý trước
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-1.5 sm:gap-3 items-end h-40 sm:h-44 pt-6 pb-2 border-b border-[#2B402E]/15">
                  {monthlyRevenueTrend.map((m, idx) => {
                    const heightPercent = Math.max(Math.round((m.revenue / maxMonthRev) * 100), 15);
                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5 sm:gap-2 h-full justify-end group">
                        <span className="text-[9px] sm:text-[10px] font-mono font-semibold text-[#335038] opacity-0 group-hover:opacity-100 transition-opacity">
                          {Math.round(m.revenue / 1000000)}Tr
                        </span>
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className="w-full max-w-[48px] bg-gradient-to-t from-[#1C3320] to-[#347642] rounded-t-lg transition-all group-hover:brightness-110 shadow-xs"
                        />
                        <span className="text-[10px] sm:text-[11px] font-medium text-[#46604B] truncate">{m.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Revenue Distribution Grid: By Payment Method & By Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* By Payment Method */}
                <div className="p-5 rounded-2xl bg-white border border-[#2B402E]/10 shadow-xs">
                  <h4 className="text-sm font-bold text-[#182C1C] mb-4 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-700" />
                    <span>Doanh Thu Theo Phương Thức Thanh Toán</span>
                  </h4>

                  <div className="space-y-4">
                    {Object.entries(revenueByPayment).map(([key, data]) => {
                      const percent = totalRevenue > 0 ? Math.round((data.total / totalRevenue) * 100) : 0;
                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-[#182C1C]">{data.label} ({data.count} đơn)</span>
                            <span className="font-mono font-bold text-[#1C3B22]">
                              {data.total.toLocaleString('vi-VN')}₫ ({percent}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${percent}%` }}
                              className="h-full bg-[#2E683E] rounded-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* By Product Category */}
                <div className="p-5 rounded-2xl bg-white border border-[#2B402E]/10 shadow-xs">
                  <h4 className="text-sm font-bold text-[#182C1C] mb-4 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-700" />
                    <span>Doanh Thu Theo Phân Loại Sản Phẩm</span>
                  </h4>

                  <div className="space-y-4">
                    {Object.entries(revenueByCategory).map(([key, data]) => {
                      const percent = totalRevenue > 0 ? Math.round((data.total / totalRevenue) * 100) : 0;
                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-[#182C1C]">{data.label} ({data.count} cây)</span>
                            <span className="font-mono font-bold text-[#1C3B22]">
                              {data.total.toLocaleString('vi-VN')}₫ ({percent}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${percent}%` }}
                              className="h-full bg-[#1C3320] rounded-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB: PRODUCT REVIEWS & RATINGS MANAGEMENT (ĐÁNH GIÁ & XẾP HẠNG)
              ========================================================= */}
          {activeTab === 'reviews' && (
            <div className="p-3.5 sm:p-6 space-y-6">
              {/* Header & Actions */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#2B402E]/10 pb-5">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Quản Lý Đánh Giá Khách Hàng & Xếp Hạng Sản Phẩm</span>
                  </h3>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Kiểm duyệt đánh giá thực tế, phản hồi khách hàng dưới danh nghĩa nghệ nhân và điều chỉnh bảng xếp hạng sao trên cửa hàng.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSyncAllRatings}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white hover:bg-amber-50 text-[#182C1C] text-xs font-semibold rounded-xl border border-[#2B402E]/20 transition-all cursor-pointer whitespace-nowrap"
                    title="Tính lại điểm sao trung bình từ các đánh giá đã duyệt"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-amber-600" />
                    <span>Đồng Bộ Điểm Sao</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openAddReviewModal()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Thêm Đánh Giá Mới</span>
                  </button>
                </div>
              </div>

              {/* 4 Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800 uppercase tracking-wider mb-1">
                    <span>Điểm Trung Bình Vườn</span>
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0" />
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {averageCatalogRating.toFixed(1)} <span className="text-xs font-sans text-amber-700">/ 5.0 ★</span>
                  </div>
                  <p className="text-[11px] text-amber-900/75 mt-1">
                    Tính trên {productList.length} tác phẩm đang bày bán
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/15">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#3D6944] uppercase tracking-wider mb-1">
                    <span>Tổng Lượt Đánh Giá</span>
                    <MessageSquareQuote className="w-4 h-4 text-emerald-700 shrink-0" />
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {totalCatalogReviewsCount}
                  </div>
                  <p className="text-[11px] text-[#526856] mt-1">
                    {reviews.filter((r) => r.status === 'approved').length} bình luận hiển thị công khai
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/15">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#3D6944] uppercase tracking-wider mb-1">
                    <span>Tác Phẩm Hạng #1</span>
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                  </div>
                  <div className="text-sm font-serif font-bold text-[#142817] truncate">
                    {topRankedProduct ? topRankedProduct.name : 'Chưa có dữ liệu'}
                  </div>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>
                      {topRankedProduct ? `${topRankedProduct.rating.toFixed(1)}★ (${topRankedProduct.reviewCount} lượt)` : '—'}
                    </span>
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/15">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#526856] uppercase tracking-wider mb-1">
                    <span>Cần Kiểm Duyệt</span>
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    {pendingReviewsCount}
                  </div>
                  <p className="text-[11px] text-[#526856] mt-1">
                    Chờ duyệt · {reviews.filter((r) => r.status === 'hidden').length} đánh giá đang ẩn
                  </p>
                </div>
              </div>

              {/* Sub-view Switcher */}
              <div className="flex flex-wrap items-center gap-2 bg-[#F8FAF7] p-1.5 rounded-xl border border-[#2B402E]/10 w-fit">
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('ranking')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'ranking'
                      ? 'bg-[#1B3620] text-white shadow-xs'
                      : 'text-[#4B634F] hover:bg-white'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>Bảng Xếp Hạng Sản Phẩm ({rankedProducts.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('list')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'list'
                      ? 'bg-[#1B3620] text-white shadow-xs'
                      : 'text-[#4B634F] hover:bg-white'
                  }`}
                >
                  <MessageSquareQuote className="w-4 h-4" />
                  <span>Danh Sách Đánh Giá ({reviews.length})</span>
                  {pendingReviewsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-none">
                      {pendingReviewsCount}
                    </span>
                  )}
                </button>
              </div>

              {/* SUB-VIEW A: BẢNG XẾP HẠNG SẢN PHẨM */}
              {reviewsSubTab === 'ranking' && (
                <div className="space-y-4">
                  {/* Ranking Filters */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 p-3 sm:p-4 bg-[#F8FAF7] rounded-xl border border-[#2B402E]/10">
                    <div className="sm:col-span-5 relative">
                      <Search className="w-4 h-4 text-[#69806E] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={rankingSearch}
                        onChange={(e) => setRankingSearch(e.target.value)}
                        placeholder="Tìm sản phẩm theo tên hoặc tên khoa học..."
                        className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <select
                        value={rankingCatFilter}
                        onChange={(e) => setRankingCatFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      >
                        <option value="all">Tất cả danh mục</option>
                        <option value="bonsai">Bonsai Nghệ Thuật</option>
                        <option value="indoor">Cây Lọc Không Khí</option>
                        <option value="fengshui">Cây Phong Thủy</option>
                        <option value="desktop">Cây Để Bàn Mini</option>
                        <option value="planters">Chậu Gốm Sa Sành</option>
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <select
                        value={rankingSort}
                        onChange={(e) => setRankingSort(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs font-medium"
                      >
                        <option value="rating_desc">Xếp hạng cao → thấp</option>
                        <option value="reviews_desc">Nhiều đánh giá nhất</option>
                        <option value="rating_asc">Xếp hạng thấp → cao</option>
                        <option value="name_asc">Tên sản phẩm A → Z</option>
                      </select>
                    </div>
                  </div>

                  {/* Ranking Table */}
                  <div className="overflow-x-auto border border-[#2B402E]/10 rounded-xl w-full max-w-full">
                    <table className="w-full min-w-[720px] text-left text-xs">
                      <thead className="bg-[#FAFBF9] border-b border-[#2B402E]/10 text-[#4B634F] font-semibold uppercase tracking-wider text-[11px]">
                        <tr>
                          <th className="p-3 w-20">
                            <span className="inline-flex items-center gap-1">
                              <Trophy className="w-3.5 h-3.5 text-amber-600" />
                              <span>Hạng</span>
                            </span>
                          </th>
                          <th className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                              <span>Sản Phẩm</span>
                            </span>
                          </th>
                          <th className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <Layers className="w-3.5 h-3.5 text-emerald-700" />
                              <span>Danh Mục</span>
                            </span>
                          </th>
                          <th className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <Star className="w-3.5 h-3.5 text-amber-500" />
                              <span>Điểm Xếp Hạng</span>
                            </span>
                          </th>
                          <th className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-700" />
                              <span>Số Đánh Giá</span>
                            </span>
                          </th>
                          <th className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-emerald-700" />
                              <span>Thẻ Nổi Bật</span>
                            </span>
                          </th>
                          <th className="p-3 text-right">
                            <span className="inline-flex items-center gap-1.5">
                              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
                              <span>Thao Tác</span>
                            </span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2B402E]/10">
                        {rankedProducts.map((product, index) => {
                          const rankNum = index + 1;
                          const prodReviews = reviews.filter((r) => r.productId === product.id);
                          const approvedCount = prodReviews.filter((r) => r.status === 'approved').length;
                          const percent = Math.min(100, Math.round((product.rating / 5) * 100));
                          return (
                            <tr key={product.id} className="hover:bg-[#F9FAF8] transition-colors">
                              <td className="p-3">
                                <span
                                  className={`inline-flex items-center justify-center w-8 h-8 rounded-xl font-bold text-xs border ${
                                    rankNum === 1
                                      ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-2xs'
                                      : rankNum === 2
                                      ? 'bg-stone-100 text-stone-800 border-stone-300'
                                      : rankNum === 3
                                      ? 'bg-orange-100 text-orange-900 border-orange-200'
                                      : 'bg-[#F8FAF7] text-[#526856] border-[#2B402E]/10'
                                  }`}
                                >
                                  #{rankNum}
                                </span>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-11 h-11 rounded-lg object-cover border border-[#2B402E]/10 shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <div className="font-bold text-[#162719] truncate max-w-[220px]">
                                      {product.name}
                                    </div>
                                    <div className="text-[11px] text-[#607764] truncate max-w-[220px]">
                                      {product.vietnameseName}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded-md bg-[#EEF2EC] text-[#39503D] text-[11px] font-medium">
                                  {product.categoryLabel}
                                </span>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-1.5 mb-1">
                                  <div className="flex items-center gap-0.5">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                      <Star
                                        key={s}
                                        className={`w-3.5 h-3.5 ${
                                          s <= Math.round(product.rating)
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'text-stone-300'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <span className="font-mono font-bold text-[#142817]">
                                    {product.rating.toFixed(1)}
                                  </span>
                                </div>
                                <div className="w-28 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                                  <div
                                    style={{ width: `${percent}%` }}
                                    className="h-full bg-amber-400 rounded-full"
                                  />
                                </div>
                              </td>
                              <td className="p-3">
                                <div className="font-bold text-[#162719]">
                                  {product.reviewCount} lượt hiển thị
                                </div>
                                <div className="text-[11px] text-[#556F58]">
                                  {approvedCount} bình luận chi tiết
                                </div>
                              </td>
                              <td className="p-3">
                                {product.badge ? (
                                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                                    {product.badge}
                                  </span>
                                ) : (
                                  <span className="text-stone-400 text-[11px]">Không có</span>
                                )}
                              </td>
                              <td className="p-3 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => openEditRankModal(product)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
                                    title="Chỉnh sửa điểm xếp hạng & số lượt"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                    <span>Chỉnh Hạng</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSyncSingleProductRating(product.id)}
                                    className="p-1.5 text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                                    title="Đồng bộ từ bình luận đã duyệt"
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => openAddReviewModal(product.id)}
                                    className="p-1.5 text-[#1B3620] hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                                    title="Thêm đánh giá cho cây này"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* SUB-VIEW B: DANH SÁCH ĐÁNH GIÁ KHÁCH HÀNG */}
              {reviewsSubTab === 'list' && (
                <div className="space-y-4">
                  {/* Filters Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 p-3 sm:p-4 bg-[#F8FAF7] rounded-xl border border-[#2B402E]/10">
                    <div className="sm:col-span-4 relative">
                      <Search className="w-4 h-4 text-[#69806E] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={reviewSearch}
                        onChange={(e) => setReviewSearch(e.target.value)}
                        placeholder="Tìm tên khách, nội dung đánh giá hoặc tên cây..."
                        className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <select
                        value={reviewProductFilter}
                        onChange={(e) => setReviewProductFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      >
                        <option value="all">Tất cả sản phẩm</option>
                        {productList.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <select
                        value={reviewRatingFilter}
                        onChange={(e) => setReviewRatingFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      >
                        <option value="all">Tất cả số sao</option>
                        <option value="5">5 Sao ★★★★★</option>
                        <option value="4">4 Sao ★★★★</option>
                        <option value="3">3 Sao ★★★</option>
                        <option value="low">1 - 2 Sao ★</option>
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <select
                        value={reviewStatusFilter}
                        onChange={(e) => setReviewStatusFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                      >
                        <option value="all">Tất cả trạng thái ({reviews.length})</option>
                        <option value="approved">Đã duyệt hiển thị</option>
                        <option value="pending">Chờ duyệt</option>
                        <option value="hidden">Đang ẩn</option>
                      </select>
                    </div>
                  </div>

                  {/* Reviews List */}
                  {filteredReviews.length === 0 ? (
                    <div className="py-12 text-center bg-[#FAFBF9] rounded-2xl border border-dashed border-[#2B402E]/20">
                      <MessageSquareQuote className="w-10 h-10 text-[#648469] mx-auto mb-2.5 opacity-50" />
                      <h4 className="text-sm font-semibold text-[#182C1C]">
                        Không có đánh giá nào khớp bộ lọc
                      </h4>
                      <p className="text-xs text-[#586D5B] mt-1">
                        Thử đổi điều kiện lọc hoặc thêm đánh giá khách hàng mới.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredReviews.map((rev) => {
                        const prod = productList.find((p) => p.id === rev.productId);
                        return (
                          <div
                            key={rev.id}
                            className="p-4 sm:p-5 rounded-2xl bg-white border border-[#2B402E]/10 hover:border-emerald-700/30 transition-all shadow-2xs space-y-3"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="flex items-start gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-full bg-[#1C3220] text-white flex items-center justify-center font-bold text-xs shrink-0">
                                  {rev.customerName.charAt(0).toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-xs text-[#162719]">
                                      {rev.customerName}
                                    </span>
                                    {rev.verifiedPurchase && (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                                        <CheckCircle2 className="w-3 h-3" />
                                        <span>Đã mua tại vườn</span>
                                      </span>
                                    )}
                                    <span
                                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                                        rev.status === 'approved'
                                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                          : rev.status === 'pending'
                                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                                          : 'bg-stone-100 text-stone-700 border-stone-200'
                                      }`}
                                    >
                                      {rev.status === 'approved'
                                        ? 'Đang hiển thị'
                                        : rev.status === 'pending'
                                        ? 'Chờ duyệt'
                                        : 'Đã ẩn'}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[#5E7361]">
                                    <span className="inline-flex items-center gap-0.5">
                                      {[1, 2, 3, 4, 5].map((s) => (
                                        <Star
                                          key={s}
                                          className={`w-3.5 h-3.5 ${
                                            s <= rev.rating
                                              ? 'fill-amber-400 text-amber-400'
                                              : 'text-stone-300'
                                          }`}
                                        />
                                      ))}
                                    </span>
                                    <span>·</span>
                                    <span>{new Date(rev.createdAt).toLocaleDateString('vi-VN')}</span>
                                    {rev.customerEmail && (
                                      <>
                                        <span>·</span>
                                        <span className="truncate">{rev.customerEmail}</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Linked Product Pill */}
                              {prod && (
                                <div className="flex items-center gap-2 bg-[#FAFBF9] px-2.5 py-1.5 rounded-xl border border-[#2B402E]/10 shrink-0 max-w-xs">
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-7 h-7 rounded-md object-cover shrink-0"
                                  />
                                  <span className="text-[11px] font-semibold text-[#182C1C] truncate">
                                    {prod.name}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Review Text */}
                            <div className="pl-0 sm:pl-12 space-y-1.5">
                              {rev.title && (
                                <div className="text-xs font-bold text-[#142817]">{rev.title}</div>
                              )}
                              <p className="text-xs text-[#3E5542] leading-relaxed">{rev.comment}</p>

                              {/* Admin Reply Box */}
                              {rev.adminReply && (
                                <div className="mt-2.5 p-3 rounded-xl bg-[#F0F5F1] border border-emerald-700/15 text-xs">
                                  <div className="flex items-center gap-1.5 font-bold text-[#193B20] mb-1 text-[11px]">
                                    <Reply className="w-3.5 h-3.5 text-emerald-700" />
                                    <span>Phản Hồi Từ Nghệ Nhân 3L Garden</span>
                                    {rev.adminReplyAt && (
                                      <span className="font-normal text-[#556F58]">
                                        · {new Date(rev.adminReplyAt).toLocaleDateString('vi-VN')}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[#354E39] leading-relaxed">{rev.adminReply}</p>
                                </div>
                              )}
                            </div>

                            {/* Action Toolbar */}
                            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#2B402E]/10">
                              {rev.status !== 'approved' ? (
                                <button
                                  type="button"
                                  onClick={() => handleToggleReviewStatus(rev, 'approved')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                  <span>Duyệt Hiển Thị</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleToggleReviewStatus(rev, 'hidden')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>Ẩn Đánh Giá</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => openEditReviewModal(rev)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 border border-[#2B402E]/20 text-[11px] font-semibold transition-colors cursor-pointer"
                              >
                                <Reply className="w-3.5 h-3.5" />
                                <span>{rev.adminReply ? 'Sửa / Phản Hồi' : 'Phản Hồi & Sửa'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setReviewToDelete(rev)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-semibold transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Xóa</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              TAB 3: ACCOUNT MANAGEMENT (QUẢN LÝ TÀI KHOẢN)
              ========================================================= */}
          {activeTab === 'accounts' && (
            <div className="p-3.5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                    <Users className="w-5 h-5 text-sky-700 shrink-0" />
                    <span>Quản Lý Tài Khoản Khách Hàng & Nhân Viên</span>
                  </h3>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Phân quyền tài khoản (trừ Admin) thành Khách Hàng hoặc Nhân Viên và theo dõi trạng thái hoạt động.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={openAddAccountModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Thêm Tài Khoản Mới</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 mb-6 p-3 sm:p-4 bg-[#F8FAF7] rounded-xl border border-[#2B402E]/10">
                <div className="sm:col-span-8 relative">
                  <Search className="w-4 h-4 text-[#69806E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={accountSearch}
                    onChange={(e) => setAccountSearch(e.target.value)}
                    placeholder="Tìm theo họ tên, email hoặc số điện thoại..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-4">
                  <select
                    value={accountRoleFilter}
                    onChange={(e) => setAccountRoleFilter(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/15 rounded-lg text-xs"
                  >
                    <option value="all">Tất cả phân quyền ({allUsers.length})</option>
                    <option value="customer">Khách Hàng</option>
                    <option value="staff">Nhân Viên</option>
                    <option value="admin">Quản Trị Viên (Admin)</option>
                  </select>
                </div>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto border border-[#2B402E]/10 rounded-xl w-full max-w-full">
                <table className="w-full min-w-[660px] text-left text-xs">
                  <thead className="bg-[#FAFBF9] border-b border-[#2B402E]/10 text-[#4B634F] font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <UserIcon className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Người Dùng</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Email Liên Hệ</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Số Điện Thoại</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Phân Quyền</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Trạng Thái</span>
                        </span>
                      </th>
                      <th className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Ngày Đăng Ký</span>
                        </span>
                      </th>
                      <th className="p-3 text-right">
                        <span className="inline-flex items-center gap-1.5">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Thao Tác</span>
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2B402E]/10">
                    {filteredUsers.map((u) => {
                      const isUserAdmin = u.role === 'admin' || u.isAdmin;
                      const isUserStaff = !isUserAdmin && u.role === 'staff';
                      const isLocked = u.status === 'locked';
                      return (
                        <tr key={u.id} className="hover:bg-[#F9FAF8] transition-colors">
                          <td className="p-3 font-semibold text-[#162719]">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold uppercase text-white ${
                                  isUserAdmin ? 'bg-emerald-800' : isUserStaff ? 'bg-sky-700' : 'bg-[#1C3220]'
                                }`}
                              >
                                {u.fullName.charAt(0)}
                              </div>
                              <span className="truncate max-w-[150px]">{u.fullName}</span>
                            </div>
                          </td>
                          <td className="p-3 text-[#39503D]">{u.email || 'Chưa cập nhật'}</td>
                          <td className="p-3 font-mono text-[#39503D]">{u.phone || 'Chưa cập nhật'}</td>
                          <td className="p-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                                isUserAdmin
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : isUserStaff
                                  ? 'bg-sky-100 text-sky-900 border border-sky-300'
                                  : 'bg-stone-100 text-stone-700 border border-stone-200'
                              }`}
                            >
                              {isUserAdmin ? (
                                <>
                                  <ShieldCheck className="w-3 h-3" />
                                  <span>Quản Trị Viên</span>
                                </>
                              ) : isUserStaff ? (
                                <>
                                  <Briefcase className="w-3 h-3" />
                                  <span>Nhân Viên</span>
                                </>
                              ) : (
                                <>
                                  <UserIcon className="w-3 h-3" />
                                  <span>Khách Hàng</span>
                                </>
                              )}
                            </span>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                isLocked ? 'bg-red-100 text-red-700' : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {isLocked ? 'Đang Khóa' : 'Hoạt Động'}
                            </span>
                          </td>
                          <td className="p-3 text-[#526856]">
                            {new Date(u.registeredAt).toLocaleDateString('vi-VN')}
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => openEditAccountModal(u)}
                                className="p-1.5 text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                                title="Sửa thông tin hoặc phân quyền"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              {u.id !== 'admin-root' && (
                                <button
                                  onClick={() => setUserToDelete(u)}
                                  className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                  title="Xóa tài khoản"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 4: ORDERS MANAGEMENT
              ========================================================= */}
          {activeTab === 'orders' && (
            <div className="p-3.5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-purple-700 shrink-0" />
                    <span>Quản Lý Danh Sách Đơn Hàng ({orders.length})</span>
                  </h3>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Theo dõi tiến độ đóng gói khung gỗ và vận chuyển cây cảnh đến gia chủ.
                  </p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="py-16 text-center bg-[#FAFBF9] rounded-2xl border border-dashed border-[#2B402E]/20">
                  <ShoppingBag className="w-12 h-12 text-[#648469] mx-auto mb-3 opacity-50" />
                  <h4 className="text-sm font-semibold text-[#182C1C]">Chưa có đơn hàng nào</h4>
                  <p className="text-xs text-[#586D5B] mt-1 max-w-sm mx-auto">
                    Khi khách hàng đặt mua cây cảnh hoặc chậu gốm, thông tin đơn hàng và mã vận đơn sẽ hiển thị đầy đủ tại đây.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2B402E]/10 pb-3">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="font-mono font-bold text-sm text-[#18361E]">
                            Mã: {order.id}
                          </span>
                          <span className="text-xs text-[#5E7562]">
                            {new Date(order.createdAt).toLocaleString('vi-VN')}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="flex items-center gap-1.5 bg-white border border-[#2B402E]/20 rounded-xl px-2.5 py-1 shadow-2xs">
                            <Truck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <select
                              value={order.deliveryStatus}
                              onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                              className="text-xs font-semibold text-[#18361E] bg-transparent focus:outline-none cursor-pointer"
                              title="Cập nhật tiến độ giao hàng"
                            >
                              <option value="confirmed">Đã xác nhận</option>
                              <option value="packing">Đang đóng khung gỗ</option>
                              <option value="shipping">Đang giao hàng</option>
                              <option value="delivered">Đã giao thành công</option>
                            </select>
                          </div>
                          <span className="font-mono font-bold text-sm text-[#193A20]">
                            {order.total.toLocaleString('vi-VN')}₫
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <strong className="flex items-center gap-1.5 text-[#182C1C] mb-1.5">
                            <UserIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <span>Thông tin khách hàng:</span>
                          </strong>
                          <p className="text-[#4E6652] flex items-center gap-1.5">
                            <UserIcon className="w-3 h-3 text-stone-400 shrink-0" />
                            <span>Họ tên: {order.customer.fullName}</span>
                          </p>
                          <p className="text-[#4E6652] flex items-center gap-1.5 mt-0.5">
                            <Phone className="w-3 h-3 text-stone-400 shrink-0" />
                            <span>Số điện thoại: {order.customer.phone}</span>
                          </p>
                          <p className="text-[#4E6652] flex items-start gap-1.5 mt-0.5">
                            <MapPin className="w-3 h-3 text-stone-400 shrink-0 mt-0.5" />
                            <span>
                              Địa chỉ: {order.customer.address}, {order.customer.district}, {order.customer.city}
                            </span>
                          </p>
                          <p className="text-[#4E6652] flex items-center gap-1.5 mt-1">
                            <CreditCard className="w-3 h-3 text-emerald-700 shrink-0" />
                            <span>
                              Hình thức: <strong>{order.paymentMethod.toUpperCase()}</strong> ({order.paymentStatus === 'paid' ? 'Đã thanh toán' : 'Chờ thu COD'})
                            </span>
                          </p>
                        </div>
                        <div>
                          <strong className="flex items-center gap-1.5 text-[#182C1C] mb-1.5">
                            <Sprout className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <span>Cây cảnh đã đặt:</span>
                          </strong>
                          <ul className="space-y-1">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex items-center justify-between text-[#3F5743]">
                                <span>
                                  {item.product.name} (x{item.quantity})
                                </span>
                                <span className="font-mono font-semibold">
                                  {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              TAB: ACTIVITY LOGS (QUẢN LÝ NHẬT KÝ HOẠT ĐỘNG)
              ========================================================= */}
          {activeTab === 'logs' && (
            <div className="p-3.5 sm:p-6">
              {/* Header & Quick Action Buttons */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-emerald-700 shrink-0" />
                    <h3 className="text-base font-serif font-bold text-[#142817]">
                      Nhật Ký Hoạt Động & Kiểm Toán Hệ Thống (Audit Logs)
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-300">
                      {activityLogs.length} sự kiện
                    </span>
                  </div>
                  <p className="text-xs text-[#526856] mt-0.5">
                    Ghi nhận dòng thời gian thực về thao tác cây cảnh, biến động đơn hàng, phân quyền tài khoản và phiên đăng nhập.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setIsAddLogNoteOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-xs active:scale-98"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm Ghi Chú</span>
                  </button>

                  <button
                    onClick={handleExportLogsCSV}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-all cursor-pointer shadow-2xs"
                  >
                    <FileDown className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Xuất CSV</span>
                  </button>

                  <button
                    onClick={handleRefreshLogs}
                    className="p-2 bg-white hover:bg-stone-50 text-stone-600 rounded-xl border border-stone-300 transition-colors cursor-pointer"
                    title="Làm mới dữ liệu nhật ký"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setIsResetLogsModalOpen(true)}
                    className="p-2 bg-white hover:bg-red-50 text-red-600 rounded-xl border border-red-200 transition-colors cursor-pointer"
                    title="Đặt lại hoặc làm trống nhật ký"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 4 Summary Stat Mini-Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <div className="bg-[#FAFBF9] p-3.5 rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-[#556F58] font-medium flex items-center justify-between">
                    <span>Tổng Nhật Ký</span>
                    <History className="w-3.5 h-3.5 text-emerald-700" />
                  </div>
                  <div className="text-xl font-bold font-serif text-[#142817] mt-1">{activityLogs.length}</div>
                  <div className="text-[10px] text-[#69826C] mt-0.5">Sự kiện đã lưu bền vững</div>
                </div>

                <div className="bg-[#FAFBF9] p-3.5 rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-[#556F58] font-medium flex items-center justify-between">
                    <span>Thao Tác Quản Trị</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                  </div>
                  <div className="text-xl font-bold font-serif text-[#142817] mt-1">
                    {activityLogs.filter((l) => l.actorRole === 'admin').length}
                  </div>
                  <div className="text-[10px] text-purple-800 font-medium mt-0.5">Thực hiện bởi Admin</div>
                </div>

                <div className="bg-[#FAFBF9] p-3.5 rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-[#556F58] font-medium flex items-center justify-between">
                    <span>Đơn Hàng & Khách</span>
                    <ShoppingBag className="w-3.5 h-3.5 text-amber-700" />
                  </div>
                  <div className="text-xl font-bold font-serif text-[#142817] mt-1">
                    {activityLogs.filter((l) => l.category === 'order' || l.actorRole === 'customer').length}
                  </div>
                  <div className="text-[10px] text-amber-800 font-medium mt-0.5">Giao dịch khách mua cây</div>
                </div>

                <div className="bg-[#FAFBF9] p-3.5 rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-[#556F58] font-medium flex items-center justify-between">
                    <span>Cảnh Báo & Bảo Mật</span>
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  </div>
                  <div className="text-xl font-bold font-serif text-[#142817] mt-1">
                    {activityLogs.filter((l) => l.status === 'warning' || l.status === 'error').length}
                  </div>
                  <div className="text-[10px] text-rose-700 font-medium mt-0.5">Cần chú ý & kiểm tra</div>
                </div>
              </div>

              {/* Advanced Filters & Search Bar */}
              <div className="bg-[#FAFBF9] p-4 rounded-2xl border border-[#2B402E]/10 mb-6 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={logSearch}
                      onChange={(e) => setLogSearch(e.target.value)}
                      placeholder="Tìm theo tiêu đề, người thao tác, mã sản phẩm (#p19), mã đơn, IP..."
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <select
                      value={logCategoryFilter}
                      onChange={(e) => setLogCategoryFilter(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs text-[#182C1C] cursor-pointer"
                    >
                      <option value="all">Tất cả danh mục</option>
                      <option value="product">Cây cảnh & Sản phẩm</option>
                      <option value="order">Đơn hàng & Giao vận</option>
                      <option value="account">Tài khoản & Phân quyền</option>
                      <option value="revenue">Doanh thu & Tài chính</option>
                      <option value="auth">Đăng nhập & Bảo mật</option>
                      <option value="system">Hệ thống tự động</option>
                    </select>

                    <select
                      value={logRoleFilter}
                      onChange={(e) => setLogRoleFilter(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs text-[#182C1C] cursor-pointer"
                    >
                      <option value="all">Tất cả vai trò</option>
                      <option value="admin">Quản trị viên (Admin)</option>
                      <option value="customer">Khách hàng</option>
                      <option value="system">Hệ thống</option>
                    </select>

                    <select
                      value={logStatusFilter}
                      onChange={(e) => setLogStatusFilter(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs text-[#182C1C] cursor-pointer"
                    >
                      <option value="all">Tất cả trạng thái</option>
                      <option value="success">Thành công</option>
                      <option value="info">Thông tin</option>
                      <option value="warning">Cảnh báo</option>
                      <option value="error">Lỗi</option>
                    </select>

                    <select
                      value={logTimeFilter}
                      onChange={(e) => setLogTimeFilter(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs text-[#182C1C] cursor-pointer"
                    >
                      <option value="all">Mọi mốc thời gian</option>
                      <option value="today">24 giờ qua</option>
                      <option value="7days">7 ngày qua</option>
                      <option value="30days">30 ngày qua</option>
                    </select>

                    {(logSearch || logCategoryFilter !== 'all' || logRoleFilter !== 'all' || logStatusFilter !== 'all' || logTimeFilter !== 'all') && (
                      <button
                        onClick={() => {
                          setLogSearch('');
                          setLogCategoryFilter('all');
                          setLogRoleFilter('all');
                          setLogStatusFilter('all');
                          setLogTimeFilter('all');
                        }}
                        className="px-3 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                      >
                        Đặt lại bộ lọc
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#556F58] pt-1 border-t border-[#2B402E]/5">
                  <span>
                    Hiển thị <strong>{filteredLogs.length}</strong> / <strong>{activityLogs.length}</strong> sự kiện được ghi nhận
                  </span>
                  <span className="text-stone-400">Tự động đồng bộ và lưu trữ cục bộ (Local Storage)</span>
                </div>
              </div>

              {/* Activity Log Entries Timeline / List */}
              {filteredLogs.length === 0 ? (
                <div className="py-16 text-center bg-[#FAFBF9] rounded-2xl border border-dashed border-[#2B402E]/20">
                  <History className="w-12 h-12 text-[#648469] mx-auto mb-3 opacity-40" />
                  <h4 className="text-sm font-semibold text-[#182C1C]">Không tìm thấy nhật ký hoạt động phù hợp</h4>
                  <p className="text-xs text-[#586D5B] mt-1 max-w-sm mx-auto">
                    Thử tìm với từ khóa khác hoặc bấm nút "Đặt lại bộ lọc" để xem toàn bộ sự kiện đã ghi nhận.
                  </p>
                  <button
                    onClick={() => {
                      setLogSearch('');
                      setLogCategoryFilter('all');
                      setLogRoleFilter('all');
                      setLogStatusFilter('all');
                      setLogTimeFilter('all');
                    }}
                    className="mt-4 px-4 py-2 bg-[#1B3620] text-white text-xs font-semibold rounded-xl hover:bg-[#284E2F] transition-colors cursor-pointer"
                  >
                    Xem tất cả {activityLogs.length} nhật ký
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLogs.map((log) => {
                    const catMeta = getCategoryMeta(log.category);
                    const statusMeta = getStatusMeta(log.status);
                    const CatIcon = catMeta.icon;
                    const StatusIcon = statusMeta.icon;

                    return (
                      <div
                        key={log.id}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#2B402E]/10 hover:border-[#2B402E]/25 transition-all shadow-2xs space-y-3"
                      >
                        {/* Top Meta Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2B402E]/5 pb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {/* Category Badge */}
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border ${catMeta.color}`}>
                              <CatIcon className="w-3 h-3" />
                              <span>{catMeta.label}</span>
                            </span>

                            {/* Status Pill */}
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusMeta.color}`}>
                              <StatusIcon className="w-2.5 h-2.5" />
                              <span>{statusMeta.label}</span>
                            </span>

                            {/* Technical Action Tag */}
                            <span className="font-mono text-[10px] text-stone-500 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                              #{log.action}
                            </span>
                          </div>

                          {/* Relative & Absolute Timestamp */}
                          <div className="text-right flex items-center sm:justify-end gap-1.5 text-xs text-[#526856]">
                            <Clock className="w-3.5 h-3.5 text-stone-400" />
                            <span className="font-semibold text-[#182C1C]">{formatLogRelativeTime(log.timestamp)}</span>
                            <span className="text-[11px] text-stone-400">
                              ({new Date(log.timestamp).toLocaleString('vi-VN')})
                            </span>
                          </div>
                        </div>

                        {/* Title & Actor Row */}
                        <div className="space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h4 className="text-sm font-serif font-bold text-[#142817] flex items-center gap-2">
                              <span>{log.title}</span>
                            </h4>

                            {/* Actor Badge */}
                            <div className="flex items-center gap-1.5 text-xs">
                              <span className="text-stone-400 text-[11px]">Người thực hiện:</span>
                              <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                log.actorRole === 'admin'
                                  ? 'bg-purple-100 text-purple-900 border border-purple-200'
                                  : log.actorRole === 'customer'
                                  ? 'bg-sky-100 text-sky-900 border border-sky-200'
                                  : 'bg-stone-100 text-stone-800 border border-stone-200'
                              }`}>
                                {log.actor}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-[#3E5542] leading-relaxed">
                            {log.description}
                          </p>
                        </div>

                        {/* Footer Details & Diagnostics */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#2B402E]/5 text-[11px] text-stone-500">
                          <div className="flex flex-wrap items-center gap-3">
                            {log.targetId && (
                              <span className="font-mono bg-stone-50 px-2 py-0.5 rounded border border-stone-200 text-stone-600">
                                Đối tượng: <strong>{log.targetId}</strong>
                              </span>
                            )}
                            {log.ipAddress && (
                              <span className="text-stone-500">
                                IP: <span className="font-mono text-stone-700">{log.ipAddress}</span>
                              </span>
                            )}
                            {log.device && (
                              <span className="text-stone-500 hidden md:inline truncate max-w-xs">
                                Thiết bị: {log.device}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => setSelectedLogDetail(log)}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer self-start sm:self-auto border border-stone-200 hover:border-emerald-300"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Chi Tiết Sự Kiện</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              TAB 5: VOUCHERS
              ========================================================= */}
          {activeTab === 'vouchers' && (
            <div className="p-3.5 sm:p-6">
              <div className="mb-6">
                <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                  <TicketPercent className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>Kho Mã Ưu Đãi & Khuyến Mãi 3L Garden</span>
                </h3>
                <p className="text-xs text-[#526856] mt-0.5">
                  Các mã giảm giá đang áp dụng khi khách hàng mua cây tại vườn hoặc đặt giao tận nhà.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2.5 py-1 rounded-lg border border-[#2B402E]/15 inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-emerald-700" />
                        <span>VUONXANH10</span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Giảm 10%
                      </span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Giảm ngay 10% giá trị đơn hàng cho khách mua cây cảnh nội thất.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Đang hoạt động trên toàn hệ thống</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2.5 py-1 rounded-lg border border-[#2B402E]/15 inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        <span>CHAOBAN15</span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Giảm 15%
                      </span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Ưu đãi 15% dành riêng cho khách hàng đăng ký thành viên mới lần đầu.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold flex items-center gap-1.5">
                    <UserIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Áp dụng cho thành viên mới</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2.5 py-1 rounded-lg border border-[#2B402E]/15 inline-flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-sky-700" />
                        <span>FREESHIP1TR</span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Miễn Phí Ship
                      </span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Miễn phí vận chuyển tận nhà kèm đóng khung gỗ cho đơn từ 1.000.000₫.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Tự động gợi ý trong giỏ hàng</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2.5 py-1 rounded-lg border border-[#2B402E]/15 inline-flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-600" />
                        <span>BONSAIVIP</span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Giảm 500.000₫
                      </span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Khuyến mãi đặc biệt cho các tác phẩm Bonsai Tùng La Hán và cây nghệ thuật cao cấp.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold flex items-center gap-1.5">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Dành cho đơn từ 3.000.000₫</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 6: SETTINGS
              ========================================================= */}
          {activeTab === 'settings' && (
            <div className="p-3.5 sm:p-6">
              <div className="mb-6">
                <h3 className="text-base font-serif font-bold text-[#142817] flex items-center gap-2">
                  <Settings className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Thông Tin Cửa Hàng & Vườn Ươm 3L Garden</span>
                </h3>
                <p className="text-xs text-[#526856] mt-0.5">
                  Thông tin địa chỉ showroom, hotline và thông tin hỗ trợ kỹ thuật cây xanh.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/20 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#16351B] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Tài Khoản Quản Trị Hệ Thống</span>
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5">
                        <UserIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Tên tài khoản admin:</span>
                      </span>
                      <strong className="text-[#152F1A] font-mono">{ADMIN_CREDENTIALS.username}</strong>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Email quản trị:</span>
                      </span>
                      <strong className="text-[#152F1A]">{ADMIN_CREDENTIALS.email}</strong>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Cấp độ quyền:</span>
                      </span>
                      <strong className="text-emerald-800">Toàn quyền Super Administrator</strong>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#2B402E]/15 space-y-3 shadow-xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#16351B] flex items-center gap-2">
                    <Store className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Thông Tin Showroom & Hotline Vườn</span>
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5 shrink-0">
                        <Leaf className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Tên thương hiệu:</span>
                      </span>
                      <strong className="text-[#152F1A] text-right">3L Garden (Lành · Lộc · Lâu)</strong>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5 shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Địa chỉ showroom:</span>
                      </span>
                      <strong className="text-[#152F1A] text-right">Số 11 đường số 10, P. Lưu Kiếm, TP. Hải Phòng</strong>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5 shrink-0">
                        <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Hotline tư vấn:</span>
                      </span>
                      <strong className="text-[#152F1A] font-mono">1900 8829</strong>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#2B402E]/10 gap-2">
                      <span className="text-[#556F58] inline-flex items-center gap-1.5 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>Giờ mở cửa:</span>
                      </span>
                      <strong className="text-[#152F1A]">8:00 - 20:00 hàng ngày</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================
          MODAL: THÊM / SỬA SẢN PHẨM CÂY CẢNH
          ========================================================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[92vh] flex flex-col">
            {/* Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate pr-2">
                {editingProduct ? `Sửa Tác Phẩm: ${editingProduct.name}` : 'Thêm Cây Cảnh Mới Vào Vườn'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form */}
            <form onSubmit={handleSaveProduct} className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Tên tác phẩm <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="vd: Bonsai Tùng La Hán Dáng Trực"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Tên gọi dân gian
                  </label>
                  <input
                    type="text"
                    value={prodVietName}
                    onChange={(e) => setProdVietName(e.target.value)}
                    placeholder="vd: Tùng La Hán (Vạn Niên Tùng)"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Danh mục <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="bonsai">Bonsai Nghệ Thuật</option>
                    <option value="indoor">Cây Lọc Không Khí</option>
                    <option value="fengshui">Cây Phong Thủy</option>
                    <option value="desktop">Cây Để Bàn Mini</option>
                    <option value="planters">Chậu Gốm Sa Sành</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Giá bán (VNĐ) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="10000"
                    step="10000"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl font-mono font-bold text-[#1C3B22]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Giá gốc (nếu có giảm giá)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10000"
                    value={prodOriginalPrice || ''}
                    onChange={(e) => setProdOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="vd: 2000000"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl font-mono text-stone-500"
                  />
                </div>
              </div>

              {/* Plant Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Chiều cao cây
                  </label>
                  <input
                    type="text"
                    value={prodHeight}
                    onChange={(e) => setProdHeight(e.target.value)}
                    placeholder="vd: 45cm - 55cm"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Mệnh phong thủy
                  </label>
                  <select
                    value={prodFengShui}
                    onChange={(e) => setProdFengShui(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="Kim">Mệnh Kim</option>
                    <option value="Mộc">Mệnh Mộc</option>
                    <option value="Thủy">Mệnh Thủy</option>
                    <option value="Hỏa">Mệnh Hỏa</option>
                    <option value="Thổ">Mệnh Thổ</option>
                    <option value="Đa năng">Đa Năng (Tất cả bản mệnh)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Độ khó chăm sóc
                  </label>
                  <select
                    value={prodCareLevel}
                    onChange={(e) => setProdCareLevel(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="Dễ chăm sóc">Dễ chăm sóc</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Cần kinh nghiệm">Cần kinh nghiệm</option>
                  </select>
                </div>
              </div>

              {/* Light & Watering */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Yêu cầu ánh sáng
                  </label>
                  <select
                    value={prodLight}
                    onChange={(e) => setProdLight(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="Ánh sáng khuếch tán">Ánh sáng khuếch tán</option>
                    <option value="Ưa bóng râm">Ưa bóng râm</option>
                    <option value="Ưa nắng trực tiếp">Ưa nắng trực tiếp</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Chế độ tưới nước
                  </label>
                  <input
                    type="text"
                    value={prodWatering}
                    onChange={(e) => setProdWatering(e.target.value)}
                    placeholder="vd: 2-3 ngày/lần khi đất se khô"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>
              </div>

              {/* Badge & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Thẻ nổi bật (Badge)
                  </label>
                  <input
                    type="text"
                    value={prodBadge}
                    onChange={(e) => setProdBadge(e.target.value)}
                    placeholder="vd: Bán Chạy Nhất, Nghệ Nhân Tạo Tác..."
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>

                <div className="flex items-center gap-3 pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodInStock}
                      onChange={(e) => setProdInStock(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-700 focus:ring-emerald-600"
                    />
                    <span className="font-semibold text-xs text-[#182C1C]">
                      Sản phẩm đang Còn Hàng
                    </span>
                  </label>
                </div>
              </div>

              {/* Image Picker */}
              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Chọn ảnh mẫu từ vườn hoặc dán link ảnh tùy chỉnh
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 mb-2">
                  {PRESET_PLANT_IMAGES.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setProdImage(img.path);
                        setProdCustomImageUrl('');
                      }}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                        prodImage === img.path && !prodCustomImageUrl
                          ? 'border-emerald-600 ring-2 ring-emerald-500/30'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img.path} alt={img.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={prodCustomImageUrl}
                  onChange={(e) => setProdCustomImageUrl(e.target.value)}
                  placeholder="Hoặc dán URL ảnh bên ngoài (https://...)"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl text-xs font-mono"
                />
              </div>

              {/* Descriptions */}
              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Mô tả ngắn gọn
                </label>
                <textarea
                  rows={2}
                  value={prodShortDesc}
                  onChange={(e) => setProdShortDesc(e.target.value)}
                  placeholder="Mô tả tóm tắt tác phẩm cây cảnh..."
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Mô tả chi tiết & nguồn gốc
                </label>
                <textarea
                  rows={3}
                  value={prodFullDesc}
                  onChange={(e) => setProdFullDesc(e.target.value)}
                  placeholder="Mô tả tường tận về dáng thế, chậu gốm, phong thủy..."
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-[#2B402E]/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  {editingProduct ? 'Lưu Thay Đổi Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: XÁC NHẬN XÓA SẢN PHẨM
          ========================================================= */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-4 sm:p-6 shadow-2xl border border-red-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#182C1C]">Xác Nhận Xóa Cây Cảnh?</h3>
              <p className="text-xs text-[#526856] mt-1.5 leading-relaxed">
                Bạn có chắc chắn muốn xóa tác phẩm <strong>"{productToDelete.name}"</strong> khỏi vườn? Thao tác này sẽ xóa vĩnh viễn cây cảnh khỏi danh sách sản phẩm.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteProduct}
                className="py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: THÊM / SỬA TÀI KHOẢN NGƯỜI DÙNG
          ========================================================= */}
      {isAccountModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate pr-2">
                {editingUser ? `Chỉnh Sửa Tài Khoản: ${editingUser.fullName}` : 'Thêm Tài Khoản Mới'}
              </h3>
              <button
                onClick={() => setIsAccountModalOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="p-4 sm:p-6 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={accName}
                  onChange={(e) => setAccName(e.target.value)}
                  placeholder="vd: Trần Minh Khang"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Địa chỉ Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={accEmail}
                  onChange={(e) => setAccEmail(e.target.value)}
                  placeholder="khang.tran@gmail.com"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={accPhone}
                  onChange={(e) => setAccPhone(e.target.value)}
                  placeholder="0987654321"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  {editingUser ? 'Mật khẩu mới (Để trống nếu không đổi)' : 'Mật khẩu đăng nhập'}
                </label>
                <input
                  type="password"
                  value={accPassword}
                  onChange={(e) => setAccPassword(e.target.value)}
                  placeholder={editingUser ? 'Nhập mật khẩu mới...' : 'Mặc định: 123'}
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Phân quyền (Role)
                  </label>
                  {editingUser && (editingUser.id === 'admin-root' || editingUser.role === 'admin' || editingUser.isAdmin) ? (
                    <div className="w-full px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Quản Trị Viên (Admin)</span>
                    </div>
                  ) : (
                    <select
                      value={accRole}
                      onChange={(e) => setAccRole(e.target.value as 'staff' | 'customer')}
                      className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                    >
                      <option value="customer">Khách Hàng</option>
                      <option value="staff">Nhân Viên</option>
                    </select>
                  )}
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Trạng thái
                  </label>
                  <select
                    value={accStatus}
                    onChange={(e) => setAccStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="active">Hoạt Động</option>
                    <option value="locked">Tạm Khóa</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-[#2B402E]/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAccountModalOpen(false)}
                  className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  {editingUser ? 'Lưu Thông Tin' : 'Tạo Tài Khoản'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: XÁC NHẬN XÓA TÀI KHOẢN
          ========================================================= */}
      {userToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-4 sm:p-6 shadow-2xl border border-red-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#182C1C]">Xác Nhận Xóa Tài Khoản?</h3>
              <p className="text-xs text-[#526856] mt-1.5 leading-relaxed">
                Bạn có chắc chắn muốn xóa tài khoản <strong>"{userToDelete.fullName}"</strong> ({userToDelete.email})? Thao tác này không thể hoàn tác.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setUserToDelete(null)}
                className="py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteUser}
                className="py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: CHI TIẾT NHẬT KÝ HOẠT ĐỘNG
          ========================================================= */}
      {selectedLogDetail && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[92vh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <History className="w-4 h-4 text-emerald-800 shrink-0" />
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate">
                  Chi Tiết Sự Kiện #{selectedLogDetail.id}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLogDetail(null)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 text-xs overflow-y-auto">
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                <div className="text-stone-500 text-[11px] mb-1">Tiêu đề sự kiện:</div>
                <div className="text-sm font-bold text-[#182C1C]">{selectedLogDetail.title}</div>
                <div className="text-stone-600 mt-1 leading-relaxed">{selectedLogDetail.description}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#FAFBF9] rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-stone-500">Người thực hiện:</div>
                  <div className="font-semibold text-[#182C1C] mt-0.5">{selectedLogDetail.actor}</div>
                  <div className="text-[10px] text-stone-400 capitalize">Vai trò: {selectedLogDetail.actorRole}</div>
                </div>

                <div className="p-3 bg-[#FAFBF9] rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-stone-500">Thời gian chính xác:</div>
                  <div className="font-semibold text-[#182C1C] mt-0.5">
                    {new Date(selectedLogDetail.timestamp).toLocaleString('vi-VN')}
                  </div>
                  <div className="text-[10px] text-stone-400">
                    {formatLogRelativeTime(selectedLogDetail.timestamp)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#FAFBF9] rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-stone-500">Danh mục & Hành động:</div>
                  <div className="font-semibold text-[#182C1C] mt-0.5 capitalize">
                    {getCategoryMeta(selectedLogDetail.category).label}
                  </div>
                  <div className="font-mono text-[10px] text-stone-500 mt-0.5">#{selectedLogDetail.action}</div>
                </div>

                <div className="p-3 bg-[#FAFBF9] rounded-xl border border-[#2B402E]/10">
                  <div className="text-[11px] text-stone-500">Mức độ trạng thái:</div>
                  <div className="font-semibold text-[#182C1C] mt-0.5">
                    {getStatusMeta(selectedLogDetail.status).label}
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Mã đối tượng: {selectedLogDetail.targetId || 'N/A'}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between text-stone-600 gap-2">
                  <span className="text-stone-400 shrink-0">Địa chỉ IP:</span>
                  <span className="font-semibold text-stone-800 truncate">{selectedLogDetail.ipAddress || '127.0.0.1'}</span>
                </div>
                <div className="flex justify-between text-stone-600 gap-2">
                  <span className="text-stone-400 shrink-0">Thiết bị / Browser:</span>
                  <span className="font-semibold text-stone-800 text-right truncate max-w-xs">{selectedLogDetail.device || 'Desktop Web Client'}</span>
                </div>
                <div className="flex justify-between text-stone-600 gap-2">
                  <span className="text-stone-400 shrink-0">ISO Timestamp:</span>
                  <span className="font-semibold text-stone-800 truncate">{selectedLogDetail.timestamp}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(JSON.stringify(selectedLogDetail, null, 2));
                    showToast('Đã sao chép dữ liệu JSON của bản ghi log!');
                  }}
                  className="px-3.5 sm:px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Sao Chép JSON
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLogDetail(null)}
                  className="px-4 sm:px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: THÊM GHI CHÚ HOẠT ĐỘNG THỦ CÔNG
          ========================================================= */}
      {isAddLogNoteOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[92vh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <Plus className="w-4 h-4 text-emerald-800 shrink-0" />
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate">
                  Ghi Nhận Nhật Ký Hoạt Động
                </h3>
              </div>
              <button
                onClick={() => setIsAddLogNoteOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManualNote} className="p-4 sm:p-6 space-y-3.5 text-xs overflow-y-auto">
              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Tiêu đề hoạt động <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="vd: Kiểm kê định kỳ vườn bonsai Lưu Kiếm"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Phân loại
                  </label>
                  <select
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="system">Hệ thống & Vận hành</option>
                    <option value="product">Cây cảnh & Sản phẩm</option>
                    <option value="order">Đơn hàng & Giao vận</option>
                    <option value="account">Tài khoản & Nhân sự</option>
                    <option value="revenue">Tài chính & Doanh thu</option>
                    <option value="auth">Bảo mật & Đăng nhập</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Trạng thái sự kiện
                  </label>
                  <select
                    value={noteStatus}
                    onChange={(e) => setNoteStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="info">Thông tin (Info)</option>
                    <option value="success">Thành công (Success)</option>
                    <option value="warning">Cảnh báo (Warning)</option>
                    <option value="error">Lỗi / Sự cố (Error)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Nội dung chi tiết
                </label>
                <textarea
                  rows={3}
                  value={noteDesc}
                  onChange={(e) => setNoteDesc(e.target.value)}
                  placeholder="Nhập ghi chú chi tiết về công tác chăm sóc, đôn chậu, hoặc chỉ đạo nội bộ..."
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl resize-none"
                />
              </div>

              <div className="pt-3 border-t border-[#2B402E]/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddLogNoteOpen(false)}
                  className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Lưu Nhật Ký
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: XÁC NHẬN ĐẶT LẠI HOẶC XÓA NHẬT KÝ
          ========================================================= */}
      {isResetLogsModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-4 sm:p-6 shadow-2xl border border-stone-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#182C1C]">Quản Lý Dữ Liệu Nhật Ký</h3>
              <p className="text-xs text-[#526856] mt-1.5 leading-relaxed">
                Bạn có thể khôi phục lại nhật ký kiểm toán mẫu ban đầu hoặc làm trống toàn bộ dữ liệu nhật ký hoạt động.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleResetToDefaultLogs}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Khôi Phục Nhật Ký Mẫu Ban Đầu
              </button>
              <button
                type="button"
                onClick={handleClearAllLogs}
                className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-xl border border-red-200 transition-colors cursor-pointer"
              >
                Làm Trống Toàn Bộ Nhật Ký
              </button>
              <button
                type="button"
                onClick={() => setIsResetLogsModalOpen(false)}
                className="w-full py-2 text-stone-500 hover:text-stone-800 text-xs font-medium transition-colors cursor-pointer"
              >
                Đóng Hộp Thoại
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: CHỈNH SỬA XẾP HẠNG & ĐIỂM SAO SẢN PHẨM
          ========================================================= */}
      {editingRankProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate">
                  Điều Chỉnh Xếp Hạng Sản Phẩm
                </h3>
              </div>
              <button
                onClick={() => setEditingRankProduct(null)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductRanking} className="p-4 sm:p-6 space-y-4 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAF7] border border-[#2B402E]/10">
                <img
                  src={editingRankProduct.image}
                  alt={editingRankProduct.name}
                  className="w-12 h-12 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-bold text-[#162719] truncate">{editingRankProduct.name}</div>
                  <div className="text-[11px] text-[#556F58] truncate">{editingRankProduct.categoryLabel}</div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1.5">
                  Điểm Đánh Giá Sao (1.0 – 5.0 ★)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    required
                    value={rankRating}
                    onChange={(e) => setRankRating(Number(e.target.value))}
                    className="w-28 px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl font-mono font-bold text-[#182C1C]"
                  />
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRankRating(star)}
                        className="p-1 rounded hover:bg-amber-50 cursor-pointer"
                        title={`Đặt ${star} sao`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= Math.round(rankRating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Số Lượt Đánh Giá Hiển Thị
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={rankReviewCount}
                  onChange={(e) => setRankReviewCount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl font-mono font-bold text-[#182C1C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Thẻ Huy Hiệu Xếp Hạng (Badge)
                </label>
                <input
                  type="text"
                  value={rankBadge}
                  onChange={(e) => setRankBadge(e.target.value)}
                  placeholder="vd: Bán Chạy Nhất, Tuyển Chọn Hàng Đầu..."
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-[#2B402E]/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingRankProduct(null)}
                  className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Lưu Xếp Hạng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: THÊM / SỬA ĐÁNH GIÁ & PHẢN HỒI ADMIN
          ========================================================= */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[92vh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FAFBF9] flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <MessageSquareQuote className="w-4 h-4 text-emerald-700 shrink-0" />
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate">
                  {editingReview ? 'Chỉnh Sửa & Phản Hồi Đánh Giá' : 'Thêm Đánh Giá Khách Hàng Mới'}
                </h3>
              </div>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReview} className="p-4 sm:p-6 space-y-3.5 text-xs overflow-y-auto">
              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Sản Phẩm Được Đánh Giá <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={revProductId}
                  onChange={(e) => setRevProductId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                >
                  {productList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.rating}★)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Tên Khách Hàng <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={revCustomerName}
                    onChange={(e) => setRevCustomerName(e.target.value)}
                    placeholder="vd: Nguyễn Hải Đăng"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Email Khách Hàng
                  </label>
                  <input
                    type="email"
                    value={revCustomerEmail}
                    onChange={(e) => setRevCustomerEmail(e.target.value)}
                    placeholder="khachhang@gmail.com"
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Mức Sao Đánh Giá
                  </label>
                  <div className="flex items-center gap-1 py-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRevRating(star)}
                        className="p-1 rounded hover:bg-amber-50 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= revRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 font-mono font-bold text-[#182C1C]">{revRating} / 5</span>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#182C1C] mb-1">
                    Trạng Thái Kiểm Duyệt
                  </label>
                  <select
                    value={revStatus}
                    onChange={(e) => setRevStatus(e.target.value as ReviewStatus)}
                    className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                  >
                    <option value="approved">Duyệt Hiển Thị Công Khai</option>
                    <option value="pending">Chờ Duyệt</option>
                    <option value="hidden">Ẩn Khỏi Cửa Hàng</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Tiêu Đề Ngắn
                </label>
                <input
                  type="text"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  placeholder="vd: Cây rất khỏe, đóng gói cẩn thận"
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#182C1C] mb-1">
                  Nội Dung Đánh Giá <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Cảm nhận thực tế của khách hàng về dáng cây, chậu gốm và giao hàng..."
                  className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-semibold text-[#193B20] mb-1">
                  <Reply className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Phản Hồi Của Admin / Nghệ Nhân 3L Garden</span>
                </label>
                <textarea
                  rows={2}
                  value={revAdminReply}
                  onChange={(e) => setRevAdminReply(e.target.value)}
                  placeholder="Nhập lời cảm ơn hoặc hướng dẫn chăm sóc gửi tới khách hàng..."
                  className="w-full px-3 py-2 bg-[#F8FAF7] border border-[#2B402E]/20 rounded-xl"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={revVerified}
                  onChange={(e) => setRevVerified(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-700"
                />
                <span className="font-semibold text-[#182C1C]">
                  Gắn nhãn "Đã mua hàng tại 3L Garden"
                </span>
              </label>

              <div className="pt-3 border-t border-[#2B402E]/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-xl border border-stone-300 transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{editingReview ? 'Lưu Đánh Giá & Phản Hồi' : 'Thêm Đánh Giá'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: XÁC NHẬN XÓA ĐÁNH GIÁ
          ========================================================= */}
      {reviewToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-4 sm:p-6 shadow-2xl border border-red-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#182C1C]">Xác Nhận Xóa Đánh Giá?</h3>
              <p className="text-xs text-[#526856] mt-1.5 leading-relaxed">
                Bạn có chắc chắn muốn xóa đánh giá <strong>{reviewToDelete.rating}★</strong> của{' '}
                <strong>"{reviewToDelete.customerName}"</strong>? Thao tác này không thể hoàn tác.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReviewToDelete(null)}
                className="py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteReview}
                className="py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
