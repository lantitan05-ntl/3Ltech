import React, { useState, useEffect } from 'react';
import {
  Search,
  PackageCheck,
  MapPin,
  AlertCircle,
  X,
  Printer,
  ShieldCheck,
  LogIn,
  UserPlus,
  Router,
  Calendar,
  Truck,
  CheckCircle2,
  User as UserIcon,
  Clock,
  Navigation
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Order, PageId } from '../types';
import { formatVND, formatDate } from '../utils/format';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

interface HomeOrderTrackerProps {
  onClose?: () => void;
  onNavigate?: (page: PageId, catId?: string) => void;
}

const DELIVERY_STEPS: {
  key: Order['deliveryStatus'];
  stepNum: number;
  title: string;
  subtitle: string;
}[] = [
  { key: 'confirmed', stepNum: 1, title: 'Đã Xác Nhận', subtitle: 'Tiếp nhận đơn' },
  { key: 'packing', stepNum: 2, title: 'Kiểm Serial & ESD', subtitle: 'Kỹ sư test thông số' },
  { key: 'shipping', stepNum: 3, title: 'Đang Giao Thiết Bị', subtitle: 'Vận chuyển bảo hiểm' },
  { key: 'delivered', stepNum: 4, title: 'Đã Giao Thành Công', subtitle: 'Bảo hành 24–36 tháng' }
];

const getDeliveryStatusIndex = (status: Order['deliveryStatus']) => {
  switch (status) {
    case 'confirmed':
      return 0;
    case 'packing':
      return 1;
    case 'shipping':
      return 2;
    case 'delivered':
      return 3;
    default:
      return 0;
  }
};

const getDeliveryStatusLabel = (status: Order['deliveryStatus']) => {
  switch (status) {
    case 'confirmed':
      return 'Đã xác nhận';
    case 'packing':
      return 'Đang kiểm tra & đóng gói chống sốc';
    case 'shipping':
      return 'Đang vận chuyển';
    case 'delivered':
      return 'Đã giao thành công';
    default:
      return 'Đang xử lý';
  }
};

const getTransitCheckpoints = (order: Order) => {
  const est =
    order.shippingEstimate ||
    calculateShippingEstimate({
      city: order.customer.city,
      district: order.customer.district,
      address: order.customer.address,
      items: order.items
    });

  const destSummary = [order.customer.district, order.customer.city].filter(Boolean).join(', ');
  const activeIdx = getDeliveryStatusIndex(order.deliveryStatus);

  const currentLocationText =
    order.deliveryStatus === 'confirmed'
      ? 'Đơn hàng đang ở Showroom & Kho Kỹ Thuật 3L Tech (Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng) — chờ duyệt & kiểm xuất kho.'
      : order.deliveryStatus === 'packing'
      ? 'Thiết bị đang ở Phòng Lab Kỹ Thuật 3L Tech (KCN An Dương, P. An Phong, Hải Phòng) — kỹ sư đang check Serial, test nguồn/băng thông & bọc chống tĩnh điện ESD.'
      : order.deliveryStatus === 'shipping'
      ? `Đơn hàng đang luân chuyển trên ${est.zoneLabel} hướng về ${destSummary || 'địa chỉ nhận hàng'}.`
      : `Đã giao tận tay người nhận tại ${order.customer.address}${destSummary ? `, ${destSummary}` : ''}.`;

  const logs = [
    {
      step: 0,
      location: 'Showroom 3L Tech · Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng',
      detail: 'Tiếp nhận đơn hàng & kiểm tra tồn kho thiết bị chính hãng đủ CO/CQ'
    },
    {
      step: 1,
      location: 'Phòng Lab Kỹ Thuật 3L Tech · Lô CN7, KCN An Dương, TP Hải Phòng',
      detail: 'Quét Serial kích hoạt bảo hành, bọc túi chống tĩnh điện ESD & xốp EPE 3 lớp'
    },
    {
      step: 2,
      location: `Đang luân chuyển · ${est.zoneLabel}`,
      detail: `${est.methodLabel} hướng về ${destSummary || 'địa chỉ khách hàng'}`
    },
    {
      step: 3,
      location: destSummary || 'Địa chỉ người nhận',
      detail: `Bàn giao thiết bị tận nơi (${order.customer.fullName}) · Hiệu lực bảo hành 24–36 tháng`
    }
  ];

  return { est, activeIdx, currentLocationText, logs };
};

