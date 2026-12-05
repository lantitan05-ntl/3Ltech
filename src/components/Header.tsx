import React, { useState, useMemo, useEffect } from 'react';
import {
  ShoppingBag,
  Search,
  Menu,
  ShieldCheck,
  Bell,
  PackageCheck,
  Tag,
  Gift,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Clock,
  LogIn,
  UserPlus,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Order, PageId } from '../types';
import { AVAILABLE_COUPONS } from '../data/plants';
import { formatVND, formatDate } from '../utils/format';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, catId?: string) => void;
  onOpenSearch: () => void;
}

type CustomerNotifFilter = 'all' | 'order' | 'promo' | 'holiday';

const DELIVERY_STATUS_TEXT: Record<Order['deliveryStatus'], string> = {
  confirmed: 'Chờ duyệt & kiểm định thiết bị',
  packing: 'Đã duyệt · Đang đóng chống sốc ESD',
  shipping: 'Đang giao đến bạn',
  delivered: 'Giao thành công'
};

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const { totalItems, isCartShaking, orders, myOrders, updateOrderStatus, applyCoupon } = useCart();
  const { currentUser, isAdmin, isStaff, openMenu, openAuth } = useAuth();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [customerFilter, setCustomerFilter] = useState<CustomerNotifFilter>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [appliedNotifMsg, setAppliedNotifMsg] = useState<string | null>(null);
  const [readNotifIds, setReadNotifIds] = useState<string[]>([]);

  const isStaffOrAdmin = isAdmin || isStaff;

  useEffect(() => {
    if (!currentUser?.id) {
      setReadNotifIds([]);
      return;
    }
    try {
      const saved = localStorage.getItem(`3l_tech_read_notifs_${currentUser.id}`);
      setReadNotifIds(saved ? JSON.parse(saved) : []);
    } catch {
      setReadNotifIds([]);
    }
  }, [currentUser?.id]);

  const saveReadIds = (ids: string[]) => {
    setReadNotifIds(ids);
    if (!currentUser?.id) return;
    try {
      localStorage.setItem(`3l_tech_read_notifs_${currentUser.id}`, JSON.stringify(ids));
    } catch {}
  };

  // Staff & Admin pending approval queue
  const sortedApprovalOrders = useMemo(() => {
    const priority: Record<Order['deliveryStatus'], number> = {
      confirmed: 0,
      packing: 1,
      shipping: 2,
      delivered: 3
    };
    return [...orders].sort((a, b) => {
      const pDiff = priority[a.deliveryStatus] - priority[b.deliveryStatus];
      if (pDiff !== 0) return pDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [orders]);

  const pendingApprovalCount = useMemo(
    () => orders.filter((o) => o.deliveryStatus === 'confirmed').length,
    [orders]
  );

  // Customer notifications (Orders + Promo Codes + Holiday Vouchers)
  const customerNotifications = useMemo(() => {
    const orderItems = myOrders.map((order) => ({
      id: `order-${order.id}-${order.deliveryStatus}`,
      type: 'order' as const,
      title: `Đơn hàng #${order.id}`,
      subtitle: `${DELIVERY_STATUS_TEXT[order.deliveryStatus]} · ${formatVND(order.total)}`,
      meta: formatDate(order.createdAt),
      order
    }));

    const promoCodes = AVAILABLE_COUPONS.filter((c) => !c.code.includes('LE')).map((c) => ({
      id: `promo-${c.code}`,
      type: 'promo' as const,
      title: `Mã khuyến mại: ${c.code}`,
      subtitle: c.description,
      meta: c.minOrder ? `Đơn từ ${formatVND(c.minOrder)}` : 'Áp dụng mọi đơn hàng',
      code: c.code
    }));

    const holidayVouchers = AVAILABLE_COUPONS.filter((c) => c.code.includes('LE')).map((c) => ({
      id: `holiday-${c.code}`,
      type: 'holiday' as const,
      title: `Phiếu giảm giá ngày lễ: ${c.code}`,
      subtitle: c.description,
      meta: `Hiệu lực dịp Lễ · Đơn từ ${formatVND(c.minOrder || 0)}`,
      code: c.code
    }));

    return [...orderItems, ...holidayVouchers, ...promoCodes];
  }, [myOrders]);

  const filteredCustomerNotifications = useMemo(() => {
    if (customerFilter === 'all') return customerNotifications;
    return customerNotifications.filter((n) => n.type === customerFilter);
  }, [customerNotifications, customerFilter]);

  const customerUnreadCount = useMemo(() => {
    if (!currentUser || isStaffOrAdmin) return 0;
    return customerNotifications.filter((n) => !readNotifIds.includes(n.id)).length;
  }, [currentUser, isStaffOrAdmin, customerNotifications, readNotifIds]);

  const badgeCount = !currentUser
    ? 0
    : isStaffOrAdmin
    ? pendingApprovalCount
    : customerUnreadCount;

  const markAllCustomerRead = () => {
    saveReadIds(customerNotifications.map((n) => n.id));
  };

  const markOneRead = (id: string) => {
    if (!readNotifIds.includes(id)) {
      saveReadIds([...readNotifIds, id]);
    }
  };

  const handleCopyCoupon = (code: string, notifId: string) => {
    navigator.clipboard.writeText(code);
    markOneRead(notifId);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleApplyCouponFromNotif = (code: string, notifId: string) => {
    markOneRead(notifId);
    const res = applyCoupon(code);
    setAppliedNotifMsg(res.message);
    setTimeout(() => setAppliedNotifMsg(null), 2600);
  };

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Trang Chủ' },
    { id: 'products', label: 'Sản Phẩm' },
    { id: 'about', label: 'Giới Thiệu' },
    { id: 'guide', label: 'Cẩm Nang Kỹ Thuật' },
    { id: 'tracking', label: isStaffOrAdmin ? 'Tra Cứu Đơn' : 'Theo Dõi Đơn' },
    { id: 'vouchers', label: 'Ưu Đãi' },
    { id: 'contact', label: 'Liên Hệ' }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-900/10 transition-colors w-full max-w-full overflow-x-clip shadow-2xs">
        {/* Slim Promotional Trust Bar */}
        <div className="bg-[#0B1F3A] text-blue-100 text-xs sm:text-sm py-2 px-3 sm:px-4 text-center font-medium tracking-wide">
          <div className="flex items-center justify-center flex-wrap gap-x-2.5 gap-y-0.5 max-w-7xl mx-auto">
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Bảo hành chính hãng 24–36 tháng</span>
            </button>
            <span className="text-blue-400/50">·</span>
            <button
              onClick={() => onNavigate('vouchers')}
              className="hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Freeship bảo hiểm đơn từ 2.000.000₫</span>
            </button>
            <span className="hidden md:inline text-blue-400/50">·</span>
            <button
              onClick={() => onNavigate('contact')}
              className="hidden md:inline hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Showroom: Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng</span>
            </button>
          </div>
        </div>

        {/* Main Top Bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-2 sm:gap-2.5 min-w-0 transition-opacity hover:opacity-95 text-left cursor-pointer shrink-0"
            aria-label="3L Tech Trang chủ"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-700 flex items-center justify-center text-white shadow-sm border border-blue-500/40 group-hover:bg-blue-600 transition-all duration-300 shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-5 sm:h-5 text-sky-200 transition-transform duration-300 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="14" width="20" height="6" rx="2" />
                <path d="M6 14v-2m12 2v-2M5 8a10 10 0 0 1 14 0M8.5 11a5 5 0 0 1 7 0" />
                <circle cx="12" cy="17" r="1" />
              </svg>
            </div>
            <span className="text-lg sm:text-2xl font-serif font-bold tracking-tight text-[#0B1F3A] group-hover:text-blue-800 transition-colors flex items-baseline">
              <span className="font-extrabold tracking-tight">3L</span>
              <span className="font-serif italic font-normal text-blue-600 ml-1 sm:ml-1.5">Tech</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 ml-0.5 sm:ml-1 mb-0.5 sm:mb-1" />
            </span>
          </button>

          {/* Zone 2: Multi-Page Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[15px] font-medium text-slate-600">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-blue-700 font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2.5px] after:bg-blue-600 after:rounded-full'
                      : 'text-slate-600 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Quản trị Admin, Tìm kiếm, Giỏ hàng icon, Thông báo, Menu) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isAdmin && (
              <button
                onClick={() => onNavigate('admin')}
                aria-label="Mở bảng quản lý Admin"
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs shrink-0 ${
                  currentPage === 'admin'
                    ? 'bg-[#0B1F3A] text-white border border-blue-900'
                    : 'bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-400/50'
                }`}
                title="Mở Bảng Quản Trị Website 3L Tech"
              >
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="hidden sm:inline">Quản Trị</span>
              </button>
            )}

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              aria-label="Tìm kiếm thiết bị mạng TP-Link và Camera Tapo"
              className="p-2 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors cursor-pointer shrink-0"
              title="Tìm kiếm Router, Mesh Deco, 4G, Kích sóng, Switch, Camera Tapo"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Compact Icon-Only Cart Page Trigger */}
            <button
              onClick={() => onNavigate('cart')}
              aria-label={`Mở trang giỏ hàng (${totalItems} sản phẩm)`}
              title={
                currentUser
                  ? `Giỏ hàng (${totalItems} sản phẩm)`
                  : 'Đăng nhập để sử dụng giỏ hàng'
              }
              className={`relative p-2.5 rounded-xl shadow-sm transition-all active:scale-95 cursor-pointer shrink-0 ${
                currentPage === 'cart'
                  ? 'bg-[#0B1F3A] text-white ring-2 ring-blue-400'
                  : 'bg-blue-700 hover:bg-blue-800 text-white'
              } ${isCartShaking ? 'ring-2 ring-blue-500/60 ring-offset-2' : ''}`}
            >
              <ShoppingBag
                className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${
                  isCartShaking ? 'animate-cart-shake text-sky-200' : ''
                }`}
              />
              <span
                key={totalItems}
                className={`absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-mono font-bold flex items-center justify-center border border-white shadow-xs transition-all ${
                  isCartShaking
                    ? 'animate-badge-pop bg-sky-500 text-white scale-115'
                    : totalItems > 0
                    ? 'bg-sky-500 text-white'
                    : 'bg-slate-500 text-white'
                }`}
              >
                {totalItems}
              </span>
            </button>

            {/* Role-Based Notification Bell Button right next to Cart */}
            <button
              type="button"
              onClick={() => setIsNotifOpen((prev) => !prev)}
              aria-label="Mở thông báo"
              title={
                isStaffOrAdmin
                  ? 'Thông báo duyệt đơn hàng'
                  : 'Thông báo đơn hàng, mã khuyến mại & phiếu giảm giá ngày lễ'
              }
              className={`relative p-2.5 rounded-xl border transition-all active:scale-95 cursor-pointer shrink-0 ${
                isNotifOpen
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : 'bg-blue-50/70 hover:bg-blue-100 text-[#0B1F3A] border-blue-200/80'
              }`}
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {badgeCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold flex items-center justify-center border border-white shadow-xs">
                  {badgeCount > 9 ? '9+' : badgeCount}
                </span>
              )}
            </button>

            {/* User Account / 3-Line Hamburger Menu Button */}
            <button
              onClick={openMenu}
              aria-label="Mở menu tài khoản & điều hướng"
              className={`flex items-center gap-1.5 sm:gap-2 p-2 sm:px-3.5 sm:py-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
                isAdmin
                  ? 'bg-blue-50 border-blue-400/50 text-[#0B1F3A]'
                  : 'bg-blue-50/70 hover:bg-blue-100 text-[#0B1F3A] border-blue-200/80'
              }`}
              title="Menu tài khoản & các trang"
            >
              {currentUser ? (
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center uppercase shrink-0 ${
                    isAdmin ? 'bg-blue-700' : isStaff ? 'bg-sky-600' : 'bg-[#0B1F3A]'
                  }`}
                >
                  {isAdmin ? 'A' : currentUser.fullName.charAt(0)}
                </div>
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B1F3A]" />
              )}
              <span className="hidden md:inline text-xs sm:text-sm font-semibold">
                {currentUser ? (isAdmin ? 'Admin' : currentUser.fullName.split(' ').slice(-1)[0]) : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Notification Popover (rendered outside overflow-clipped header) */}
      {isNotifOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]"
            onClick={() => setIsNotifOpen(false)}
          />
          <div
            className="fixed top-[102px] sm:top-[110px] right-3 sm:right-6 z-50 w-[min(94vw,400px)] max-h-[calc(100vh-120px)] flex flex-col bg-white rounded-2xl shadow-2xl border border-blue-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popover Header */}
            <div className="px-5 py-3.5 bg-blue-50/70 border-b border-blue-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Bell className="w-5 h-5 text-blue-600 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-base font-serif font-bold text-[#0F172A] truncate">
                    {!currentUser
                      ? 'Trung Tâm Thông Báo'
                      : isStaffOrAdmin
                      ? 'Thông Báo Duyệt Đơn Hàng'
                      : 'Thông Báo & Ưu Đãi'}
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {currentUser && !isStaffOrAdmin && customerUnreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllCustomerRead}
                    className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer px-1.5 py-0.5"
                  >
                    Đọc tất cả
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsNotifOpen(false)}
                  aria-label="Đóng thông báo"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-blue-100/70 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Case 1: Unauthenticated Guest */}
            {!currentUser && (
              <div className="p-5 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A]">Đăng nhập để nhận thông báo</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Khách hàng nhận thông báo đơn hàng, mã khuyến mại & phiếu giảm giá ngày lễ. Nhân viên và Admin nhận thông báo duyệt đơn hàng mới.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      openAuth('login');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Đăng nhập</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      openAuth('register');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-50 hover:bg-blue-100 text-[#0B1F3A] text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-blue-600" />
                    <span>Đăng ký</span>
                  </button>
                </div>
              </div>
            )}

            {/* Case 2: Admin or Staff — Order Approval Notifications (Tall vertical layout preserved) */}
            {currentUser && isStaffOrAdmin && (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="px-4 py-2.5 bg-[#0B1F3A] text-white border-b border-blue-900 flex items-center justify-between text-xs shrink-0">
                  <span className="font-semibold text-blue-100">
                    Quyền: {isAdmin ? 'Quản Trị Viên (Admin)' : 'Nhân Viên (Staff)'}
                  </span>
                  <span className="font-mono font-bold text-blue-950 bg-sky-300 px-2.5 py-0.5 rounded-md">
                    {pendingApprovalCount} đơn chờ duyệt
                  </span>
                </div>

                <div className="min-h-[360px] sm:min-h-[440px] max-h-[calc(100vh-260px)] overflow-y-auto divide-y divide-slate-200 flex-1">
                  {sortedApprovalOrders.length === 0 ? (
                    <div className="h-full min-h-[320px] p-8 flex flex-col items-center justify-center text-center text-sm text-slate-500">
                      <PackageCheck className="w-10 h-10 mb-2.5 text-slate-400" />
                      <span>Chưa có đơn hàng nào cần duyệt trên hệ thống.</span>
                    </div>
                  ) : (
                    sortedApprovalOrders.map((order) => {
                      const isPending = order.deliveryStatus === 'confirmed';
                      const isPacking = order.deliveryStatus === 'packing';
                      return (
                        <div
                          key={order.id}
                          className={`p-4 sm:px-5 transition-colors ${
                            isPending ? 'bg-blue-50/60' : 'bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono font-bold text-sm text-[#0F172A]">
                                  #{order.id}
                                </span>
                                <span
                                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                    isPending
                                      ? 'bg-blue-100 text-blue-800'
                                      : isPacking
                                      ? 'bg-sky-100 text-sky-800'
                                      : order.deliveryStatus === 'shipping'
                                      ? 'bg-indigo-100 text-indigo-800'
                                      : 'bg-emerald-100 text-emerald-800'
                                  }`}
                                >
                                  {isPending
                                    ? 'Chờ duyệt'
                                    : isPacking
                                    ? 'Đang đóng chống sốc'
                                    : order.deliveryStatus === 'shipping'
                                    ? 'Đang giao'
                                    : 'Hoàn tất'}
                                </span>
                              </div>
                              <div className="text-xs sm:text-sm text-slate-800 font-semibold truncate">
                                {order.customer.fullName} · {order.customer.phone}
                              </div>
                              <div className="text-xs text-slate-600 truncate">
                                {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
                              </div>
                              <div className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap pt-0.5">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 shrink-0" />
                                  <span>{formatDate(order.createdAt)}</span>
                                </span>
                                <span>·</span>
                                <span className="font-mono font-bold text-sm text-blue-700">
                                  {formatVND(order.total)}
                                </span>
                              </div>
                            </div>

                            {isPending ? (
                              <button
                                type="button"
                                onClick={() => updateOrderStatus(order.id, 'packing')}
                                className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shrink-0 cursor-pointer shadow-xs transition-all active:scale-95"
                              >
                                Duyệt đơn
                              </button>
                            ) : isPacking ? (
                              <button
                                type="button"
                                onClick={() => updateOrderStatus(order.id, 'shipping')}
                                className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl shrink-0 cursor-pointer shadow-xs transition-all active:scale-95"
                              >
                                Xuất giao
                              </button>
                            ) : (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-4 bg-blue-50/50 border-t border-slate-200 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      onNavigate(isAdmin ? 'admin' : 'tracking');
                    }}
                    className="w-full py-2.5 px-4 bg-blue-100/80 hover:bg-blue-200/80 text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{isAdmin ? 'Mở Bảng Quản Lý Đơn Hàng' : 'Xem & Tra Cứu Tất Cả Đơn Hàng'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Case 3: Customer — Orders + Promo Codes + Holiday Vouchers */}
            {currentUser && !isStaffOrAdmin && (
              <div>
                <div className="px-3 py-2 bg-blue-50/60 border-b border-slate-200 flex items-center gap-1 overflow-x-auto">
                  {[
                    { id: 'all' as const, label: 'Tất cả' },
                    { id: 'order' as const, label: `Đơn hàng (${myOrders.length})` },
                    { id: 'promo' as const, label: 'Khuyến mại' },
                    { id: 'holiday' as const, label: 'Ngày lễ' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCustomerFilter(tab.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                        customerFilter === tab.id
                          ? 'bg-blue-700 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-blue-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {appliedNotifMsg && (
                  <div className="px-4 py-2 bg-emerald-50 border-b border-emerald-200 text-[11px] text-emerald-800 font-semibold">
                    {appliedNotifMsg}
                  </div>
                )}

                <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-200">
                  {customerFilter === 'order' && myOrders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      <PackageCheck className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                      Bạn chưa có đơn hàng nào. Khi đặt mua Router TP-Link, Deco Mesh, 4G, Kích sóng, Switch hoặc Camera Tapo, tiến độ vận chuyển sẽ hiển thị tại đây.
                    </div>
                  ) : (
                    filteredCustomerNotifications.map((item) => {
                      const isUnread = !readNotifIds.includes(item.id);
                      const isOrder = item.type === 'order';
                      const isHoliday = item.type === 'holiday';

                      return (
                        <div
                          key={item.id}
                          onClick={() => markOneRead(item.id)}
                          className={`p-3.5 transition-colors ${
                            isUnread ? 'bg-blue-50/40' : 'bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                isOrder
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isHoliday
                                  ? 'bg-rose-100 text-rose-700'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {isOrder ? (
                                <PackageCheck className="w-4 h-4" />
                              ) : isHoliday ? (
                                <Gift className="w-4 h-4" />
                              ) : (
                                <Tag className="w-4 h-4" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="text-xs font-bold text-[#0F172A] truncate">
                                  {item.title}
                                </span>
                                {isUnread && (
                                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                                {item.subtitle}
                              </p>
                              <div className="mt-1.5 flex items-center justify-between gap-2 flex-wrap">
                                <span className="text-[10px] text-slate-500">{item.meta}</span>

                                {isOrder ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      markOneRead(item.id);
                                      setIsNotifOpen(false);
                                      onNavigate('tracking');
                                    }}
                                    className="text-[11px] font-semibold text-blue-700 hover:underline flex items-center gap-0.5 cursor-pointer"
                                  >
                                    <span>Theo dõi</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </button>
                                ) : (
                                  'code' in item && (
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => handleCopyCoupon(item.code, item.id)}
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono font-bold text-[#0F172A] hover:bg-blue-50 cursor-pointer"
                                      >
                                        {copiedCode === item.code ? (
                                          <>
                                            <Check className="w-3 h-3 text-emerald-600" />
                                            <span>Đã chép</span>
                                          </>
                                        ) : (
                                          <>
                                            <Copy className="w-3 h-3" />
                                            <span>{item.code}</span>
                                          </>
                                        )}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleApplyCouponFromNotif(item.code, item.id)}
                                        className="px-2 py-0.5 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-[10px] font-semibold cursor-pointer"
                                      >
                                        Áp dụng
                                      </button>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-3 bg-blue-50/50 border-t border-slate-200 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      onNavigate('tracking');
                    }}
                    className="py-2 px-3 bg-blue-100/80 hover:bg-blue-200/80 text-[#0B1F3A] text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                  >
                    Đơn hàng của tôi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      onNavigate('vouchers');
                    }}
                    className="py-2 px-3 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                  >
                    Kho Voucher Lễ
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};
