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
  Sprout,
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
  { key: 'packing', stepNum: 2, title: 'Dưỡng & Bọc Rễ', subtitle: 'Kỹ sư đóng khung' },
  { key: 'shipping', stepNum: 3, title: 'Đang Giao Cây', subtitle: 'Xe chuyên dụng' },
  { key: 'delivered', stepNum: 4, title: 'Đã Giao Thành Công', subtitle: 'Bảo hành 30 ngày' }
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
      return 'Đang dưỡng & bọc khung';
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
      ? 'Đơn hàng đang ở Showroom & Vườn ươm 3L Garden (Lưu Kiếm, Thủy Nguyên, Hải Phòng) — chờ duyệt & xuất vườn.'
      : order.deliveryStatus === 'packing'
      ? 'Cây đang ở Khu đóng gói & dưỡng ẩm 3L Garden Hải Phòng — nghệ nhân đang bọc khung gỗ bảo vệ tán.'
      : order.deliveryStatus === 'shipping'
      ? `Xe giao cây đang vận chuyển trên ${est.zoneLabel} hướng về ${destSummary || 'địa chỉ nhận hàng'}.`
      : `Đã giao tận tay người nhận tại ${order.customer.address}${destSummary ? `, ${destSummary}` : ''}.`;

  const logs = [
    {
      step: 0,
      location: 'Vườn ươm 3L Garden · Lưu Kiếm, Thủy Nguyên, Hải Phòng',
      detail: 'Tiếp nhận đơn hàng & tuyển chọn cây đạt chuẩn tại vườn'
    },
    {
      step: 1,
      location: 'Xưởng đóng gói 3L Garden · Hải Phòng',
      detail: 'Cấp ẩm bầu rễ, chằng cố định chậu gốm & bọc khung gỗ an toàn'
    },
    {
      step: 2,
      location: `Đang luân chuyển · ${est.zoneLabel}`,
      detail: `${est.methodLabel} hướng về ${destSummary || 'địa chỉ khách hàng'}`
    },
    {
      step: 3,
      location: destSummary || 'Địa chỉ người nhận',
      detail: `Bàn giao cây tận nơi (${order.customer.fullName}) · Kích hoạt bảo hành 30 ngày`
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
    <div className="bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-5 sm:p-6 shadow-xs animate-in fade-in duration-300">
      {/* Order Top Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#2B402E]/10">
        <div>
          <span className="text-xs text-[#556D58] block">Mã vận đơn cây cảnh:</span>
          <div className="flex flex-wrap items-center gap-2 mt-0.5">
            <span className="text-lg sm:text-xl font-mono font-bold text-[#182C1C]">
              {order.id}
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#DCEBE0] text-[#1B4A24]">
              {getDeliveryStatusLabel(order.deliveryStatus)}
            </span>
          </div>
          <span className="text-xs text-[#5E7461] flex items-center gap-1 mt-1">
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1C3320] hover:bg-[#28482E] rounded-xl transition-colors shadow-2xs cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>
                {order.deliveryStatus === 'confirmed'
                  ? 'Duyệt & Đóng Gói'
                  : order.deliveryStatus === 'packing'
                  ? 'Xuất Giao Hàng'
                  : 'Xác Nhận Đã Giao'}
              </span>
            </button>
          )}
          <span className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#E2ECE3] text-[#224A29]">
            {order.paymentMethod === 'cod' ? 'Thanh toán COD' : 'Đã thanh toán trực tuyến'}
          </span>
          <button
            type="button"
            onClick={() => onPrintReceipt(order)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#18361E] bg-white border border-[#2B402E]/20 rounded-xl hover:bg-[#E8EFE9] transition-colors shadow-2xs cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#2C5E35]" />
            <span>Xem / In Biên Nhận</span>
          </button>
          {onCloseCard && (
            <button
              type="button"
              onClick={onCloseCard}
              className="p-2 rounded-lg text-[#5A735E] hover:text-[#182C1C] hover:bg-[#E4ECE5] transition-colors cursor-pointer"
              title="Đóng kết quả đơn hàng"
              aria-label="Đóng kết quả"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 4-Step Dynamic Visual Tracker Bar */}
      <div className="py-6 border-b border-[#2B402E]/10 space-y-5">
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
                      ? 'bg-[#1C3320] text-white'
                      : isCurrent
                      ? 'bg-[#2E5E35] text-white ring-4 ring-[#2E5E35]/20 animate-pulse'
                      : 'bg-[#E5E9E4] text-[#697E6D]'
                  }`}
                >
                  {isCompleted ? '✓' : step.stepNum}
                </div>
                <span
                  className={`font-semibold text-xs ${
                    isCurrent
                      ? 'text-[#2E5E35]'
                      : isCompleted
                      ? 'text-[#182C1C]'
                      : 'text-[#5A705E]'
                  }`}
                >
                  {step.title}
                </span>
                <span
                  className={`text-[11px] ${
                    isCurrent ? 'text-[#2E5E35] font-medium' : 'text-[#6A7F6E]'
                  }`}
                >
                  {isCurrent ? 'Đang thực hiện' : step.subtitle}
                </span>
              </div>
            );
          })}
        </div>

        {/* Live Location & Transit Route Checkpoint Log */}
        <div className="bg-white rounded-xl border border-[#2B402E]/12 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#2B402E]/10">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#182C1C]">
              <Navigation className="w-4 h-4 text-[#2C5E35] shrink-0" />
              <span>Vị Trí Đơn Hàng Hiện Tại</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#EBF3EC] text-[#1D4E26] text-xs font-mono font-bold">
              <Clock className="w-3.5 h-3.5" />
              {est.durationLabel} · {est.estimatedDateRange}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#1E4425] bg-[#F2F7F3] px-3 py-2.5 rounded-lg border border-emerald-700/15">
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
                        ? 'bg-[#2E6B36] ring-4 ring-[#2E6B36]/20'
                        : reached
                        ? 'bg-[#1C3320]'
                        : 'bg-[#D6DDD5]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-semibold ${
                        reached ? 'text-[#182C1C]' : 'text-[#7B8E7E]'
                      }`}
                    >
                      {log.location}
                      {isHere && (
                        <span className="ml-2 inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          Đang ở chặng này
                        </span>
                      )}
                    </div>
                    <div className={reached ? 'text-[#4C6450]' : 'text-[#8B9E8E]'}>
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
          <span className="font-semibold text-[#182C1C] block mb-2.5">Tác Phẩm Đã Chọn:</span>
          <div className="space-y-2.5">
            {order.items.map((item) => {
              const unitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={getSafeImageUrl(item.product.image)}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-lg object-cover border border-[#2B402E]/10 shrink-0"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="min-w-0">
                    <span className="font-semibold text-[#182C1C] truncate block">
                      {item.product.name}
                    </span>
                    <span className="text-xs text-[#5A725E] block">
                      SL: {item.quantity} · {formatVND(unitPrice)}
                    </span>
                    {item.selectedPotVariant && (
                      <span className="text-[11px] text-[#6A826E] block truncate">
                        {item.selectedPotVariant.name}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#2B402E]/10 space-y-1.5">
          <span className="font-semibold text-[#182C1C] block mb-1">Nơi Nhận Cây:</span>
          <div className="font-semibold text-[#182C1C]">{order.customer.fullName}</div>
          <div className="text-xs text-[#586E5B]">{order.customer.phone}</div>
          <div className="text-xs text-[#586E5B] flex items-start gap-1.5 pt-1">
            <MapPin className="w-4 h-4 text-[#306037] shrink-0 mt-0.5" />
            <span>
              {order.customer.address}
              {order.customer.district ? `, ${order.customer.district}` : ''}
              {order.customer.city ? `, ${order.customer.city}` : ''}
            </span>
          </div>
          <div className="pt-2.5 mt-2 border-t border-[#2B402E]/10 flex justify-between items-center font-bold text-sm text-[#182C1C]">
            <span>Tổng tiền:</span>
            <span className="font-mono text-base text-[#2B5C33]">{formatVND(order.total)}</span>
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

  // Admin lookup state
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [adminFoundOrder, setAdminFoundOrder] = useState<Order | null>(null);

  // Customer account order selection state
  const [selectedCustomerOrderId, setSelectedCustomerOrderId] = useState<string | null>(
    myOrders[0]?.id || null
  );

  // Sync selected customer order when myOrders updates
  useEffect(() => {
    if (myOrders.length === 0) {
      setSelectedCustomerOrderId(null);
      return;
    }
    if (!selectedCustomerOrderId || !myOrders.some((o) => o.id === selectedCustomerOrderId)) {
      setSelectedCustomerOrderId(myOrders[0].id);
    }
  }, [myOrders, selectedCustomerOrderId]);

  // Keep adminFoundOrder synchronized with live status updates in `orders`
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

  // ==============================================================
  // VIEW 1: ADMIN & STAFF VIEW (Tra cứu & duyệt đơn hàng hệ thống)
  // ==============================================================
  if (isStaffOrAdmin) {
    return (
      <section id="tra-cuu" className="py-12 sm:py-16 bg-white border-b border-[#2A3B2C]/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#2B402E]/10">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  isAdmin
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-sky-100 text-sky-800 border-sky-300'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                {isAdmin ? 'Chế Độ Quản Trị Viên (Admin)' : 'Chế Độ Nhân Viên (Staff)'}
              </span>
              <span className="text-xs sm:text-sm text-[#526B56]">
                Tra cứu toàn bộ vận đơn, duyệt đơn hàng & xuất bìa in biên nhận
              </span>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Thoát tra cứu đơn"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#18361E] bg-[#EEF2EC] hover:bg-[#DEE6DC] border border-[#2B402E]/15 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <X className="w-4 h-4 text-[#2C5E35]" />
                <span>Thoát Tra Cứu</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Admin Search & Recent Orders Quick Pick */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
                  Bộ Phận Điều Phối Vận Đơn
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719] mb-2">
                  Tra Cứu Lộ Trình & In Biên Nhận
                </h2>
                <p className="text-xs sm:text-sm text-[#526655] leading-relaxed">
                  Tra cứu đơn hàng theo mã đơn, số điện thoại hoặc tên khách hàng trong hệ thống 3L Garden.
                </p>
              </div>

              <form onSubmit={handleAdminSearch} className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#607764] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Nhập mã đơn (3L-...), SĐT hoặc tên khách hàng"
                    className="w-full pl-10 pr-4 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] placeholder-[#768C79] focus:outline-none focus:ring-1 focus:ring-[#2B5A33]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-[#1B321F] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  Tìm & Kiểm Tra Tiến Độ
                </button>
              </form>

              {orders.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#526855] block mb-2.5">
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
                            ? 'bg-[#EAF2EB] border-[#2C5E35] shadow-xs'
                            : 'bg-[#F8F9F7] border-[#2B402E]/10 hover:bg-[#EEF2EC]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-mono font-bold text-sm text-[#182C1C]">{o.id}</div>
                          <div className="text-xs text-[#556D58] truncate">
                            {o.customer.fullName} · {o.customer.phone}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono font-bold text-xs text-[#2B5C33]">
                            {formatVND(o.total)}
                          </div>
                          <div className="text-[11px] text-[#5A725E]">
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
                <div className="h-full min-h-[260px] bg-[#F8F9F7] rounded-2xl border border-dashed border-[#2B402E]/20 p-8 flex flex-col items-center justify-center text-center">
                  <AlertCircle className="w-10 h-10 text-[#A83226] mb-2 opacity-80" />
                  <h4 className="text-base font-semibold text-[#182C1C]">Không tìm thấy đơn hàng</h4>
                  <p className="text-xs sm:text-sm text-[#5E7261] mt-1 max-w-sm">
                    Không có đơn hàng nào khớp với từ khóa "{query}". Vui lòng kiểm tra lại mã đơn hoặc chọn từ danh sách bên trái.
                  </p>
                </div>
              ) : (
                <div className="h-full min-h-[260px] bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-8 flex flex-col items-center justify-center text-center">
                  <PackageCheck className="w-12 h-12 text-[#3D6944] mb-3 opacity-70" />
                  <h4 className="text-base font-semibold text-[#182C1C]">Chọn hoặc nhập mã đơn cần tra cứu</h4>
                  <p className="text-xs sm:text-sm text-[#5E7261] mt-1 max-w-sm">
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

  // ==============================================================
  // VIEW 2: CUSTOMER & GUEST VIEW (Chỉ theo dõi đơn của chính tài khoản)
  // ==============================================================
  const activeCustomerOrder =
    myOrders.find((o) => o.id === selectedCustomerOrderId) || myOrders[0] || null;

  return (
    <section id="theo-doi" className="py-12 sm:py-16 bg-white border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#2B402E]/10">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
              Tài Khoản Khách Hàng 3L Garden
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719]">
              Theo Dõi Đơn Hàng Của Tôi
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {currentUser && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F2F6F1] border border-[#2B402E]/15 text-xs sm:text-sm text-[#18361E]">
                <UserIcon className="w-4 h-4 text-[#2C5E35]" />
                <span className="font-semibold">{currentUser.fullName}</span>
                <span className="text-[#5A725E] hidden sm:inline">
                  · {myOrders.length} đơn hàng
                </span>
              </div>
            )}

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng theo dõi đơn hàng"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#18361E] bg-[#EEF2EC] hover:bg-[#DEE6DC] border border-[#2B402E]/15 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <X className="w-4 h-4 text-[#2C5E35]" />
                <span>Đóng</span>
              </button>
            )}
          </div>
        </div>

        {/* Case A: Not logged in */}
        {!currentUser ? (
          <div className="max-w-2xl mx-auto bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-7 sm:p-10 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#E7F0E8] text-[#24562D] flex items-center justify-center mx-auto mb-4">
              <PackageCheck className="w-7 h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#162719] mb-2">
              Đăng nhập để theo dõi đơn hàng của riêng bạn
            </h3>
            <p className="text-xs sm:text-sm text-[#526655] leading-relaxed max-w-lg mx-auto mb-6">
              Để bảo mật thông tin người nhận và lịch sử mua cây cảnh, khách hàng chỉ có thể theo dõi tiến độ đóng gói, vận chuyển và biên nhận các đơn hàng thuộc chính tài khoản đã đăng nhập.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openAuth('login')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1B321F] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng Nhập Tài Khoản</span>
              </button>
              <button
                type="button"
                onClick={() => openAuth('register')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#EEF2EC] text-[#18361E] text-sm font-semibold rounded-xl border border-[#2B402E]/20 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Đăng Ký Thành Viên</span>
              </button>
            </div>
          </div>
        ) : myOrders.length === 0 ? (
          /* Case B: Logged in customer, 0 orders yet */
          <div className="max-w-2xl mx-auto bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-7 sm:p-10 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#E7F0E8] text-[#24562D] flex items-center justify-center mx-auto mb-4">
              <Truck className="w-7 h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#162719] mb-2">
              Tài khoản của bạn chưa có đơn hàng nào
            </h3>
            <p className="text-xs sm:text-sm text-[#526655] leading-relaxed max-w-lg mx-auto mb-6">
              Khi bạn đặt mua cây cảnh tại 3L Garden bằng tài khoản <strong>{currentUser.fullName}</strong>, toàn bộ đơn hàng và trạng thái giao nhận sẽ hiển thị tự động ngay tại đây.
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1B321F] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Sprout className="w-4 h-4 text-emerald-300" />
                <span>Khám Phá Bộ Sưu Tập Cây Cảnh</span>
              </button>
            )}
          </div>
        ) : (
          /* Case C: Logged in customer with owned orders */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left column: List of current customer's own orders */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#526855]">
                  Đơn Hàng Của Tài Khoản ({myOrders.length})
                </span>
                <span className="text-xs text-[#2C5E35] font-medium">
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
                          ? 'bg-[#EAF3EC] border-[#2C5E35] shadow-xs ring-1 ring-[#2C5E35]/30'
                          : 'bg-[#F8F9F7] border-[#2B402E]/12 hover:bg-[#EFF4EE]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2B402E]/10">
                        <span className="font-mono font-bold text-sm sm:text-base text-[#182C1C]">
                          {order.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                            order.deliveryStatus === 'delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-[#DCEBE0] text-[#1E4B27]'
                          }`}
                        >
                          {order.deliveryStatus === 'delivered' && (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          {getDeliveryStatusLabel(order.deliveryStatus)}
                        </span>
                      </div>

                      <div className="mt-2 text-xs sm:text-sm text-[#384D3B] line-clamp-1 font-medium">
                        {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-xs text-[#5A725E]">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(order.createdAt)}
                        </span>
                        <span className="font-mono font-bold text-sm text-[#24562D]">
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
