import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  QrCode,
  Smartphone,
  Truck,
  Copy,
  Check,
  ShieldCheck,
  Lock,
  ArrowLeft,
  ChevronRight,
  AlertCircle,
  Clock,
  MapPin
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CustomerInfo, PaymentMethod } from '../types';
import { formatVND } from '../utils/format';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    closeCheckout,
    items,
    subtotal,
    discount,
    shippingFee,
    total,
    submitOrder,
    openCart,
    deliveryPreviewAddress
  } = useCart();
  const { currentUser } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Hải Phòng',
    district: 'Thủy Nguyên (Lưu Kiếm)',
    address: '',
    note: ''
  });

  // Card payment mock fields
  const [cardData, setCardData] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: ''
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (isCheckoutOpen) {
      setCustomer((prev) => ({
        ...prev,
        fullName:
          prev.fullName ||
          (currentUser && currentUser.fullName !== 'Admin' ? currentUser.fullName : '') ||
          '',
        phone: prev.phone || currentUser?.phone || '',
        email: prev.email || currentUser?.email || '',
        city: deliveryPreviewAddress.city || prev.city,
        district:
          deliveryPreviewAddress.city === prev.city
            ? prev.district
            : deliveryPreviewAddress.district || '',
        address: prev.address || deliveryPreviewAddress.address || ''
      }));
    }
  }, [isCheckoutOpen, currentUser, deliveryPreviewAddress]);

  if (!isCheckoutOpen) return null;

  const shippingEstimate = calculateShippingEstimate({
    city: customer.city,
    district: customer.district,
    address: customer.address,
    items
  });

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!customer.fullName.trim()) errors.fullName = 'Vui lòng nhập họ và tên của bạn';
    if (!customer.phone.trim()) {
      errors.phone = 'Vui lòng nhập số điện thoại nhận hàng';
    } else if (!/^[0-9+ ]{9,12}$/.test(customer.phone.replace(/\s+/g, ''))) {
      errors.phone = 'Số điện thoại không đúng định dạng (9-11 số)';
    }
    if (!customer.address.trim()) errors.address = 'Vui lòng nhập địa chỉ chi tiết (số nhà, tên đường)';

    if (paymentMethod === 'card') {
      if (!cardData.number || cardData.number.replace(/\s+/g, '').length < 16) {
        errors.cardNumber = 'Vui lòng nhập đủ 16 số thẻ';
      }
      if (!cardData.holder.trim()) errors.cardHolder = 'Nhập tên chủ thẻ in trên thẻ';
      if (!cardData.expiry || !cardData.expiry.includes('/')) errors.cardExpiry = 'Định dạng MM/YY';
      if (!cardData.cvv || cardData.cvv.length < 3) errors.cardCvv = 'Nhập 3 số CVV';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    // Simulate real online payment gateway handshake
    setTimeout(async () => {
      try {
        await submitOrder(customer, paymentMethod);
      } finally {
        setIsSubmitting(false);
      }
    }, 1200);
  };

  // Mock VietQR Data
  const orderTransferCode = `3L${Math.floor(10000 + Math.random() * 90000)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=vietqr%3A%2F%2Fpay%3Fbank%3DVCB%26acc%3D1029384756%26amount%3D${total}%26memo%3D${orderTransferCode}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Checkout Header */}
        <div className="px-3.5 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                closeCheckout();
                openCart();
              }}
              className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-serif font-bold text-[#182C1C] truncate">
                Thanh Toán Đơn Hàng Cây Cảnh
              </h2>
              <div className="text-[11px] sm:text-xs text-[#526855] flex items-center gap-1.5 truncate">
                <Lock className="w-3 h-3 text-[#33633A] shrink-0" />
                <span className="truncate">Cổng thanh toán bảo mật 256-bit SSL</span>
              </div>
            </div>
          </div>

          <button
            onClick={closeCheckout}
            aria-label="Đóng thanh toán"
            className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Checkout Main Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-4 sm:p-6 lg:p-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Customer Form & Payment Method Selection (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Customer Information */}
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-[#182C1C] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1C3220] text-white text-xs font-bold flex items-center justify-center font-mono">
                    1
                  </span>
                  <span>Thông Tin Giao Cây Cảnh</span>
                </h3>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Họ và tên người nhận <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 ${
                        formErrors.fullName
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-[#2B402E]/20 focus:ring-[#2C5732]'
                      }`}
                    />
                    {formErrors.fullName && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="0912 345 678"
                        className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 ${
                          formErrors.phone
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-[#2B402E]/20 focus:ring-[#2C5732]'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                        Email nhận cẩm nang & hóa đơn
                      </label>
                      <input
                        type="email"
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        placeholder="tenban@gmail.com"
                        className="w-full px-3.5 py-3 bg-white border border-[#2B402E]/20 rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                        Tỉnh / Thành phố
                      </label>
                      <select
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        className="w-full px-3.5 py-3 bg-white border border-[#2B402E]/20 rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732] cursor-pointer"
                      >
                        <option value="Hải Phòng">TP. Hải Phòng (Giao hoả tốc)</option>
                        <option value="Hà Nội">Hà Nội (Bọc khung gỗ)</option>
                        <option value="Hồ Chí Minh">TP. Hồ Chí Minh (Giao hoả tốc)</option>
                        <option value="Đà Nẵng">Đà Nẵng (Bọc khung gỗ)</option>
                        <option value="Quảng Ninh">Quảng Ninh (Giao nhanh)</option>
                        <option value="Hải Dương">Hải Dương</option>
                        <option value="Tỉnh khác">Tỉnh / Thành khác</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                        Quận / Huyện
                      </label>
                      <input
                        type="text"
                        value={customer.district}
                        onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                        placeholder="Ví dụ: Quận Thủ Đức / Cầu Giấy"
                        className="w-full px-3.5 py-3 bg-white border border-[#2B402E]/20 rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Địa chỉ chi tiết (Số nhà, tên đường, tòa nhà) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="Số 120 Hoàng Hoa Thám, Phường 13..."
                      className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 ${
                        formErrors.address
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-[#2B402E]/20 focus:ring-[#2C5732]'
                      }`}
                    />
                    {formErrors.address && (
                      <p className="text-xs text-red-500 mt-1">{formErrors.address}</p>
                    )}
                  </div>

                  {/* Live Pre-Order Shipping Duration Estimate Box */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#EFF5F0] border border-[#2C5E35]/20 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#17331C]">
                        <Clock className="w-4 h-4 text-[#2C5E35] shrink-0" />
                        <span>Thời Gian Vận Chuyển Dự Kiến</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#1C3220] text-white text-xs font-mono font-bold">
                        {shippingEstimate.durationLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#314A35]">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#2C5E35] shrink-0 mt-0.5" />
                        <span>
                          Tuyến giao: <strong>{shippingEstimate.zoneLabel}</strong>
                          {customer.district ? ` (${customer.district})` : ''}
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5 sm:justify-end">
                        <Truck className="w-3.5 h-3.5 text-[#2C5E35] shrink-0 mt-0.5" />
                        <span className="font-semibold text-[#1B4923]">
                          {shippingEstimate.estimatedDateRange}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#49634D] leading-relaxed border-t border-[#2C5E35]/15 pt-2">
                      <strong>{shippingEstimate.methodLabel}:</strong> {shippingEstimate.packagingNote}
                      {!shippingEstimate.hasProvidedDetailAddress && (
                        <span className="block mt-0.5 text-amber-800 font-medium">
                          * Nhập địa chỉ chi tiết phía trên để xác nhận chính xác lộ trình giao cây trước khi đặt hàng.
                        </span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Ghi chú vận chuyển cây cảnh
                    </label>
                    <textarea
                      rows={2}
                      value={customer.note}
                      onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                      placeholder="Ví dụ: Giao giờ hành chính, chung cư có thang máy, gọi trước 15 phút..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#2B402E]/20 rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Payment Method */}
              <div className="pt-4 border-t border-[#2B402E]/10">
                <h3 className="text-sm font-semibold text-[#182C1C] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1C3220] text-white text-[11px] font-bold flex items-center justify-center font-mono">
                    2
                  </span>
                  <span>Phương Thức Thanh Toán Trực Tuyến</span>
                </h3>

                {/* Method Selector Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'vietqr'
                        ? 'bg-[#EAF1EB] border-[#2B5A33] text-[#182C1C] shadow-sm ring-1 ring-[#2B5A33]'
                        : 'bg-white border-[#2B402E]/15 text-[#425745] hover:bg-[#F9FAF8]'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-[#2C5E35] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">VietQR 24/7</div>
                      <div className="text-[10px] text-[#5A715E]">Quét mã ngân hàng</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'momo'
                        ? 'bg-[#EAF1EB] border-[#2B5A33] text-[#182C1C] shadow-sm ring-1 ring-[#2B5A33]'
                        : 'bg-white border-[#2B402E]/15 text-[#425745] hover:bg-[#F9FAF8]'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#A50064] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">Ví MoMo</div>
                      <div className="text-[10px] text-[#5A715E]">Thanh toán 1 chạm</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#EAF1EB] border-[#2B5A33] text-[#182C1C] shadow-sm ring-1 ring-[#2B5A33]'
                        : 'bg-white border-[#2B402E]/15 text-[#425745] hover:bg-[#F9FAF8]'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#255280] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">Thẻ Quốc Tế</div>
                      <div className="text-[10px] text-[#5A715E]">Visa / MasterCard</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#EAF1EB] border-[#2B5A33] text-[#182C1C] shadow-sm ring-1 ring-[#2B5A33]'
                        : 'bg-white border-[#2B402E]/15 text-[#425745] hover:bg-[#F9FAF8]'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-[#6D5A2B] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">COD Nhận Cây</div>
                      <div className="text-[10px] text-[#5A715E]">Kiểm tra rồi trả</div>
                    </div>
                  </button>
                </div>

                {/* Sub-view for Payment Details */}
                <div className="mt-4 p-4 bg-[#F8F9F7] rounded-xl border border-[#2B402E]/10">
                  {/* VietQR View */}
                  {paymentMethod === 'vietqr' && (
                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                      <div className="bg-white p-3 rounded-xl border border-[#2B402E]/15 shadow-sm text-center shrink-0">
                        <img
                          src={qrUrl}
                          alt="Mã VietQR thanh toán tự động"
                          className="w-36 h-36 object-contain mx-auto"
                        />
                        <span className="text-[10px] text-[#567059] block mt-1">Quét bằng ứng dụng ngân hàng</span>
                      </div>

                      <div className="flex-1 space-y-2 text-xs w-full">
                        <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                          <span className="text-[#567059]">Ngân hàng:</span>
                          <span className="font-semibold text-[#182C1C]">Vietcombank (VCB)</span>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                          <span className="text-[#567059]">Số tài khoản:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#182C1C]">
                            <span>1029384756</span>
                            <button
                              type="button"
                              onClick={() => handleCopy('1029384756', 'stk')}
                              className="text-[#2C6236] hover:opacity-80 p-0.5"
                            >
                              {copiedField === 'stk' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                          <span className="text-[#567059]">Chủ tài khoản:</span>
                          <span className="font-semibold text-[#182C1C]">CONG TY TNHH 3L GARDEN</span>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                          <span className="text-[#567059]">Số tiền:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#2C6236] text-sm tabular-nums">
                            <span>{formatVND(total)}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(total.toString(), 'amount')}
                              className="text-[#2C6236] hover:opacity-80 p-0.5"
                            >
                              {copiedField === 'amount' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-between items-center py-1">
                          <span className="text-[#567059]">Nội dung CK:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#182C1C]">
                            <span>{orderTransferCode}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(orderTransferCode, 'memo')}
                              className="text-[#2C6236] hover:opacity-80 p-0.5"
                            >
                              {copiedField === 'memo' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* MoMo View */}
                  {paymentMethod === 'momo' && (
                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                      <div className="bg-[#A50064]/5 p-3 rounded-xl border border-[#A50064]/20 shadow-sm text-center shrink-0">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=momo%3A%2F%2Fpay%3Fphone%3D0908889999%26amount%3D${total}`}
                          alt="QR Code MoMo"
                          className="w-36 h-36 object-contain mx-auto"
                        />
                        <span className="text-[10px] text-[#A50064] font-medium block mt-1">Mã QR Ví MoMo Merchant</span>
                      </div>
                      <div className="text-xs text-[#445847] space-y-2">
                        <p className="font-semibold text-[#182C1C]">
                          Mở ứng dụng MoMo trên điện thoại và quét mã QR để thanh toán.
                        </p>
                        <p>
                          Hệ thống sẽ tự động duyệt đơn ngay sau khi hoàn tất giao dịch. Hoàn tiền 100% nếu bạn không hài lòng về chất lượng cây khi giao đến.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Card View */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                          Số thẻ tín dụng / ghi nợ (Visa, Mastercard, Napas)
                        </label>
                        <input
                          type="text"
                          value={cardData.number}
                          onChange={(e) =>
                            setCardData({
                              ...cardData,
                              number: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
                            })
                          }
                          placeholder="4111 2222 3333 4444"
                          className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-lg text-xs font-mono text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                        />
                        {formErrors.cardNumber && (
                          <p className="text-[11px] text-red-500 mt-0.5">{formErrors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                            Tên in trên thẻ (không dấu)
                          </label>
                          <input
                            type="text"
                            value={cardData.holder}
                            onChange={(e) => setCardData({ ...cardData, holder: e.target.value.toUpperCase() })}
                            placeholder="NGUYEN VAN AN"
                            className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-lg text-xs font-mono uppercase text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs font-semibold text-[#293F2D] mb-1">Hạn thẻ</label>
                            <input
                              type="text"
                              value={cardData.expiry}
                              onChange={(e) => setCardData({ ...cardData, expiry: e.target.value.slice(0, 5) })}
                              placeholder="12/28"
                              className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-lg text-xs font-mono text-[#182C1C] text-center focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#293F2D] mb-1">CVV</label>
                            <input
                              type="password"
                              value={cardData.cvv}
                              onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.slice(0, 4) })}
                              placeholder="•••"
                              className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-lg text-xs font-mono text-[#182C1C] text-center focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COD View */}
                  {paymentMethod === 'cod' && (
                    <div className="text-xs text-[#3E5241] space-y-1.5">
                      <div className="font-semibold text-[#182C1C] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#306037]" />
                        <span>Thanh toán tiền mặt cho nhân viên giao hàng sau khi mở thùng kiểm tra cây</span>
                      </div>
                      <p>
                        Quý khách có quyền kiểm tra bầu đất, độ tươi của lá và chậu gốm nguyên vẹn trước khi thanh toán. Nếu cây không ưng ý, quý khách có thể từ chối nhận mà không mất bất kỳ chi phí nào.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary Sidebar (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="bg-[#F8F9F7] rounded-xl p-4 sm:p-5 border border-[#2B402E]/10 space-y-4">
                <h3 className="text-sm font-semibold text-[#182C1C] uppercase tracking-wider">
                  Đơn Hàng ({items.length} tác phẩm)
                </h3>

                {/* Items Preview List */}
                <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1 divide-y divide-[#2B402E]/5">
                  {items.map((item) => (
                    <div key={item.id} className="pt-2 first:pt-0 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-white border border-[#2B402E]/10 overflow-hidden shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 text-xs">
                        <div className="font-semibold text-[#182C1C] truncate">{item.product.name}</div>
                        <div className="text-[11px] text-[#556D58]">
                          SL: {item.quantity} {item.selectedPotVariant && `· ${item.selectedPotVariant.name}`}
                        </div>
                      </div>
                      <div className="text-xs font-mono font-bold text-[#182C1C] tabular-nums">
                        {formatVND(
                          (item.product.price + (item.selectedPotVariant?.extraPrice || 0)) * item.quantity
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Calculation Summary */}
                <div className="pt-3 border-t border-[#2B402E]/10 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#536856]">
                    <span>Tạm tính</span>
                    <span className="font-mono text-[#182C1C] tabular-nums">{formatVND(subtotal)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-[#2D6636]">
                      <span>Ưu đãi voucher</span>
                      <span className="font-mono tabular-nums">-{formatVND(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#536856]">
                    <span>Vận chuyển bọc gỗ</span>
                    <span className="font-mono tabular-nums">
                      {shippingFee === 0 ? (
                        <span className="text-[#2D6636] font-semibold">Miễn phí</span>
                      ) : (
                        formatVND(shippingFee)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-bold text-[#182C1C] pt-2 border-t border-[#2B402E]/10">
                    <span>Tổng cộng</span>
                    <span className="font-mono text-[#193720] text-lg tabular-nums">
                      {formatVND(total)}
                    </span>
                  </div>
                </div>

                {/* Pre-Order Delivery Time Summary Card */}
                <div className="p-3 rounded-xl bg-white border border-[#2C5E35]/20 space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2 font-semibold text-[#182C1C]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#2C5E35]" />
                      Thời gian vận chuyển
                    </span>
                    <span className="font-mono font-bold text-[#25592E]">
                      {shippingEstimate.durationLabel}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#4E6652] flex items-center justify-between gap-2">
                    <span>{shippingEstimate.zoneLabel}</span>
                    <span className="font-medium text-[#1E4725]">{shippingEstimate.estimatedDateRange}</span>
                  </div>
                </div>

                {/* Trust guarantee bullets */}
                <div className="pt-2 text-[11px] text-[#4A614E] space-y-1 border-t border-[#2B402E]/10">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#306037] shrink-0" />
                    <span>Cam kết bảo hành sống khỏe 30 ngày 1-đổi-1</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#306037] shrink-0" />
                    <span>Bọc khung gỗ và bầu dưỡng ẩm chuyên biệt</span>
                  </div>
                </div>
              </div>

              {/* Submit Order CTA */}
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-5 bg-[#1C3220] hover:bg-[#28482E] disabled:bg-[#728574] text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Đang Xử Lý Đơn Hàng...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span>Xác Nhận Đặt Hàng ({formatVND(total)})</span>
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
