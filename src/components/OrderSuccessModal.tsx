import React from 'react';
import { CheckCircle2, PackageCheck, Printer, ArrowRight, ShieldCheck, PhoneCall, Calendar } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND, formatDate } from '../utils/format';

export const OrderSuccessModal: React.FC = () => {
  const { currentOrder, setCurrentOrder } = useCart();

  if (!currentOrder) return null;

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
        return 'Thanh toán khi nhận cây (COD)';
      default:
        return method;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="bg-[#18311C] text-white p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3 border border-white/20">
            <CheckCircle2 className="w-8 h-8 text-[#57D16E]" />
          </div>

          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            Đặt Hàng Thành Công!
          </h2>
          <p className="text-xs sm:text-sm text-[#D7E3D8] mt-1 max-w-md mx-auto">
            Cảm ơn bạn đã tin chọn 3L Garden. Nghệ nhân vườn đang tiến hành tuyển chọn và dưỡng ẩm cho cây.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-mono">
            <span>Mã đơn hàng:</span>
            <strong className="text-[#84E297] tracking-wider text-sm">{currentOrder.id}</strong>
          </div>
        </div>

        {/* Order Details Body */}
        <div className="overflow-y-auto p-5 sm:p-7 flex-1 space-y-6 text-xs sm:text-sm text-[#283C2C]">
          {/* Timeline tracker */}
          <div className="p-4 bg-[#F7F9F6] rounded-xl border border-[#2B402E]/10">
            <h3 className="font-semibold text-xs sm:text-sm text-[#182C1C] uppercase tracking-wider mb-3">
              Tiến Trình Xử Lý Cây Cảnh
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-2 text-center">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-[#1C3320] text-white flex items-center justify-center text-xs font-bold mb-1">
                  ✓
                </div>
                <span className="font-semibold text-[11px] text-[#182C1C]">Đã tiếp nhận</span>
                <span className="text-[10px] text-[#5A705E]">Vừa xong</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-[#396940] text-white flex items-center justify-center text-xs font-bold mb-1 animate-pulse">
                  2
                </div>
                <span className="font-semibold text-[11px] text-[#182C1C]">Dưỡng Tuyển Cây</span>
                <span className="text-[10px] text-[#5A705E]">Trong 1h</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-[#E5E9E4] text-[#697E6D] flex items-center justify-center text-xs font-bold mb-1">
                  3
                </div>
                <span className="text-[11px] text-[#5A705E]">Bọc khung gỗ</span>
                <span className="text-[10px] text-[#869A89]">Cố định rễ</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-[#E5E9E4] text-[#697E6D] flex items-center justify-center text-xs font-bold mb-1">
                  4
                </div>
                <span className="text-[11px] text-[#5A705E]">Giao tận nhà</span>
                <span className="text-[10px] text-[#869A89]">2-4h nội thành</span>
              </div>
            </div>
          </div>

          {/* Delivery & Payment Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-white rounded-xl border border-[#2B402E]/10 space-y-1">
              <div className="font-semibold text-xs text-[#182C1C] flex items-center gap-1.5 mb-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-[#326139]" />
                <span>Người Nhận Cây</span>
              </div>
              <div><strong className="text-[#182C1C]">{currentOrder.customer.fullName}</strong></div>
              <div>SĐT: {currentOrder.customer.phone}</div>
              <div>Địa chỉ: {currentOrder.customer.address}, {currentOrder.customer.district}, {currentOrder.customer.city}</div>
              {currentOrder.customer.note && (
                <div className="text-[11px] text-[#58705C] italic pt-1">
                  Ghi chú: "{currentOrder.customer.note}"
                </div>
              )}
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#2B402E]/10 space-y-1">
              <div className="font-semibold text-xs text-[#182C1C] flex items-center gap-1.5 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#326139]" />
                <span>Thanh Toán & Thời Gian</span>
              </div>
              <div>Thời gian đặt: {formatDate(currentOrder.createdAt)}</div>
              <div>Phương thức: {getPaymentMethodLabel(currentOrder.paymentMethod)}</div>
              <div className="text-[11px] text-[#2C6336] font-semibold pt-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Có hiệu lực bảo hành sống khỏe 30 ngày
              </div>
            </div>
          </div>

          {/* Order Items Table */}
          <div className="border border-[#2B402E]/10 rounded-xl overflow-hidden">
            <div className="bg-[#F8F9F7] px-4 py-2 font-semibold text-xs text-[#182C1C] border-b border-[#2B402E]/10">
              Chi Tiết Đơn Hàng
            </div>
            <div className="divide-y divide-[#2B402E]/5 p-3 space-y-2">
              {currentOrder.items.map((item) => (
                <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#182C1C]">{item.product.name}</span>
                    <span className="text-[#647C68] ml-2">x{item.quantity}</span>
                    {item.selectedPotVariant && (
                      <span className="block text-[11px] text-[#5A725E]">
                        {item.selectedPotVariant.name}
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-[#182C1C] tabular-nums">
                    {formatVND(
                      (item.product.price + (item.selectedPotVariant?.extraPrice || 0)) * item.quantity
                    )}
                  </span>
                </div>
              ))}

              <div className="pt-3 border-t border-[#2B402E]/10 space-y-1 text-xs">
                <div className="flex justify-between text-[#5C7260]">
                  <span>Tạm tính</span>
                  <span className="font-mono tabular-nums">{formatVND(currentOrder.subtotal)}</span>
                </div>
                {currentOrder.discount > 0 && (
                  <div className="flex justify-between text-[#2D6636]">
                    <span>Khuyến mãi ({currentOrder.appliedCoupon})</span>
                    <span className="font-mono tabular-nums">-{formatVND(currentOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C7260]">
                  <span>Phí vận chuyển bọc khung</span>
                  <span className="font-mono tabular-nums">
                    {currentOrder.shippingFee === 0 ? 'Miễn phí' : formatVND(currentOrder.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#182C1C] pt-2 border-t border-[#2B402E]/10">
                  <span>Tổng tiền đã thanh toán</span>
                  <span className="font-mono text-base text-[#1C3A22] tabular-nums">
                    {formatVND(currentOrder.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hotline assistance */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 bg-[#EAF0EB] rounded-lg text-xs text-[#26452B]">
            <span className="flex items-center gap-1.5 font-medium">
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span>Hotline hỗ trợ chăm sóc cây: <strong>1900 8829</strong></span>
            </span>
            <span className="text-[11px] text-[#526D56]">8:00 - 21:00 hàng ngày</span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-4 sm:px-6 py-4 bg-[#FBFBFA] border-t border-[#2B402E]/10 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#304B34] bg-white border border-[#2B402E]/20 rounded-xl hover:bg-[#EEF1EB] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden xs:inline">In Biên Nhận</span>
            <span className="xs:hidden">In</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentOrder(null)}
            className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1B321F] rounded-xl hover:bg-[#28482E] transition-colors cursor-pointer"
          >
            <span>Tiếp Tục Mua Sắm</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
