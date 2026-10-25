import React, { useState } from 'react';
import { QrCode, Smartphone, CreditCard, Truck, Copy, Check, ShieldCheck, Lock } from 'lucide-react';

export const HomePaymentGuideSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="thanh-toan" className="py-16 bg-[#F8F9F7] border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
              Thanh Toán Thông Minh
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#162719]">
              Cổng Thanh Toán Trực Tuyến & An Toàn 100%
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#546857] max-w-sm">
            Hỗ trợ đa dạng phương thức thanh toán tức thì qua mã VietQR, ví điện tử hoặc kiểm tra cây rồi thanh toán (COD).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* VietQR Live Visual Card */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#2B402E]/15 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#2B402E]/10 mb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#2C5F35]" />
                <span className="font-semibold text-xs text-[#182C1C]">Thanh Toán Nhanh VietQR 24/7</span>
              </div>
              <span className="text-[10px] text-[#2C5F35] font-mono font-bold bg-[#EBF2EC] px-2 py-0.5 rounded">
                Khớp Lệnh Tức Thì
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <div className="bg-[#FAFBF9] p-3 rounded-xl border border-[#2B402E]/15 text-center shrink-0">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=vietqr%3A%2F%2Fpay%3Fbank%3DVCB%26acc%3D1029384756%26amount%3D1000000%26memo%3D3LGARDEN"
                  alt="Mã VietQR 3L Garden"
                  className="w-32 h-32 object-contain mx-auto"
                />
                <span className="text-[10px] text-[#56715A] block mt-1">Quét bằng mọi App Ngân Hàng</span>
              </div>

              <div className="flex-1 space-y-2 text-xs w-full">
                <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                  <span className="text-[#627A66]">Ngân hàng:</span>
                  <strong className="text-[#182C1C]">Vietcombank (VCB)</strong>
                </div>

                <div className="flex justify-between items-center py-1 border-b border-[#2B402E]/10">
                  <span className="text-[#627A66]">Số tài khoản:</span>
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
                  <span className="text-[#627A66]">Chủ tài khoản:</span>
                  <span className="font-semibold text-[#182C1C] text-[11px]">CONG TY TNHH 3L GARDEN</span>
                </div>

                <div className="text-[11px] text-[#2F6138] bg-[#EEF4EF] p-2 rounded-lg flex items-center gap-1.5 font-medium">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Nội dung chuyển khoản tự động sinh theo từng đơn hàng</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Pillars of Payment Convenience */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-[#2B402E]/15">
              <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#2C5F35] flex items-center justify-center mb-2.5">
                <QrCode className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#182C1C] mb-1">
                VietQR Chuyển Khoản Tự Động
              </h4>
              <p className="text-xs text-[#526856] leading-relaxed">
                Mở ứng dụng ngân hàng bất kỳ (Vietcombank, MB, Techcombank, BIDV...), quét mã trong 3 giây. Số tiền và nội dung đơn hàng được điền tự động 100%.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#2B402E]/15">
              <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#A50064] flex items-center justify-center mb-2.5">
                <Smartphone className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#182C1C] mb-1">
                Ví Điện Tử MoMo & ZaloPay
              </h4>
              <p className="text-xs text-[#526856] leading-relaxed">
                Thanh toán 1 chạm qua ứng dụng ví điện tử MoMo an toàn, nhận thông báo xác nhận đơn hàng tức thì trên điện thoại di động.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#2B402E]/15">
              <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#255280] flex items-center justify-center mb-2.5">
                <CreditCard className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#182C1C] mb-1">
                Thẻ Quốc Tế & Thẻ ATM Nội Địa
              </h4>
              <p className="text-xs text-[#526856] leading-relaxed">
                Chấp nhận thẻ Visa, MasterCard, JCB và Napas với chuẩn bảo mật mã hóa giao dịch SSL 256-bit chuẩn ngân hàng.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#2B402E]/15">
              <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#6D5A2B] flex items-center justify-center mb-2.5">
                <Truck className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold text-[#182C1C] mb-1">
                Kiểm Tra Cây Rồi Trả Tiền (COD)
              </h4>
              <p className="text-xs text-[#526856] leading-relaxed">
                Giao hàng tận nơi, khách hàng mở thùng gỗ kiểm tra lá xanh, bầu đất ẩm và chậu gốm lành lặn rồi mới thanh toán tiền mặt cho nhân viên.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
