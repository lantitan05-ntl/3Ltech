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
  MapPin,
  Landmark,
  Webhook,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CustomerInfo, PaymentMethod } from '../types';
import { formatVND } from '../utils/format';
import { calculateShippingEstimate } from '../utils/shippingEstimate';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    closeCheckout,
    selectedItems: items,
    selectedSubtotal: subtotal,
    selectedDiscount: discount,
    selectedShippingFee: shippingFee,
    selectedTotal: total,
    submitOrder,
    openCart,
    deliveryPreviewAddress,
    triggerMissingAddressNotice,
    dismissMissingAddressNotice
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
    district: 'An Dương (P. An Phong)',
    address: '',
    note: '',
    wantVatInvoice: false,
    companyName: '',
    taxCode: '',
    companyAddress: ''
  });

  // Card payment fields
  const [cardData, setCardData] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: ''
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [intentOrderId, setIntentOrderId] = useState<string>(
    () => `3L-${Math.floor(10000 + Math.random() * 90000)}`
  );
  const [webhookStatus, setWebhookStatus] = useState<{
    verified: boolean;
    transactionId?: string;
    gateway?: 'vnpay' | 'vietqr' | 'momo';
    verifiedAt?: string;
    testing?: boolean;
    error?: string;
  }>({ verified: false });

  useEffect(() => {
    if (isCheckoutOpen) {
      const freshId = `3L-${Math.floor(10000 + Math.random() * 90000)}`;
      setIntentOrderId(freshId);
      setWebhookStatus({ verified: false });

      const resolvedAddress = customer.address || deliveryPreviewAddress.address || '';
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

      if (!resolvedAddress.trim()) {
        triggerMissingAddressNotice({
          title: 'Chưa có địa chỉ chi tiết',
          message:
            'Bạn chưa nhập địa chỉ nhận hàng chi tiết (số nhà, tên đường). Vui lòng bổ sung trước khi xác nhận đặt hàng.',
          focusInputId: 'checkout-address-input'
        });
      }
    }
  }, [isCheckoutOpen]);

  const orderTransferCode = `3LTECH${intentOrderId.replace(/\D/g, '')}`;

  useEffect(() => {
    if (!isCheckoutOpen || total <= 0) return;
    if (paymentMethod !== 'vnpay' && paymentMethod !== 'vietqr' && paymentMethod !== 'momo') {
      return;
    }

    let cancelled = false;
    fetch('/api/payments/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: intentOrderId,
        transferCode: orderTransferCode,
        expectedAmount: total,
        gateway: paymentMethod
      })
    }).catch(() => {});

    const poll = async () => {
      try {
        const res = await fetch(
          `/api/payments/status?orderId=${encodeURIComponent(intentOrderId)}&transferCode=${encodeURIComponent(
            orderTransferCode
          )}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.paymentStatus === 'paid') {
          setWebhookStatus({
            verified: true,
            transactionId: data.transactionId,
            gateway: data.paidGateway || paymentMethod,
            verifiedAt: data.verifiedAt,
            testing: false
          });
        }
      } catch {
        // Ignore transient network poll errors
      }
    };

    const timer = setInterval(poll, 3000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isCheckoutOpen, intentOrderId, orderTransferCode, total, paymentMethod]);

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
    if (!customer.address.trim()) {
      errors.address = 'Vui lòng nhập địa chỉ chi tiết (số nhà, tên đường)';
      triggerMissingAddressNotice({
        title: 'Chưa nhập địa chỉ chi tiết!',
        message:
          'Bạn chưa nhập số nhà, tên đường, tòa nhà hoặc khu công nghiệp. Vui lòng điền địa chỉ chi tiết để xác nhận giao hàng.',
        focusInputId: 'checkout-address-input'
      });
      const addressInput = document.getElementById('checkout-address-input');
      if (addressInput) {
        addressInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        (addressInput as HTMLInputElement).focus();
      }
    }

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

  const handleTriggerSandboxWebhook = async (gateway: 'vnpay' | 'vietqr' | 'momo') => {
    setWebhookStatus((prev) => ({ ...prev, testing: true, error: undefined }));
    try {
      const res = await fetch('/api/webhooks/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gateway,
          orderId: intentOrderId,
          transferCode: orderTransferCode,
          amount: total
        })
      });
      const data = await res.json();
      if (data?.ok) {
        setWebhookStatus({
          verified: true,
          transactionId: data.transactionId,
          gateway,
          verifiedAt: data.verifiedAt,
          testing: false
        });
      } else {
        setWebhookStatus({
          verified: false,
          testing: false,
          error: data?.message || 'Không thể xác thực webhook kiểm thử.'
        });
      }
    } catch {
      setWebhookStatus({
        verified: false,
        testing: false,
        error: 'Lỗi kết nối tới máy chủ Webhook.'
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(async () => {
      try {
        await submitOrder(customer, paymentMethod, {
          orderId: intentOrderId,
          transferCode: orderTransferCode,
          gatewayTransactionId: webhookStatus.transactionId,
          webhookVerified: webhookStatus.verified,
          webhookVerifiedAt: webhookStatus.verifiedAt,
          webhookGateway: webhookStatus.gateway
        });
      } finally {
        setIsSubmitting(false);
      }
    }, 900);
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=vietqr%3A%2F%2Fpay%3Fbank%3DVCB%26acc%3D1029384756%26amount%3D${total}%26memo%3D${orderTransferCode}`;
  const vnpayQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=vnpay%3A%2F%2Fpay%3FtmnCode%3D3LTECH01%26txnRef%3D${intentOrderId}%26amount%3D${total}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Checkout Header */}
        <div className="px-3.5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F4F7FB] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                closeCheckout();
                openCart();
              }}
              className="p-1.5 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-serif font-bold text-[#0F172A] truncate">
                Thanh Toán Đơn Hàng Thiết Bị TP-Link Chính Hãng
              </h2>
              <div className="text-[11px] sm:text-xs text-slate-500 flex items-center gap-1.5 truncate">
                <Lock className="w-3 h-3 text-blue-600 shrink-0" />
                <span className="truncate">Cổng thanh toán bảo mật 256-bit SSL · Bảo hiểm hàng hóa 100%</span>
              </div>
            </div>
          </div>

          <button
            onClick={closeCheckout}
            aria-label="Đóng thanh toán"
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer"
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
                <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center font-mono">
                    1
                  </span>
                  <span>Thông Tin Giao Thiết Bị TP-Link & Camera Tapo</span>
                </h3>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Họ và tên người nhận <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 ${
                        formErrors.fullName
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-200 focus:ring-blue-600'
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
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="0912 345 678"
                        className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 ${
                          formErrors.phone
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-200 focus:ring-blue-600'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        Email nhận phiếu bảo hành & hóa đơn VAT
                      </label>
                      <input
                        type="email"
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        placeholder="tenban@gmail.com"
                        className="w-full px-3.5 py-3 bg-white border border-slate-200 rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        Tỉnh / Thành phố
                      </label>
                      <select
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        className="w-full px-3.5 py-3 bg-white border border-slate-200 rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
                      >
                        <option value="Hải Phòng">TP. Hải Phòng (Giao hỏa tốc từ KCN An Dương)</option>
                        <option value="Hà Nội">Hà Nội (Giao nhanh chống sốc)</option>
                        <option value="Hồ Chí Minh">TP. Hồ Chí Minh (Chuyển phát hàng không)</option>
                        <option value="Đà Nẵng">Đà Nẵng (Chuyển phát hàng không)</option>
                        <option value="Quảng Ninh">Quảng Ninh (Giao nhanh)</option>
                        <option value="Hải Dương">Hải Dương (Giao nhanh)</option>
                        <option value="Tỉnh khác">Tỉnh / Thành khác</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        Quận / Huyện / Phường
                      </label>
                      <input
                        type="text"
                        value={customer.district}
                        onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                        placeholder="Ví dụ: An Dương (P. An Phong) / Ngô Quyền"
                        className="w-full px-3.5 py-3 bg-white border border-slate-200 rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Địa chỉ chi tiết (Số nhà, tên đường, tòa nhà) <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="checkout-address-input"
                      type="text"
                      value={customer.address}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomer({ ...customer, address: val });
                        if (val.trim()) {
                          dismissMissingAddressNotice();
                          setFormErrors((prev) => {
                            if (!prev.address) return prev;
                            const { address: _removed, ...rest } = prev;
                            return rest;
                          });
                        }
                      }}
                      placeholder="Ví dụ: Lô CN7, KCN An Dương, P. An Phong..."
                      className={`w-full px-3.5 py-3 bg-white border rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 ${
                        formErrors.address
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-200 focus:ring-blue-600'
                      }`}
                    />
                    {formErrors.address && (
                      <p className="text-xs text-red-500 mt-1">{formErrors.address}</p>
                    )}
                  </div>

                  {/* Live Pre-Order Shipping Duration Estimate Box */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F172A]">
                        <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>Thời Gian Vận Chuyển Dự Kiến</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#0B1F3A] text-sky-200 text-xs font-mono font-bold">
                        {shippingEstimate.durationLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>
                          Tuyến giao: <strong className="text-[#0F172A]">{shippingEstimate.zoneLabel}</strong>
                          {customer.district ? ` (${customer.district})` : ''}
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5 sm:justify-end">
                        <Truck className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="font-semibold text-[#0F172A]">
                          {shippingEstimate.estimatedDateRange}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed border-t border-slate-200 pt-2">
                      <strong>{shippingEstimate.methodLabel}:</strong> {shippingEstimate.packagingNote}
                      {!shippingEstimate.hasProvidedDetailAddress && (
                        <span className="block mt-0.5 text-blue-700 font-medium">
                          * Nhập địa chỉ chi tiết phía trên để xác nhận chính xác lộ trình giao thiết bị trước khi đặt hàng.
                        </span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Ghi chú giao hàng & yêu cầu cấu hình
                    </label>
                    <textarea
                      rows={2}
                      value={customer.note}
                      onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                      placeholder="Ví dụ: Giao giờ hành chính, cài sẵn tên Wi-Fi Mesh Deco / Router trước khi giao..."
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  {/* Optional Company VAT Invoice Section */}
                  <div className="p-3.5 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-3">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={Boolean(customer.wantVatInvoice)}
                        onChange={(e) =>
                          setCustomer({ ...customer, wantVatInvoice: e.target.checked })
                        }
                        className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                        Xuất hóa đơn VAT công ty / doanh nghiệp (kèm trên hóa đơn điện tử sau đặt hàng)
                      </span>
                    </label>

                    {customer.wantVatInvoice && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Tên công ty / đơn vị
                          </label>
                          <input
                            type="text"
                            value={customer.companyName || ''}
                            onChange={(e) =>
                              setCustomer({ ...customer, companyName: e.target.value })
                            }
                            placeholder="Công ty TNHH..."
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Mã số thuế (MST)
                          </label>
                          <input
                            type="text"
                            value={customer.taxCode || ''}
                            onChange={(e) =>
                              setCustomer({ ...customer, taxCode: e.target.value })
                            }
                            placeholder="0201xxxxxx"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Địa chỉ ghi trên hóa đơn VAT
                          </label>
                          <input
                            type="text"
                            value={customer.companyAddress || ''}
                            onChange={(e) =>
                              setCustomer({ ...customer, companyAddress: e.target.value })
                            }
                            placeholder="Địa chỉ đăng ký kinh doanh của công ty..."
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: Payment Method */}
              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-[#0F172A] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-[11px] font-bold flex items-center justify-center font-mono">
                    2
                  </span>
                  <span>Phương Thức Thanh Toán Trực Tuyến</span>
                </h3>

                {/* Method Selector Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vnpay')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'vnpay'
                        ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] shadow-sm ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Landmark className="w-5 h-5 text-[#005BAA] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">VNPAY-QR</div>
                      <div className="text-[10px] text-slate-500">IPN HMAC-SHA512</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'vietqr'
                        ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] shadow-sm ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-blue-700 mb-2" />
                    <div>
                      <div className="text-xs font-semibold">VietQR 24/7</div>
                      <div className="text-[10px] text-slate-500">Quét mã ngân hàng</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'momo'
                        ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] shadow-sm ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#A50064] mb-2" />
                    <div>
                      <div className="text-xs font-semibold">Ví MoMo</div>
                      <div className="text-[10px] text-slate-500">IPN HMAC-SHA256</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] shadow-sm ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-sky-700 mb-2" />
                    <div>
                      <div className="text-xs font-semibold">Thẻ Quốc Tế</div>
                      <div className="text-[10px] text-slate-500">Visa / MasterCard</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer col-span-2 sm:col-span-1 ${
                      paymentMethod === 'cod'
                        ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] shadow-sm ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-blue-700 mb-2" />
                    <div>
                      <div className="text-xs font-semibold">COD Nhận Hàng</div>
                      <div className="text-[10px] text-slate-500">Kiểm tra rồi trả</div>
                    </div>
                  </button>
                </div>

                {/* Sub-view for Payment Details */}
                <div className="mt-4 p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-4">
                  {/* VNPay View */}
                  {paymentMethod === 'vnpay' && (
                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                      <div className="bg-white p-3 rounded-xl border border-blue-200 shadow-sm text-center shrink-0">
                        <img
                          src={vnpayQrUrl}
                          alt="Mã VNPAY-QR thanh toán tự động"
                          className="w-36 h-36 object-contain mx-auto"
                        />
                        <span className="text-[10px] text-[#005BAA] font-semibold block mt-1">
                          Quét bằng App Ngân hàng / VNPAY
                        </span>
                      </div>

                      <div className="flex-1 space-y-2 text-xs w-full">
                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Cổng thanh toán:</span>
                          <span className="font-bold text-[#005BAA]">VNPAY-QR / VNPAY IPN</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Mã tham chiếu (vnp_TxnRef):</span>
                          <span className="font-mono font-bold text-[#0F172A]">{intentOrderId}</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Số tiền thanh toán:</span>
                          <span className="font-mono font-bold text-blue-700 text-sm tabular-nums">
                            {formatVND(total)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500">Endpoint Webhook IPN:</span>
                          <span className="font-mono text-[11px] text-slate-600">/api/webhooks/vnpay</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* VietQR View */}
                  {paymentMethod === 'vietqr' && (
                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-center shrink-0">
                        <img
                          src={qrUrl}
                          alt="Mã VietQR thanh toán tự động"
                          className="w-36 h-36 object-contain mx-auto"
                        />
                        <span className="text-[10px] text-slate-500 block mt-1">Quét bằng ứng dụng ngân hàng</span>
                      </div>

                      <div className="flex-1 space-y-2 text-xs w-full">
                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Ngân hàng:</span>
                          <span className="font-semibold text-[#0F172A]">Vietcombank (VCB)</span>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Số tài khoản:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#0F172A]">
                            <span>1029384756</span>
                            <button
                              type="button"
                              onClick={() => handleCopy('1029384756', 'stk')}
                              className="text-blue-700 hover:opacity-80 p-0.5 cursor-pointer"
                            >
                              {copiedField === 'stk' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Chủ tài khoản:</span>
                          <span className="font-semibold text-[#0F172A]">CONG TY TNHH 3L TECH</span>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-500">Số tiền:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-blue-700 text-sm tabular-nums">
                            <span>{formatVND(total)}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(total.toString(), 'amount')}
                              className="text-blue-700 hover:opacity-80 p-0.5 cursor-pointer"
                            >
                              {copiedField === 'amount' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500">Nội dung CK:</span>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#0F172A]">
                            <span>{orderTransferCode}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(orderTransferCode, 'memo')}
                              className="text-blue-700 hover:opacity-80 p-0.5 cursor-pointer"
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
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=momo%3A%2F%2Fpay%3Fphone%3D0908889999%26amount%3D${total}%26note%3D${intentOrderId}`}
                          alt="QR Code MoMo"
                          className="w-36 h-36 object-contain mx-auto"
                        />
                        <span className="text-[10px] text-[#A50064] font-medium block mt-1">Mã QR Ví MoMo Merchant</span>
                      </div>
                      <div className="text-xs text-slate-600 space-y-2 flex-1">
                        <p className="font-semibold text-[#0F172A]">
                          Mở ứng dụng MoMo trên điện thoại và quét mã QR để thanh toán.
                        </p>
                        <div className="space-y-1 bg-white p-2.5 rounded-lg border border-slate-200">
                          <div className="flex justify-between">
                            <span>Mã đơn MoMo:</span>
                            <strong className="font-mono text-[#0F172A]">{intentOrderId}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Webhook IPN v2:</span>
                            <span className="font-mono text-[11px] text-slate-600">/api/webhooks/momo</span>
                          </div>
                        </div>
                        <p>
                          Hệ thống tự động đối soát chữ ký HMAC-SHA256 từ MoMo IPN và cập nhật trạng thái thanh toán tức thì.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Live Webhook Listener & Sandbox Verification Strip */}
                  {(paymentMethod === 'vnpay' ||
                    paymentMethod === 'vietqr' ||
                    paymentMethod === 'momo') && (
                    <div
                      className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
                        webhookStatus.verified
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-white border-blue-200 text-slate-700'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-2 min-w-0">
                        {webhookStatus.verified ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
                        ) : (
                          <Webhook className="w-4 h-4 text-blue-700 shrink-0 mt-0.5 sm:mt-0" />
                        )}
                        <div className="min-w-0">
                          {webhookStatus.verified ? (
                            <>
                              <div className="font-bold text-emerald-800">
                                Đã xác thực Webhook {webhookStatus.gateway?.toUpperCase()} thành công!
                              </div>
                              <div className="text-[11px] text-emerald-700 font-mono truncate">
                                Mã GD: {webhookStatus.transactionId} · Đơn {intentOrderId}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="font-semibold text-[#0F172A]">
                                Đang lắng nghe Webhook {paymentMethod.toUpperCase()} cho đơn {intentOrderId}...
                              </div>
                              <div className="text-[11px] text-slate-500">
                                Tự động cập nhật ngay khi cổng thanh toán gửi tín hiệu IPN hợp lệ.
                              </div>
                            </>
                          )}
                          {webhookStatus.error && (
                            <div className="text-[11px] text-red-600 mt-0.5">{webhookStatus.error}</div>
                          )}
                        </div>
                      </div>

                      {!webhookStatus.verified && (
                        <button
                          type="button"
                          onClick={() => handleTriggerSandboxWebhook(paymentMethod)}
                          disabled={webhookStatus.testing}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white font-semibold text-[11px] transition-colors cursor-pointer shrink-0"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${webhookStatus.testing ? 'animate-spin' : ''}`}
                          />
                          <span>
                            {webhookStatus.testing
                              ? 'Đang xác thực...'
                              : 'Kiểm thử Webhook (Sandbox)'}
                          </span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Card View */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        {formErrors.cardNumber && (
                          <p className="text-[11px] text-red-500 mt-0.5">{formErrors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Tên in trên thẻ (không dấu)
                          </label>
                          <input
                            type="text"
                            value={cardData.holder}
                            onChange={(e) => setCardData({ ...cardData, holder: e.target.value.toUpperCase() })}
                            placeholder="NGUYEN VAN AN"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono uppercase text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Hạn thẻ</label>
                            <input
                              type="text"
                              value={cardData.expiry}
                              onChange={(e) => setCardData({ ...cardData, expiry: e.target.value.slice(0, 5) })}
                              placeholder="12/28"
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-[#0F172A] text-center focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">CVV</label>
                            <input
                              type="password"
                              value={cardData.cvv}
                              onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.slice(0, 4) })}
                              placeholder="•••"
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-[#0F172A] text-center focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COD View */}
                  {paymentMethod === 'cod' && (
                    <div className="text-xs text-slate-600 space-y-1.5">
                      <div className="font-semibold text-[#0F172A] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-blue-600" />
                        <span>Thanh toán tiền mặt cho nhân viên giao hàng sau khi mở hộp đồng kiểm</span>
                      </div>
                      <p>
                        Quý khách được kiểm tra nguyên seal hộp TP-Link, đối chiếu số Serial chính hãng và kiểm tra nguồn cơ bản trước khi thanh toán. Nếu không đúng cam kết chính hãng, quý khách có quyền từ chối nhận mà không mất phí.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary Sidebar (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="bg-[#F4F7FB] rounded-xl p-4 sm:p-5 border border-slate-200 space-y-4">
                <h3 className="text-sm font-semibold text-[#0F172A] uppercase tracking-wider">
                  Đơn Hàng ({items.length} thiết bị)
                </h3>

                {/* Items Preview List */}
                <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1 divide-y divide-slate-200/70">
                  {items.map((item) => (
                    <div key={item.id} className="pt-2 first:pt-0 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0">
                        <img
                          src={getSafeImageUrl(item.product.image)}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={handleImageError}
                        />
                      </div>
                      <div className="flex-1 min-w-0 text-xs">
                        <div className="font-semibold text-[#0F172A] truncate">{item.product.name}</div>
                        <div className="text-[11px] text-slate-500">
                          SL: {item.quantity} {item.selectedPotVariant && `· ${item.selectedPotVariant.name}`}
                        </div>
                      </div>
                      <div className="text-xs font-mono font-bold text-[#0F172A] tabular-nums">
                        {formatVND(
                          (item.product.price + (item.selectedPotVariant?.extraPrice || 0)) * item.quantity
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Calculation Summary */}
                <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính</span>
                    <span className="font-mono text-[#0F172A] tabular-nums">{formatVND(subtotal)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Ưu đãi voucher</span>
                      <span className="font-mono tabular-nums">-{formatVND(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-600">
                    <span>Đóng gói chống sốc & ESD</span>
                    <span className="font-mono tabular-nums">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-700 font-semibold">Miễn phí</span>
                      ) : (
                        formatVND(shippingFee)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-bold text-[#0F172A] pt-2 border-t border-slate-200">
                    <span>Tổng cộng</span>
                    <span className="font-mono text-[#0F172A] text-lg tabular-nums">
                      {formatVND(total)}
                    </span>
                  </div>
                </div>

                {/* Pre-Order Delivery Time Summary Card */}
                <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2 font-semibold text-[#0F172A]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      Thời gian vận chuyển
                    </span>
                    <span className="font-mono font-bold text-blue-700">
                      {shippingEstimate.durationLabel}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 flex items-center justify-between gap-2">
                    <span>{shippingEstimate.zoneLabel}</span>
                    <span className="font-medium text-[#0F172A]">{shippingEstimate.estimatedDateRange}</span>
                  </div>
                </div>

                {/* Trust guarantee bullets */}
                <div className="pt-2 text-[11px] text-slate-600 space-y-1 border-t border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Bảo hành chính hãng 24–36 tháng · Đổi mới 15 ngày</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Bọc túi chống tĩnh điện ESD + xốp EPE & bảo hiểm 100%</span>
                  </div>
                </div>
              </div>

              {/* Submit Order CTA */}
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-5 bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-sky-300 rounded-full animate-spin" />
                      <span>Đang Xử Lý Đơn Hàng...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span>Xác Nhận Đặt Hàng ({formatVND(total)})</span>
                      <ChevronRight className="w-5 h-5 text-sky-200" />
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
