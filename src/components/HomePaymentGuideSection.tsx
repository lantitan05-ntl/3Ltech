import React, { useState } from 'react';
import { Smartphone, Landmark, CreditCard, Truck, Copy, Check } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { MERCHANT_INFO, getMoMoQrMeta, getAgribankQrMeta } from '../utils/paymentQr';

export const HomePaymentGuideSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const momoQr = getMoMoQrMeta({ orderId: '3LTECH' });
  const agribankQr = getAgribankQrMeta({ orderId: '3LTECH' });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="thanh-toan" className="py-12 bg-[#F4F7FB] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-blue-700 uppercase mb-1">
              Thanh toán thuận tiện
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A]">
              Hỗ trợ MoMo, Agribank, Thẻ Quốc Tế &amp; COD
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
            Mã QR riêng cho từng phương thức thanh toán, quét trực tiếp bằng điện thoại hoặc kiểm tra hàng rồi thanh toán (COD).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Two Separate Scannable QR Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* MoMo QR */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center text-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A50064]">
                <Smartphone className="w-4 h-4" />
                <span>Ví MoMo</span>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                <QRCodeSVG
                  value={momoQr.value}
                  size={112}
                  level="M"
                  marginSize={2}
                  fgColor="#111827"
                  bgColor="#FFFFFF"
                />
              </div>
              <div className="text-[11px] text-slate-600 space-y-0.5">
                <div className="font-semibold text-[#0F172A]">{MERCHANT_INFO.merchantShortName}</div>
                <div className="font-mono text-slate-500">{momoQr.receiverLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(MERCHANT_INFO.hotline, 'hotline')}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline cursor-pointer"
              >
                {copiedField === 'hotline' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Đã chép Hotline</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Hotline {MERCHANT_INFO.hotline}</span>
                  </>
                )}
              </button>
            </div>

            {/* Agribank QR */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center text-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#AE1C3F]">
                <Landmark className="w-4 h-4" />
                <span>Agribank QR</span>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                <QRCodeSVG
                  value={agribankQr.value}
                  size={112}
                  level="M"
                  marginSize={2}
                  fgColor="#111827"
                  bgColor="#FFFFFF"
                />
              </div>
              <div className="text-[11px] text-slate-600 space-y-0.5">
                <div className="font-semibold text-[#0F172A]">{agribankQr.accountName}</div>
                <div className="font-mono text-slate-500">{agribankQr.accountLabel}</div>
              </div>
              <span className="text-[11px] text-slate-500">Napas 247 · QR Pay</span>
            </div>
          </div>

          {/* Payment Convenience Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-pink-50 text-[#A50064] flex items-center justify-center mb-2">
                <Smartphone className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Quét mã Ví MoMo
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mã QR được tạo riêng theo từng đơn hàng với số tiền và mã tham chiếu rõ ràng.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#AE1C3F] flex items-center justify-center mb-2">
                <Landmark className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Chuyển khoản Agribank
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hỗ trợ thẻ ATM nội địa Agribank và QR Pay 24/7 theo từng mã đơn hàng.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-2">
                <CreditCard className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Thẻ Quốc Tế
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Chấp nhận Visa, MasterCard và thẻ ghi nợ quốc tế bảo mật SSL 256-bit.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-2">
                <Truck className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Nhận hàng trả tiền (COD)
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Đồng kiểm tem niêm phong, số Serial chính hãng và kiểm tra thiết bị trước khi trả tiền.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
