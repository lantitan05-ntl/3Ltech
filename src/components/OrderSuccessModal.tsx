import React from 'react';
import {
  CheckCircle2,
  PackageCheck,
  Printer,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Calendar,
  Truck,
  Clock
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND, formatDate } from '../utils/format';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

interface OrderSuccessModalProps {
  onOpenTracking?: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ onOpenTracking }) => {
  const { currentOrder, setCurrentOrder } = useCart();

  if (!currentOrder) return null;

  const shippingInfo =
    currentOrder.shippingEstimate ||
    calculateShippingEstimate({
      city: currentOrder.customer.city,
      district: currentOrder.customer.district,
      address: currentOrder.customer.address,
      items: currentOrder.items
    });

  const handlePrint = () => {
    window.print();
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'vietqr':
        return 'Chuyển khoản VietQR 24/7 (Đã thanh toán)';
      case 'momo':
        return 'Ví điện tử MoMo (Đã thanh toán)';
      case 'card':
        return 'Thẻ Quốc tế Visa/MasterCard (Đã thanh toán)';
      case 'cod':
        return 'Thanh toán khi nhận hàng (COD)';
      default:
        return method;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="bg-gradient-to-br from-[#07162E] to-[#0B1F3A] text-white p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3 border border-white/20">
            <CheckCircle2 className="w-8 h-8 text-sky-400" />
          </div>

          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            Đặt Hàng Thành Công!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md mx-auto">
            Cảm ơn bạn đã tin chọn 3L Tech. Kỹ sư mạng đang kiểm tra Serial, seal hộp và đóng gói chống tĩnh điện ESD.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-mono">
            <span>Mã đơn hàng:</span>
            <strong className="text-sky-300 tracking-wider text-sm">{currentOrder.id}</strong>
          </div>
        </div>

        {/* Order Details Body */}
        <div className="overflow-y-auto p-5 sm:p-7 flex-1 space-y-6 text-xs sm:text-sm text-slate-700">
          {/* Timeline tracker */}
          <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-xs sm:text-sm text-[#0F172A] uppercase tracking-wider">
                Tiến Trình Kiểm Tra & Giao Thiết Bị
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                {shippingInfo.durationLabel} · {shippingInfo.zoneLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-2 text-center">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-[#0B1F3A] text-sky-300 flex items-center justify-center text-xs font-bold mb-1">
                  ✓
                </div>
                <span className="font-semibold text-[11px] text-[#0F172A]">Đã tiếp nhận</span>
                <span className="text-[10px] text-slate-500">Vừa xong</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold mb-1 ring-4 ring-blue-500/20">
                  2
                </div>
                <span className="font-semibold text-[11px] text-[#0F172A]">Kiểm Serial & ESD</span>
                <span className="text-[10px] text-slate-500">Chống tĩnh điện EPE</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold mb-1">
                  3
                </div>
                <span className="text-[11px] text-slate-600">Đang vận chuyển</span>
                <span className="text-[10px] text-slate-400">{shippingInfo.zoneLabel}</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold mb-1">
                  4
                </div>
                <span className="text-[11px] text-slate-600">Giao tận nơi</span>
                <span className="text-[10px] text-slate-400">{shippingInfo.durationLabel}</span>
              </div>
            </div>

            <div className="text-xs text-[#0F172A] bg-white px-3 py-2 rounded-lg border border-slate-200 flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{shippingInfo.estimatedDateRange}</span>
            </div>
          </div>

          {/* Delivery & Payment Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
              <div className="font-semibold text-xs text-[#0F172A] flex items-center gap-1.5 mb-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>Người Nhận Thiết Bị</span>
              </div>
              <div>
                <strong className="text-[#0F172A]">{currentOrder.customer.fullName}</strong>
              </div>
              <div>SĐT: {currentOrder.customer.phone}</div>
              <div>
                Địa chỉ: {currentOrder.customer.address}, {currentOrder.customer.district},{' '}
                {currentOrder.customer.city}
              </div>
              {currentOrder.customer.note && (
                <div className="text-[11px] text-slate-500 italic pt-1">
                  Ghi chú: "{currentOrder.customer.note}"
                </div>
              )}
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
              <div className="font-semibold text-xs text-[#0F172A] flex items-center gap-1.5 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>Thanh Toán & Bảo Hành</span>
              </div>
              <div>Thời gian đặt: {formatDate(currentOrder.createdAt)}</div>
              <div>Phương thức: {getPaymentMethodLabel(currentOrder.paymentMethod)}</div>
              <div className="text-[11px] text-emerald-700 font-semibold pt-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Bảo hành chính hãng 24–36 tháng · Đổi mới 15 ngày
              </div>
            </div>
          </div>

          {/* Order Items Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-[#F4F7FB] px-4 py-2 font-semibold text-xs text-[#0F172A] border-b border-slate-200">
              Chi Tiết Đơn Hàng
            </div>
            <div className="divide-y divide-slate-100 p-3 space-y-2">
              {currentOrder.items.map((item) => (
                <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#0F172A]">{item.product.name}</span>
                    <span className="text-slate-500 ml-2">x{item.quantity}</span>
                    {item.selectedPotVariant && (
                      <span className="block text-[11px] text-slate-500">
                        {item.selectedPotVariant.name}
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    {formatVND(
                      (item.product.price + (item.selectedPotVariant?.extraPrice || 0)) * item.quantity
                    )}
                  </span>
                </div>
              ))}

              <div className="pt-3 border-t border-slate-200 space-y-1 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Tạm tính</span>
                  <span className="font-mono tabular-nums">{formatVND(currentOrder.subtotal)}</span>
                </div>
                {currentOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Khuyến mãi ({currentOrder.appliedCoupon})</span>
                    <span className="font-mono tabular-nums">-{formatVND(currentOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Phí giao hàng chống sốc</span>
                  <span className="font-mono tabular-nums">
                    {currentOrder.shippingFee === 0 ? 'Miễn phí' : formatVND(currentOrder.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#0F172A] pt-2 border-t border-slate-200">
                  <span>Tổng cộng</span>
                  <span className="font-mono text-base text-[#0F172A] tabular-nums">
                    {formatVND(currentOrder.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hotline assistance */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 bg-blue-50/70 rounded-lg text-xs text-slate-700 border border-blue-100">
            <span className="flex items-center gap-1.5 font-medium">
              <PhoneCall className="w-3.5 h-3.5 shrink-0 text-blue-600" />
              <span>
                Hotline kỹ sư & hỗ trợ thiết bị: <strong>1900 8829</strong>
              </span>
            </span>
            <span className="text-[11px] text-slate-500">8:00 - 21:00 hàng ngày</span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-4 sm:px-6 py-4 bg-[#F4F7FB] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>In Biên Nhận</span>
          </button>

          <div className="flex items-center gap-2 ml-auto">
            {onOpenTracking && (
              <button
                type="button"
                onClick={() => {
                  setCurrentOrder(null);
                  onOpenTracking();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4 text-blue-700" />
                <span>Theo Dõi Đơn Hàng</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setCurrentOrder(null)}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <span>Tiếp Tục Mua Sắm</span>
              <ArrowRight className="w-4 h-4 text-sky-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
