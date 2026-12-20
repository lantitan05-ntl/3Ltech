import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  PackageCheck,
  Printer,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Calendar,
  Truck,
  Clock,
  FileText,
  Download,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND, formatDate, numberToVietnameseWords } from '../utils/format';
import { calculateShippingEstimate } from '../utils/shippingEstimate';
import {
  SELLER_INVOICE_INFO,
  resolveInvoiceNumber,
  getInvoicePaymentStatusLabel,
  computeVatBreakdown,
  downloadOrderInvoiceHtml
} from '../utils/invoiceGenerator';

interface OrderSuccessModalProps {
  onOpenTracking?: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ onOpenTracking }) => {
  const { currentOrder, setCurrentOrder } = useCart();
  const [activeTab, setActiveTab] = useState<'invoice' | 'progress'>('invoice');

  useEffect(() => {
    if (currentOrder) {
      setActiveTab('invoice');
    }
  }, [currentOrder?.id]);

  if (!currentOrder) return null;

  const shippingInfo =
    currentOrder.shippingEstimate ||
    calculateShippingEstimate({
      city: currentOrder.customer.city,
      district: currentOrder.customer.district,
      address: currentOrder.customer.address,
      items: currentOrder.items
    });

  const invoiceNumber = resolveInvoiceNumber(currentOrder);
  const { methodLabel, statusLabel } = getInvoicePaymentStatusLabel(currentOrder);
  const { preTax, vatAmount } = computeVatBreakdown(currentOrder.total);
  const totalInWords = numberToVietnameseWords(currentOrder.total);
  const buyerAddress = [
    currentOrder.customer.address,
    currentOrder.customer.district,
    currentOrder.customer.city
  ]
    .filter(Boolean)
    .join(', ');

  const handlePrint = () => {
    if (activeTab !== 'invoice') {
      setActiveTab('invoice');
      setTimeout(() => {
        window.print();
      }, 100);
      return;
    }
    window.print();
  };

  const handleDownloadInvoice = () => {
    downloadOrderInvoiceHtml(currentOrder);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Success Header */}
        <div className="bg-[#0B1F3A] text-white px-5 py-4 sm:px-7 sm:py-5 relative">
          <button
            type="button"
            onClick={() => setCurrentOrder(null)}
            aria-label="Đóng cửa sổ"
            className="absolute top-3.5 right-3.5 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start sm:items-center gap-3.5 pr-8">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
              <CheckCircle2 className="w-5 h-5 text-sky-300" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl font-serif font-bold leading-snug">
                Đặt hàng thành công
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/80 mt-0.5">
                Đơn <strong className="font-mono text-white">{currentOrder.id}</strong> · Số hóa đơn{' '}
                <strong className="font-mono text-sky-300">{invoiceNumber}</strong>
              </p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="mt-4 pt-3 border-t border-white/10 flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('invoice')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'invoice'
                  ? 'bg-white text-[#0B1F3A] font-semibold'
                  : 'text-blue-100/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Hóa đơn bán hàng</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'progress'
                  ? 'bg-white text-[#0B1F3A] font-semibold'
                  : 'text-blue-100/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Tiến độ ({shippingInfo.durationLabel})</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-4 text-xs sm:text-sm text-slate-700 bg-[#F1F5F9]">
          {activeTab === 'invoice' ? (
            <div
              id="invoice-print-sheet"
              className="bg-white border border-slate-200 border-t-4 border-t-[#0B1F3A] rounded-xl p-5 sm:p-8 shadow-xs space-y-6 text-[#0F172A]"
            >
              {/* Seller & Invoice Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div className="space-y-1 text-xs">
                  <div className="text-xl font-serif font-bold text-[#0B1F3A] tracking-tight">
                    3L <span className="italic font-normal text-blue-700">Tech</span>
                  </div>
                  <div className="font-semibold text-[#0F172A]">
                    {SELLER_INVOICE_INFO.companyName}
                  </div>
                  <div className="text-slate-500">
                    MST: <strong className="font-mono text-slate-700">{SELLER_INVOICE_INFO.taxCode}</strong>
                  </div>
                  <div className="text-slate-500">{SELLER_INVOICE_INFO.address}</div>
                  <div className="text-slate-500">
                    Hotline: {SELLER_INVOICE_INFO.hotline} · {SELLER_INVOICE_INFO.email}
                  </div>
                </div>

                <div className="sm:text-right shrink-0 space-y-1">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#0B1F3A] uppercase tracking-wide">
                    Hóa Đơn Bán Hàng
                  </h3>
                  <div className="text-[11px] text-slate-500">
                    Hóa đơn điện tử · Kiêm phiếu bảo hành
                  </div>
                  <div className="pt-2 text-xs text-slate-600 space-y-0.5 tabular-nums">
                    <div>
                      Số HĐ: <strong className="font-mono text-[#0B1F3A]">{invoiceNumber}</strong>
                      <span className="mx-1.5 text-slate-300">·</span>
                      Ký hiệu: <strong className="font-mono">{SELLER_INVOICE_INFO.serialPrefix}</strong>
                    </div>
                    <div>
                      Mã đơn: <strong className="font-mono text-[#0F172A]">{currentOrder.id}</strong>
                    </div>
                    <div className="text-slate-500">Ngày lập: {formatDate(currentOrder.createdAt)}</div>
                  </div>
                </div>
              </div>

              {/* Buyer & Payment Information (clean hairline columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-5 border-b border-slate-200 text-xs">
                <div className="space-y-1">
                  <div className="font-semibold text-blue-700 uppercase text-[11px] tracking-wider mb-1.5">
                    Thông tin người mua
                  </div>
                  <div>
                    <span className="text-slate-500">Khách hàng: </span>
                    <strong className="text-[#0F172A]">{currentOrder.customer.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Điện thoại: </span>
                    <span className="font-mono text-[#0F172A]">{currentOrder.customer.phone}</span>
                  </div>
                  {currentOrder.customer.email && (
                    <div>
                      <span className="text-slate-500">Email: </span>
                      <span>{currentOrder.customer.email}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">Địa chỉ: </span>
                    <span>{buyerAddress}</span>
                  </div>

                  {currentOrder.customer.wantVatInvoice &&
                    (currentOrder.customer.companyName || currentOrder.customer.taxCode) && (
                      <div className="mt-2 pt-2 border-t border-dashed border-slate-200 space-y-0.5 text-[#0F172A]">
                        {currentOrder.customer.companyName && (
                          <div>
                            <span className="text-slate-500">Đơn vị VAT: </span>
                            <strong>{currentOrder.customer.companyName}</strong>
                          </div>
                        )}
                        {currentOrder.customer.taxCode && (
                          <div>
                            <span className="text-slate-500">MST: </span>
                            <strong className="font-mono">{currentOrder.customer.taxCode}</strong>
                          </div>
                        )}
                        {currentOrder.customer.companyAddress && (
                          <div>
                            <span className="text-slate-500">ĐC hóa đơn: </span>
                            <span>{currentOrder.customer.companyAddress}</span>
                          </div>
                        )}
                      </div>
                    )}
                </div>

                <div className="space-y-1">
                  <div className="font-semibold text-blue-700 uppercase text-[11px] tracking-wider mb-1.5">
                    Thông tin thanh toán
                  </div>
                  <div>
                    <span className="text-slate-500">Phương thức: </span>
                    <strong className="text-[#0F172A]">{methodLabel}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Trạng thái: </span>
                    <strong
                      className={
                        currentOrder.paymentStatus === 'paid' ? 'text-emerald-700' : 'text-blue-700'
                      }
                    >
                      {statusLabel}
                    </strong>
                  </div>
                  {currentOrder.gatewayTransactionId && (
                    <div>
                      <span className="text-slate-500">Mã tham chiếu: </span>
                      <strong className="font-mono text-[#0F172A]">
                        {currentOrder.gatewayTransactionId}
                      </strong>
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">Đơn vị tiền: </span>
                    <span>VNĐ (Đã bao gồm VAT 10%)</span>
                  </div>
                  {currentOrder.customer.note && (
                    <div className="text-slate-500 italic pt-1">
                      Ghi chú: &ldquo;{currentOrder.customer.note}&rdquo;
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Itemized Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] text-[#0B1F3A] text-[11px] uppercase tracking-wider border-y border-slate-300">
                      <th className="py-2.5 px-2.5 text-center w-10">STT</th>
                      <th className="py-2.5 px-2.5">Tên hàng hóa, dịch vụ</th>
                      <th className="py-2.5 px-2 text-center w-16">ĐVT</th>
                      <th className="py-2.5 px-2 text-center w-12">SL</th>
                      <th className="py-2.5 px-2.5 text-right w-28">Đơn giá</th>
                      <th className="py-2.5 px-2.5 text-right w-28">Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentOrder.items.map((item, idx) => {
                      const unitPrice =
                        item.product.price + (item.selectedPotVariant?.extraPrice || 0);
                      const lineTotal = unitPrice * item.quantity;
                      const warrantyLabel =
                        item.product.category === 'smartphone' ? '12–24 tháng' : '24–36 tháng';

                      return (
                        <tr key={item.id}>
                          <td className="py-3 px-2.5 text-center font-mono text-slate-400">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-2.5">
                            <div className="font-semibold text-[#0F172A]">{item.product.name}</div>
                            {item.selectedPotVariant && (
                              <div className="text-[11px] text-slate-500">
                                {item.selectedPotVariant.name}
                              </div>
                            )}
                            <div className="text-[11px] text-slate-500">
                              Chính hãng · Bảo hành {warrantyLabel}
                            </div>
                          </td>
                          <td className="py-3 px-2 text-center text-slate-500">Chiếc/Bộ</td>
                          <td className="py-3 px-2 text-center font-mono font-medium">
                            {item.quantity}
                          </td>
                          <td className="py-3 px-2.5 text-right font-mono tabular-nums text-slate-600">
                            {formatVND(unitPrice)}
                          </td>
                          <td className="py-3 px-2.5 text-right font-mono font-bold tabular-nums text-[#0F172A]">
                            {formatVND(lineTotal)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals Summary */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-1">
                <div className="sm:max-w-xs text-[11px] text-slate-500 space-y-1.5 leading-relaxed">
                  <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Chứng nhận bảo hành điện tử theo Serial</span>
                  </div>
                  <p>
                    Dự kiến giao: <strong className="text-slate-700">{shippingInfo.estimatedDateRange}</strong> ({shippingInfo.zoneLabel}).
                  </p>
                  <p>
                    Hỗ trợ hóa đơn &amp; kỹ thuật: <strong className="text-slate-700">{SELLER_INVOICE_INFO.hotline}</strong>
                  </p>
                </div>

                <div className="w-full sm:w-72 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính tiền hàng</span>
                    <span className="font-mono tabular-nums">{formatVND(currentOrder.subtotal)}</span>
                  </div>
                  {currentOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Chiết khấu ({currentOrder.appliedCoupon || 'Voucher'})</span>
                      <span className="font-mono tabular-nums">-{formatVND(currentOrder.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Phí vận chuyển &amp; ESD</span>
                    <span className="font-mono tabular-nums">
                      {currentOrder.shippingFee === 0 ? 'Miễn phí' : formatVND(currentOrder.shippingFee)}
                    </span>
                  </div>
                  <div className="border-t border-dashed border-slate-200 my-1.5" />
                  <div className="flex justify-between text-slate-500">
                    <span>Trước thuế (tham khảo)</span>
                    <span className="font-mono tabular-nums">{formatVND(preTax)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Thuế GTGT 10% (đã gồm)</span>
                    <span className="font-mono tabular-nums">{formatVND(vatAmount)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm sm:text-base text-[#0B1F3A] pt-2.5 mt-1.5 border-t-2 border-[#0B1F3A]">
                    <span>Tổng thanh toán</span>
                    <span className="font-mono tabular-nums text-blue-800">
                      {formatVND(currentOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Amount in Vietnamese words */}
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-l-3 border-blue-700 text-xs text-slate-700">
                <strong className="text-[#0B1F3A]">Bằng chữ: </strong>
                <span className="italic">{totalInWords}</span>
              </div>

              {/* Digital Stamp & Signatures */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 text-center text-xs">
                <div className="space-y-1">
                  <div className="font-semibold text-[#0F172A]">Người mua hàng</div>
                  <div className="text-[11px] text-slate-500">(Xác nhận đơn hàng trực tuyến)</div>
                  <div className="pt-5 font-semibold text-[#0B1F3A]">
                    {currentOrder.customer.fullName}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-semibold text-[#0F172A]">Đơn vị phát hành hóa đơn</div>
                  <div className="text-[11px] text-slate-500">(Ký điện tử bởi 3L Tech)</div>
                  <div className="inline-block mt-1 px-3.5 py-1.5 rounded-md border border-blue-600 bg-blue-50/70 text-blue-800 font-bold text-[11px] leading-snug">
                    ĐÃ XÁC NHẬN ĐIỆN TỬ
                    <br />
                    {SELLER_INVOICE_INFO.companyName}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Timeline tracker */}
              <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-xs sm:text-sm text-[#0F172A] uppercase tracking-wider">
                    Tiến trình kiểm tra &amp; giao thiết bị
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                    <Clock className="w-3.5 h-3.5" />
                    {shippingInfo.durationLabel} · {shippingInfo.zoneLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-[#0B1F3A] text-sky-300 flex items-center justify-center text-xs font-bold mb-1.5">
                      ✓
                    </div>
                    <span className="font-semibold text-[11px] text-[#0F172A]">Đã tiếp nhận</span>
                    <span className="text-[10px] text-slate-500">Vừa xong</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold mb-1.5 ring-4 ring-blue-500/20">
                      2
                    </div>
                    <span className="font-semibold text-[11px] text-[#0F172A]">Kiểm Serial &amp; ESD</span>
                    <span className="text-[10px] text-slate-500">Đóng gói EPE</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold mb-1.5">
                      3
                    </div>
                    <span className="text-[11px] text-slate-600">Đang vận chuyển</span>
                    <span className="text-[10px] text-slate-400">{shippingInfo.zoneLabel}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold mb-1.5">
                      4
                    </div>
                    <span className="text-[11px] text-slate-600">Giao tận nơi</span>
                    <span className="text-[10px] text-slate-400">{shippingInfo.durationLabel}</span>
                  </div>
                </div>

                <div className="text-xs text-[#0F172A] bg-[#F8FAFC] px-3.5 py-2.5 rounded-lg border border-slate-200 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>Dự kiến nhận hàng: <strong>{shippingInfo.estimatedDateRange}</strong></span>
                </div>
              </div>

              {/* Delivery & Payment Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
                  <div className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-2">
                    <PackageCheck className="w-4 h-4 text-blue-700" />
                    <span>Người nhận thiết bị</span>
                  </div>
                  <div className="font-semibold text-[#0F172A]">{currentOrder.customer.fullName}</div>
                  <div className="font-mono text-slate-600">{currentOrder.customer.phone}</div>
                  <div className="text-slate-600">{buyerAddress}</div>
                  {currentOrder.customer.note && (
                    <div className="text-[11px] text-slate-500 italic pt-1">
                      Ghi chú: &ldquo;{currentOrder.customer.note}&rdquo;
                    </div>
                  )}
                </div>

                <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
                  <div className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-2">
                    <Calendar className="w-4 h-4 text-blue-700" />
                    <span>Thanh toán &amp; bảo hành</span>
                  </div>
                  <div className="text-slate-600">Ngày đặt: {formatDate(currentOrder.createdAt)}</div>
                  <div className="text-slate-600">
                    Phương thức: <strong className="text-[#0F172A]">{methodLabel}</strong>
                  </div>
                  <div className="text-slate-600">
                    Trạng thái:{' '}
                    <strong
                      className={
                        currentOrder.paymentStatus === 'paid' ? 'text-emerald-700' : 'text-blue-700'
                      }
                    >
                      {statusLabel}
                    </strong>
                  </div>
                  <div className="text-[11px] text-emerald-700 font-medium pt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Bảo hành chính hãng 12–36 tháng
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-white rounded-xl text-xs text-slate-600 border border-slate-200">
                <span className="flex items-center gap-1.5 font-medium text-[#0F172A]">
                  <PhoneCall className="w-3.5 h-3.5 text-blue-700" />
                  Hotline hỗ trợ: <strong>{SELLER_INVOICE_INFO.hotline}</strong>
                </span>
                <span className="text-[11px] text-slate-500">8:00 – 21:00 hàng ngày</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-[#F1F5F9] rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-blue-700" />
              <span>In hóa đơn</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadInvoice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-blue-700" />
              <span>Tải về</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {onOpenTracking && (
              <button
                type="button"
                onClick={() => {
                  setCurrentOrder(null);
                  onOpenTracking();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span>Theo dõi đơn</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setCurrentOrder(null)}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <span>Tiếp tục mua sắm</span>
              <ArrowRight className="w-4 h-4 text-sky-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