const renderTrackerCard = (
  order: Order,
  onPrintReceipt: (order: Order) => void,
  onCloseCard?: () => void,
  onUpdateStatus?: (orderId: string, status: Order['deliveryStatus']) => void
) => {
  const { est, activeIdx: activeStepIdx, currentLocationText, logs } = getTransitCheckpoints(order);

  return (
    <div className="bg-[#F4F7FB] rounded-2xl border border-blue-100 p-5 sm:p-6 shadow-xs animate-in fade-in duration-300">
      {/* Order Top Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs text-slate-500 block">Mã vận đơn thiết bị:</span>
          <div className="flex flex-wrap items-center gap-2 mt-0.5">
            <span className="text-lg sm:text-xl font-mono font-bold text-[#0F172A]">
              {order.id}
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200">
              {getDeliveryStatusLabel(order.deliveryStatus)}
            </span>
          </div>
          <span className="text-xs text-slate-500 flex items-center gap-1 mt-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Đặt lúc: {formatDate(order.createdAt)}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onUpdateStatus && order.deliveryStatus !== 'delivered' && (
            <button
              type="button"
              onClick={() => {
                const next: Order['deliveryStatus'] =
                  order.deliveryStatus === 'confirmed'
                    ? 'packing'
                    : order.deliveryStatus === 'packing'
                    ? 'shipping'
                    : 'delivered';
                onUpdateStatus(order.id, next);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors shadow-2xs cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-sky-300" />
              <span>
                {order.deliveryStatus === 'confirmed'
                  ? 'Duyệt & Đóng Gói'
                  : order.deliveryStatus === 'packing'
                  ? 'Xuất Giao Hàng'
                  : 'Xác Nhận Đã Giao'}
              </span>
            </button>
          )}
          <span className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-blue-100/70 text-[#0B1F3A]">
            {order.paymentMethod === 'cod' ? 'Thanh toán COD' : 'Đã thanh toán trực tuyến'}
          </span>
          <button
            type="button"
            onClick={() => onPrintReceipt(order)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 rounded-xl hover:bg-blue-50 transition-colors shadow-2xs cursor-pointer"
          >
            <Printer className="w-4 h-4 text-blue-700" />
            <span>Xem / In Biên Nhận</span>
          </button>
          {onCloseCard && (
            <button
              type="button"
              onClick={onCloseCard}
              className="p-2 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-blue-100/70 transition-colors cursor-pointer"
              title="Đóng kết quả đơn hàng"
              aria-label="Đóng kết quả"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 4-Step Dynamic Visual Tracker Bar */}
      <div className="py-6 border-b border-slate-200 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {DELIVERY_STEPS.map((step, idx) => {
            const isAllDone = order.deliveryStatus === 'delivered';
            const isCompleted = isAllDone || idx < activeStepIdx;
            const isCurrent = !isAllDone && idx === activeStepIdx;

            return (
              <div key={step.key} className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm mb-1.5 shadow-xs transition-all ${
                    isCompleted
                      ? 'bg-[#0B1F3A] text-sky-300'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-500/20'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? '✓' : step.stepNum}
                </div>
                <span
                  className={`font-semibold text-xs ${
                    isCurrent
                      ? 'text-blue-700'
                      : isCompleted
                      ? 'text-[#0F172A]'
                      : 'text-slate-500'
                  }`}
                >
                  {step.title}
                </span>
                <span
                  className={`text-[11px] ${
                    isCurrent ? 'text-blue-700 font-medium' : 'text-slate-400'
                  }`}
                >
                  {isCurrent ? 'Đang thực hiện' : step.subtitle}
                </span>
              </div>
            );
          })}
        </div>

        {/* Live Location & Transit Route Checkpoint Log */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F172A]">
              <Navigation className="w-4 h-4 text-blue-700 shrink-0" />
              <span>Vị Trí Đơn Hàng Hiện Tại</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              {est.durationLabel} · {est.estimatedDateRange}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#0F172A] bg-[#F4F7FB] px-3 py-2.5 rounded-lg border border-blue-100">
            {currentLocationText}
          </p>

          <div className="space-y-2.5 pt-1">
            {logs.map((log) => {
              const reached = order.deliveryStatus === 'delivered' || log.step <= activeStepIdx;
              const isHere = order.deliveryStatus !== 'delivered' && log.step === activeStepIdx;
              return (
                <div key={log.step} className="flex items-start gap-2.5 text-xs">
                  <span
                    className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${
                      isHere
                        ? 'bg-blue-600 ring-4 ring-blue-500/20'
                        : reached
                        ? 'bg-[#0B1F3A]'
                        : 'bg-slate-200'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-semibold ${
                        reached ? 'text-[#0F172A]' : 'text-slate-400'
                      }`}
                    >
                      {log.location}
                      {isHere && (
                        <span className="ml-2 inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
                          Đang ở chặng này
                        </span>
                      )}
                    </div>
                    <div className={reached ? 'text-slate-600' : 'text-slate-400'}>
                      {log.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Items & Recipient Grid */}
      <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div>
          <span className="font-semibold text-[#0F172A] block mb-2.5">Thiết Bị Đã Chọn:</span>
          <div className="space-y-2.5">
            {order.items.map((item) => {
              const unitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={getSafeImageUrl(item.product.image)}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="min-w-0">
                    <span className="font-semibold text-[#0F172A] truncate block">
                      {item.product.name}
                    </span>
                    <span className="text-xs text-slate-500 block">
                      SL: {item.quantity} · {formatVND(unitPrice)}
                    </span>
                    {item.selectedPotVariant && (
                      <span className="text-[11px] text-slate-500 block truncate">
                        {item.selectedPotVariant.name}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5">
          <span className="font-semibold text-[#0F172A] block mb-1">Nơi Nhận Thiết Bị:</span>
          <div className="font-semibold text-[#0F172A]">{order.customer.fullName}</div>
          <div className="text-xs text-slate-600">{order.customer.phone}</div>
          <div className="text-xs text-slate-600 flex items-start gap-1.5 pt-1">
            <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <span>
              {order.customer.address}
              {order.customer.district ? `, ${order.customer.district}` : ''}
              {order.customer.city ? `, ${order.customer.city}` : ''}
            </span>
          </div>
          <div className="pt-2.5 mt-2 border-t border-slate-100 flex justify-between items-center font-bold text-sm text-[#0F172A]">
            <span>Tổng tiền:</span>
            <span className="font-mono text-base text-blue-700">{formatVND(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const HomeOrderTracker: React.FC<HomeOrderTrackerProps> = ({ onClose, onNavigate }) => {
  const { orders, myOrders, setCurrentOrder, updateOrderStatus } = useCart();
  const { currentUser, isAdmin, isStaff, openAuth } = useAuth();
  const isStaffOrAdmin = isAdmin || isStaff;

  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [adminFoundOrder, setAdminFoundOrder] = useState<Order | null>(null);

  const [selectedCustomerOrderId, setSelectedCustomerOrderId] = useState<string | null>(
    myOrders[0]?.id || null
  );

  useEffect(() => {
    if (myOrders.length === 0) {
      setSelectedCustomerOrderId(null);
      return;
    }
    if (!selectedCustomerOrderId || !myOrders.some((o) => o.id === selectedCustomerOrderId)) {
      setSelectedCustomerOrderId(myOrders[0].id);
    }
  }, [myOrders, selectedCustomerOrderId]);

  useEffect(() => {
    if (adminFoundOrder) {
      const updated = orders.find((o) => o.id === adminFoundOrder.id);
      if (updated && updated !== adminFoundOrder) {
        setAdminFoundOrder(updated);
      }
    }
  }, [orders, adminFoundOrder]);

  const handleAdminSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return;

    setSearched(true);
    const matched = orders.find(
      (o) =>
        o.id.toLowerCase().includes(cleanQuery) ||
        o.customer.phone.replace(/\s+/g, '').includes(cleanQuery.replace(/\s+/g, '')) ||
        o.customer.fullName.toLowerCase().includes(cleanQuery)
    );
    setAdminFoundOrder(matched || null);
  };

  if (isStaffOrAdmin) {
    return (
      <section id="tra-cuu" className="py-12 sm:py-16 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  isAdmin
                    ? 'bg-blue-100 text-blue-900 border-blue-300'
                    : 'bg-sky-100 text-sky-800 border-sky-300'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                {isAdmin ? 'Chế Độ Quản Trị Viên (Admin)' : 'Chế Độ Nhân Viên (Staff)'}
              </span>
              <span className="text-xs sm:text-sm text-slate-600">
                Tra cứu toàn bộ vận đơn, duyệt đơn hàng & xuất biên nhận bàn giao
              </span>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Thoát tra cứu đơn"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <X className="w-4 h-4 text-blue-700" />
                <span>Thoát Tra Cứu</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Admin Search & Recent Orders Quick Pick */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
                  Bộ Phận Điều Phối Vận Đơn
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] mb-2">
                  Tra Cứu Lộ Trình & In Biên Nhận
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tra cứu đơn hàng theo mã đơn, số điện thoại hoặc tên khách hàng trong hệ thống 3L Tech.
                </p>
              </div>

              <form onSubmit={handleAdminSearch} className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Nhập mã đơn (3L-...), SĐT hoặc tên khách hàng"
                    className="w-full pl-10 pr-4 py-3 bg-[#F4F7FB] border border-slate-200 rounded-xl text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  Tìm & Kiểm Tra Tiến Độ
                </button>
              </form>

              {orders.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2.5">
                    Đơn Hàng Gần Đây Trong Hệ Thống ({orders.length})
                  </span>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {orders.slice(0, 6).map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => {
                          setAdminFoundOrder(o);
                          setQuery(o.id);
                          setSearched(true);
                        }}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          adminFoundOrder?.id === o.id
                            ? 'bg-blue-50 border-blue-600 shadow-xs'
                            : 'bg-[#F4F7FB] border-slate-200 hover:bg-blue-50/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-mono font-bold text-sm text-[#0F172A]">{o.id}</div>
                          <div className="text-xs text-slate-500 truncate">
                            {o.customer.fullName} · {o.customer.phone}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono font-bold text-xs text-blue-700">
                            {formatVND(o.total)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {getDeliveryStatusLabel(o.deliveryStatus)}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Live Result Viewer */}
            <div className="lg:col-span-7">
              {adminFoundOrder ? (
                renderTrackerCard(
                  adminFoundOrder,
                  setCurrentOrder,
                  () => setAdminFoundOrder(null),
                  updateOrderStatus
                )
              ) : searched ? (
                <div className="h-full min-h-[260px] bg-[#F4F7FB] rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center">
                  <AlertCircle className="w-10 h-10 text-rose-600 mb-2 opacity-80" />
                  <h4 className="text-base font-semibold text-[#0F172A]">Không tìm thấy đơn hàng</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-sm">
                    Không có đơn hàng nào khớp với từ khóa "{query}". Vui lòng kiểm tra lại mã đơn hoặc chọn từ danh sách bên trái.
                  </p>
                </div>
              ) : (
                <div className="h-full min-h-[260px] bg-[#F4F7FB] rounded-2xl border border-blue-100 p-8 flex flex-col items-center justify-center text-center">
                  <PackageCheck className="w-12 h-12 text-blue-600 mb-3 opacity-80" />
                  <h4 className="text-base font-semibold text-[#0F172A]">Chọn hoặc nhập mã đơn cần tra cứu</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-sm">
                    Nhập mã đơn hàng / số điện thoại hoặc chọn nhanh một đơn gần đây để xem lộ trình và in biên nhận.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const activeCustomerOrder =
    myOrders.find((o) => o.id === selectedCustomerOrderId) || myOrders[0] || null;

  return (
    <section id="theo-doi" className="py-12 sm:py-16 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
              Tài Khoản Khách Hàng 3L Tech
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Theo Dõi Đơn Hàng Của Tôi
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {currentUser && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4F7FB] border border-blue-100 text-xs sm:text-sm text-[#0F172A]">
                <UserIcon className="w-4 h-4 text-blue-600" />
                <span className="font-semibold">{currentUser.fullName}</span>
                <span className="text-slate-500 hidden sm:inline">
                  · {myOrders.length} đơn hàng
                </span>
              </div>
            )}

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng theo dõi đơn hàng"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <X className="w-4 h-4 text-blue-700" />
                <span>Đóng</span>
              </button>
            )}
          </div>
        </div>

        {/* Case A: Not logged in */}
        {!currentUser ? (
          <div className="max-w-2xl mx-auto bg-[#F4F7FB] rounded-2xl border border-blue-100 p-7 sm:p-10 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-blue-100/80 border border-blue-200 text-blue-700 flex items-center justify-center mx-auto mb-4">
              <PackageCheck className="w-7 h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A] mb-2">
              Đăng nhập để theo dõi đơn hàng của riêng bạn
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto mb-6">
              Để bảo mật thông tin người nhận, số Serial thiết bị và lịch sử mua hàng, khách hàng chỉ có thể theo dõi tiến độ kiểm định, vận chuyển và biên nhận các đơn hàng thuộc tài khoản đã đăng nhập.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openAuth('login')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-sky-200" />
                <span>Đăng Nhập Tài Khoản</span>
              </button>
              <button
                type="button"
                onClick={() => openAuth('register')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-blue-50 text-[#0F172A] text-sm font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-blue-700" />
                <span>Đăng Ký Thành Viên</span>
              </button>
            </div>
          </div>
        ) : myOrders.length === 0 ? (
          /* Case B: Logged in customer, 0 orders yet */
          <div className="max-w-2xl mx-auto bg-[#F4F7FB] rounded-2xl border border-blue-100 p-7 sm:p-10 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-blue-100/80 border border-blue-200 text-blue-700 flex items-center justify-center mx-auto mb-4">
              <Truck className="w-7 h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A] mb-2">
              Tài khoản của bạn chưa có đơn hàng nào
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto mb-6">
              Khi bạn đặt mua camera, thiết bị mạng, truyền thông & điện tử tại 3L Tech bằng tài khoản <strong>{currentUser.fullName}</strong>, toàn bộ đơn hàng và hành trình vận chuyển sẽ hiển thị tự động ngay tại đây.
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Router className="w-4 h-4 text-sky-200" />
                <span>Khám Phá Cửa Hàng Thiết Bị</span>
              </button>
            )}
          </div>
        ) : (
          /* Case C: Logged in customer with owned orders */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left column: List of current customer's own orders */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Đơn Hàng Của Tài Khoản ({myOrders.length})
                </span>
                <span className="text-xs text-blue-700 font-medium">
                  Chọn đơn để xem tiến độ
                </span>
              </div>

              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {myOrders.map((order) => {
                  const isSelected = activeCustomerOrder?.id === order.id;
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => setSelectedCustomerOrderId(order.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/80 border-blue-600 shadow-xs ring-1 ring-blue-600/30'
                          : 'bg-[#F4F7FB] border-slate-200 hover:bg-blue-50/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                        <span className="font-mono font-bold text-sm sm:text-base text-[#0F172A]">
                          {order.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                            order.deliveryStatus === 'delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {order.deliveryStatus === 'delivered' && (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          {getDeliveryStatusLabel(order.deliveryStatus)}
                        </span>
                      </div>

                      <div className="mt-2 text-xs sm:text-sm text-slate-700 line-clamp-1 font-medium">
                        {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(order.createdAt)}
                        </span>
                        <span className="font-mono font-bold text-sm text-[#0F172A]">
                          {formatVND(order.total)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right column: Selected Order Live Progress */}
            <div className="lg:col-span-7">
              {activeCustomerOrder && renderTrackerCard(activeCustomerOrder, setCurrentOrder)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
