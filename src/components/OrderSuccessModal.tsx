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
  Building2,
  BadgeCheck,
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
  const { currentOrder, setCurrentOrder, markOrderPaidByWebhook } = useCart();
  const [activeTab, setActiveTab] = useState<'invoice' | 'progress'>('invoice');
  const [isConfirmingWebhook, setIsConfirmingWebhook] = useState(false);

  useEffect(() => {
    if (currentOrder) {
      setActiveTab('invoice');
    }
  }, [currentOrder?.id]);

  // Poll webhook payment status automatically when order awaits VNPay / VietQR / MoMo IPN
  useEffect(() => {
    if (!currentOrder) return;
    const isWebhookMethod =
      currentOrder.paymentMethod === 'vnpay' ||
      currentOrder.paymentMethod === 'vietqr' ||
      currentOrder.paymentMethod === 'momo';
    if (!isWebhookMethod || currentOrder.paymentStatus === 'paid') return;

    let stopped = false;
    const checkStatus = async () => {
      try {
        const res = await fetch(
          `/api/payments/status?orderId=${encodeURIComponent(currentOrder.id)}&transferCode=${encodeURIComponent(
            currentOrder.transferCode || ''
          )}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!stopped && data?.paymentStatus === 'paid') {
          markOrderPaidByWebhook(currentOrder.id, {
            transactionId: data.transactionId,
            gateway: data.paidGateway,
            verifiedAt: data.verifiedAt
          });
        }
      } catch {
        // Ignore transient poll failure
      }
    };

    checkStatus();
    const timer = setInterval(checkStatus, 3500);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [currentOrder?.id, currentOrder?.paymentStatus, currentOrder?.paymentMethod]);

  if (!currentOrder) return null;

  const handleTriggerSandboxWebhook = async () => {
    if (
      currentOrder.paymentMethod !== 'vnpay' &&
      currentOrder.paymentMethod !== 'vietqr' &&
      currentOrder.paymentMethod !== 'momo'
    ) {
      return;
    }
    setIsConfirmingWebhook(true);
    try {
      const res = await fetch('/api/webhooks/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gateway: currentOrder.paymentMethod,
          orderId: currentOrder.id,
          transferCode: currentOrder.transferCode,
          amount: currentOrder.total
        })
      });
      const data = await res.json();
      if (data?.ok) {
        markOrderPaidByWebhook(currentOrder.id, {
          transactionId: data.transactionId,
          gateway: data.gateway,
          verifiedAt: data.verifiedAt
        });
      }
    } finally {
      setIsConfirmingWebhook(false);
    }
  };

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
        {/* Success Banner */}
        <div className="bg-gradient-to-br from-[#07162E] to-[#0B1F3A] text-white px-5 py-5 sm:px-7 sm:py-6 relative overflow-hidden">
          <button
            type="button"
            onClick={() => setCurrentOrder(null)}
            aria-label="Đóng cửa sổ"
            className="absolute top-3.5 right-3.5 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
              <CheckCircle2 className="w-7 h-7 text-sky-400" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-2xl font-serif font-bold">
                Đặt Hàng Thành Công!
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Cảm ơn bạn đã tin chọn 3L Tech. Hóa đơn điện tử đã được phát hành tự động cho đơn hàng của bạn.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 border border-white/15">
                  <span className="text-slate-300">Mã đơn:</span>
                  <strong className="text-sky-300 tracking-wider">{currentOrder.id}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500/20 border border-sky-400/30">
                  <FileText className="w-3.5 h-3.5 text-sky-300" />
                  <span className="text-slate-200">Số hóa đơn:</span>
                  <strong className="text-white tracking-wider">{invoiceNumber}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('invoice')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'invoice'
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Hóa Đơn Bán Hàng (VAT)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'progress'
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Tiến Độ Giao Hàng ({shippingInfo.durationLabel})</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-5 text-xs sm:text-sm text-slate-700 bg-[#F8FAFC]">
          {activeTab === 'invoice' ? (
            <>
              {/* Quick ETA & Webhook Strip */}
              <div className="bg-blue-50/80 border border-blue-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#0F172A] font-medium">
                  <Truck className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>
                    Dự kiến giao: <strong>{shippingInfo.estimatedDateRange}</strong> ({shippingInfo.zoneLabel})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      currentOrder.paymentStatus === 'paid' ? 'text-emerald-700' : 'text-blue-700'
                    }`}
                  >
                    <BadgeCheck className="w-4 h-4" />
                    <span>{statusLabel}</span>
                  </span>
                  {currentOrder.paymentStatus === 'pending' &&
                    (currentOrder.paymentMethod === 'vnpay' ||
                      currentOrder.paymentMethod === 'vietqr' ||
                      currentOrder.paymentMethod === 'momo') && (
                      <button
                        type="button"
                        onClick={handleTriggerSandboxWebhook}
                        disabled={isConfirmingWebhook}
                        className="px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white font-semibold text-[11px] transition-colors cursor-pointer"
                      >
                        {isConfirmingWebhook ? 'Đang đối soát...' : 'Xác thực Webhook (Sandbox)'}
                      </button>
                    )}
                </div>
              </div>

              {/* Official Printable Invoice Sheet */}
              <div
                id="invoice-print-sheet"
                className="bg-white border border-slate-300 rounded-xl p-5 sm:p-7 shadow-xs space-y-5 text-[#0F172A]"
              >
                {/* Seller & Invoice Metadata Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b-2 border-[#0B1F3A]">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-700 shrink-0" />
                      <h3 className="text-sm sm:text-base font-serif font-bold text-[#0B1F3A] uppercase">
                        {SELLER_INVOICE_INFO.companyName}
                      </h3>
                    </div>
                    <p className="text-slate-600">
                      Mã số thuế (MST): <strong className="font-mono text-[#0F172A]">{SELLER_INVOICE_INFO.taxCode}</strong>
                    </p>
                    <p className="text-slate-600">Địa chỉ: {SELLER_INVOICE_INFO.address}</p>
                    <p className="text-slate-600">
                      Hotline: <strong>{SELLER_INVOICE_INFO.hotline}</strong> · Email: {SELLER_INVOICE_INFO.email}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 space-y-1">
                    <div className="text-base sm:text-lg font-serif font-bold text-blue-800 uppercase tracking-wide">
                      HÓA ĐƠN BÁN HÀNG
                    </div>
                    <div className="text-[11px] text-slate-500">
                      (Bản thể hiện hóa đơn điện tử · Kiêm phiếu bảo hành)
                    </div>
                    <div className="pt-1 text-xs space-y-0.5">
                      <div>
                        Ký hiệu: <strong className="font-mono">{SELLER_INVOICE_INFO.serialPrefix}</strong> · Số:{' '}
                        <strong className="font-mono text-blue-800">{invoiceNumber}</strong>
                      </div>
                      <div>
                        Mã đơn hàng: <strong className="font-mono">{currentOrder.id}</strong>
                      </div>
                      <div className="text-slate-600">Ngày lập: {formatDate(currentOrder.createdAt)}</div>
                    </div>
                  </div>
                </div>

                {/* Buyer & Payment Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-[#0B1F3A] uppercase text-[11px] tracking-wider mb-1">
                      Thông Tin Người Mua Hàng
                    </div>
                    <div>
                      Họ và tên: <strong>{currentOrder.customer.fullName}</strong>
                    </div>
                    <div>
                      Số điện thoại: <span className="font-mono">{currentOrder.customer.phone}</span>
                    </div>
                    {currentOrder.customer.email && (
                      <div>Email: {currentOrder.customer.email}</div>
                    )}
                    <div>Địa chỉ giao hàng: {buyerAddress}</div>

                    {currentOrder.customer.wantVatInvoice &&
                      (currentOrder.customer.companyName || currentOrder.customer.taxCode) && (
                        <div className="mt-2 pt-2 border-t border-slate-200 space-y-0.5 text-blue-950">
                          {currentOrder.customer.companyName && (
                            <div>
                              Đơn vị xuất VAT: <strong>{currentOrder.customer.companyName}</strong>
                            </div>
                          )}
                          {currentOrder.customer.taxCode && (
                            <div>
                              MST doanh nghiệp:{' '}
                              <strong className="font-mono">{currentOrder.customer.taxCode}</strong>
                            </div>
                          )}
                          {currentOrder.customer.companyAddress && (
                            <div>Địa chỉ hóa đơn: {currentOrder.customer.companyAddress}</div>
                          )}
                        </div>
                      )}
                  </div>

                  <div className="space-y-1">
                    <div className="font-bold text-[#0B1F3A] uppercase text-[11px] tracking-wider mb-1">
                      Thông Tin Thanh Toán
                    </div>
                    <div>
                      Hình thức: <strong>{methodLabel}</strong>
                    </div>
                    <div>
                      Trạng thái:{' '}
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
                        Mã giao dịch Webhook:{' '}
                        <strong className="font-mono text-[#0B1F3A]">
                          {currentOrder.gatewayTransactionId}
                        </strong>
                      </div>
                    )}
                    <div>Đơn vị tiền tệ: VNĐ (Giá bán đã bao gồm VAT 10%)</div>
                    {currentOrder.customer.note && (
                      <div className="text-slate-600 italic pt-1">
                        Ghi chú: "{currentOrder.customer.note}"
                      </div>
                    )}
                  </div>
                </div>

                {/* Line Items Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full min-w-[540px] text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#0B1F3A] text-white text-[11px] uppercase tracking-wider">
                        <th className="py-2.5 px-3 text-center w-10">STT</th>
                        <th className="py-2.5 px-3">Tên hàng hóa, dịch vụ</th>
                        <th className="py-2.5 px-2.5 text-center w-16">ĐVT</th>
                        <th className="py-2.5 px-2.5 text-center w-12">SL</th>
                        <th className="py-2.5 px-3 text-right w-28">Đơn giá</th>
                        <th className="py-2.5 px-3 text-right w-28">Thành tiền</th>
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
                          <tr key={item.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-3 text-center font-mono text-slate-500">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-semibold text-[#0F172A]">{item.product.name}</div>
                              {item.selectedPotVariant && (
                                <div className="text-[11px] text-slate-500">
                                  Phân loại: {item.selectedPotVariant.name}
                                </div>
                              )}
                              <div className="text-[11px] text-slate-500">
                                Chính hãng · Bảo hành {warrantyLabel}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 text-center text-slate-600">Chiếc/Bộ</td>
                            <td className="py-2.5 px-2.5 text-center font-mono font-semibold">
                              {item.quantity}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                              {formatVND(unitPrice)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums text-[#0F172A]">
                              {formatVND(lineTotal)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Totals & VAT Summary */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
                  <div className="sm:max-w-xs text-[11px] text-slate-600 space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Hóa đơn kiêm chứng nhận bảo hành điện tử theo số Serial</span>
                    </div>
                    <p>
                      Mọi thắc mắc về hóa đơn VAT hoặc đối soát thanh toán vui lòng liên hệ Hotline{' '}
                      <strong>1900 8829</strong>.
                    </p>
                  </div>

                  <div className="w-full sm:w-80 space-y-1.5 text-xs bg-[#F8FAFC] p-3.5 rounded-lg border border-slate-200">
                    <div className="flex justify-between text-slate-600">
                      <span>Tạm tính tiền hàng:</span>
                      <span className="font-mono tabular-nums">{formatVND(currentOrder.subtotal)}</span>
                    </div>
                    {currentOrder.discount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Chiết khấu ({currentOrder.appliedCoupon || 'Voucher'}):</span>
                        <span className="font-mono tabular-nums">-{formatVND(currentOrder.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600">
                      <span>Phí vận chuyển & ESD:</span>
                      <span className="font-mono tabular-nums">
                        {currentOrder.shippingFee === 0 ? 'Miễn phí' : formatVND(currentOrder.shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-500 pt-1 border-t border-slate-200">
                      <span>Giá trước thuế (tham khảo):</span>
                      <span className="font-mono tabular-nums">{formatVND(preTax)}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Thuế GTGT 10% (đã bao gồm):</span>
                      <span className="font-mono tabular-nums">{formatVND(vatAmount)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm sm:text-base text-[#0B1F3A] pt-2 border-t-2 border-[#0B1F3A]">
                      <span>Tổng cộng thanh toán:</span>
                      <span className="font-mono tabular-nums text-blue-800">
                        {formatVND(currentOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Amount in Vietnamese words */}
                <div className="px-3.5 py-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs">
                  <span className="font-bold text-[#0B1F3A]">Số tiền viết bằng chữ: </span>
                  <span className="italic text-[#0F172A]">{totalInWords}</span>
                </div>

                {/* Digital Stamp & Signatures */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 text-center text-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-[#0F172A]">Người mua hàng</div>
                    <div className="text-[11px] text-slate-500">(Xác nhận đơn hàng trực tuyến)</div>
                    <div className="pt-4 font-semibold text-[#0B1F3A]">
                      {currentOrder.customer.fullName}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-bold text-[#0F172A]">Đơn vị phát hành hóa đơn</div>
                    <div className="inline-block px-3 py-1.5 rounded-lg border-2 border-blue-700 bg-blue-50 text-blue-800 font-bold text-[11px] leading-snug">
                      ĐÃ XÁC NHẬN ĐIỆN TỬ
                      <br />
                      {SELLER_INVOICE_INFO.companyName}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Timeline tracker */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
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

                <div className="text-xs text-[#0F172A] bg-[#F4F7FB] px-3 py-2 rounded-lg border border-slate-200 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{shippingInfo.estimatedDateRange}</span>
                </div>
              </div>

              {/* Delivery & Payment Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
                  <div className="font-semibold text-xs text-[#0F172A] flex items-center gap-1.5 mb-1.5">
                    <PackageCheck className="w-4 h-4 text-blue-600" />
                    <span>Người Nhận Thiết Bị</span>
                  </div>
                  <div>
                    <strong className="text-[#0F172A]">{currentOrder.customer.fullName}</strong>
                  </div>
                  <div>SĐT: {currentOrder.customer.phone}</div>
                  <div>Địa chỉ: {buyerAddress}</div>
                  {currentOrder.customer.note && (
                    <div className="text-[11px] text-slate-500 italic pt-1">
                      Ghi chú: "{currentOrder.customer.note}"
                    </div>
                  )}
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
                  <div className="font-semibold text-xs text-[#0F172A] flex items-center gap-1.5 mb-1.5">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>Thanh Toán & Bảo Hành</span>
                  </div>
                  <div>Thời gian đặt: {formatDate(currentOrder.createdAt)}</div>
                  <div>
                    Phương thức: {methodLabel} ({statusLabel})
                  </div>
                  <div>
                    Số hóa đơn: <strong className="font-mono">{invoiceNumber}</strong>
                  </div>
                  <div className="text-[11px] text-emerald-700 font-semibold pt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Bảo hành chính hãng 12–36 tháng · Đổi mới lỗi NSX
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Hotline assistance */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 bg-blue-50/70 rounded-lg text-xs text-slate-700 border border-blue-100">
            <span className="flex items-center gap-1.5 font-medium">
              <PhoneCall className="w-3.5 h-3.5 shrink-0 text-blue-600" />
              <span>
                Hotline kỹ sư & hỗ trợ hóa đơn: <strong>1900 8829</strong>
              </span>
            </span>
            <span className="text-[11px] text-slate-500">8:00 - 21:00 hàng ngày</span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-[#F4F7FB] border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-blue-700" />
              <span>In Hóa Đơn</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadInvoice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-blue-700" />
              <span>Tải Hóa Đơn</span>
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4 text-blue-700" />
                <span>Theo Dõi Đơn</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setCurrentOrder(null)}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 transition-colors cursor-pointer"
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
