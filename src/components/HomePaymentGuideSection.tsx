import React, { useState } from 'react';
import { QrCode, Smartphone, CreditCard, Truck, Copy, Check, Lock } from 'lucide-react';

export const HomePaymentGuideSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="thanh-toan" className="py-16 bg-[#F4F7FB] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase block mb-1">
              Thanh Toán Thông Minh
            </span>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A]">
              Cổng Thanh Toán Trực Tuyến & An Toàn 100%
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
            Hỗ trợ đa dạng phương thức thanh toán tức thì qua mã VietQR, ví điện tử hoặc kiểm tra thiết bị mạng, điện tử rồi thanh toán (COD).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* VietQR Live Visual Card */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-blue-700" />
                <span className="font-semibold text-xs text-[#0F172A]">Thanh Toán Nhanh VietQR 24/7</span>
              </div>
              <span className="text-[10px] text-blue-800 font-mono font-bold bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                Khớp Lệnh Tức Thì
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <div className="bg-[#F4F7FB] p-3 rounded-xl border border-slate-200 text-center shrink-0">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=vietqr%3A%2F%2Fpay%3Fbank%3DVCB%26acc%3D1029384756%26amount%3D1000000%26memo%3D3LTECH"
                  alt="Mã VietQR 3L Tech"
                  className="w-32 h-32 object-contain mx-auto"
                />
                <span className="text-[10px] text-slate-500 block mt-1">Quét bằng mọi App Ngân Hàng</span>
              </div>

              <div className="flex-1 space-y-2 text-xs w-full">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Ngân hàng:</span>
                  <strong className="text-[#0F172A]">Vietcombank (VCB)</strong>
                </div>

                <div className="flex justify-between items-center py-1 border-b border-slate-100">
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

                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Chủ tài khoản:</span>
                  <span className="font-semibold text-[#0F172A] text-[11px]">CONG TY TNHH 3L TECH</span>
                </div>

                <div className="text-[11px] text-blue-800 bg-blue-50 border border-blue-200 p-2 rounded-lg flex items-center gap-1.5 font-medium">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Nội dung chuyển khoản tự động sinh theo từng đơn hàng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Convenience Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-2.5">
                <QrCode className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                VietQR Chuyển Khoản Tự Động
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mở ứng dụng ngân hàng bất kỳ (Vietcombank, MB, Techcombank, BIDV...), quét mã trong 3 giây. Số tiền và nội dung đơn hàng được điền tự động 100%.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-pink-50 text-[#A50064] flex items-center justify-center mb-2.5">
                <Smartphone className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Ví Điện Tử MoMo & ZaloPay
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thanh toán 1 chạm qua ứng dụng ví điện tử MoMo an toàn, nhận thông báo xác nhận đơn hàng tức thì trên điện thoại di động.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-2.5">
                <CreditCard className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Thẻ Quốc Tế & Thẻ ATM Nội Địa
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Chấp nhận thẻ Visa, MasterCard, JCB và Napas với chuẩn bảo mật mã hóa giao dịch SSL 256-bit chuẩn ngân hàng.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-2.5">
                <Truck className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#0F172A] mb-1">
                Kiểm Tra Thiết Bị Rồi Trả Tiền (COD)
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Giao hàng tận nơi, khách hàng mở hộp đồng kiểm tem niêm phong, kiểm tra Serial chính hãng và cấp nguồn test thiết bị trước khi thanh toán.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
