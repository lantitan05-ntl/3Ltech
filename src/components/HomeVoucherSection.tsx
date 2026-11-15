import React, { useState } from 'react';
import { Tag, Copy, Check, Sparkles, ArrowRight } from 'lucide-react';
import { AVAILABLE_COUPONS } from '../data/plants';
import { useCart } from '../context/CartContext';
import { formatVND } from '../utils/format';

export const HomeVoucherSection: React.FC = () => {
  const { applyCoupon, openCart } = useCart();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [appliedFeedback, setAppliedFeedback] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleApplyNow = (code: string) => {
    const res = applyCoupon(code);
    if (res.success) {
      setAppliedFeedback(`Đã kích hoạt mã ${code} cho giỏ hàng!`);
      setTimeout(() => {
        setAppliedFeedback(null);
        openCart();
      }, 700);
    } else {
      setAppliedFeedback(res.message);
      setTimeout(() => setAppliedFeedback(null), 3000);
    }
  };

  return (
    <section id="uu-dai" className="py-16 bg-[#F8F9F7] border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
              Đặc Quyền Khách Hàng
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719]">
              Kho Mã Giảm Giá & Miễn Phí Vận Chuyển
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#546857] max-w-sm">
            Áp dụng trực tiếp tại giỏ hàng để nhận ưu đãi thanh toán cho các tác phẩm cây cảnh & bonsai.
          </p>
        </div>

        {appliedFeedback && (
          <div className="mb-6 p-3.5 bg-[#EAF2EB] text-[#24522B] border border-[#2B402E]/20 rounded-xl text-xs font-semibold flex items-center justify-between animate-in fade-in">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2E6B36]" />
              <span>{appliedFeedback}</span>
            </span>
            <button
              onClick={openCart}
              className="text-xs underline text-[#1C3A21] font-bold"
            >
              Mở giỏ hàng
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AVAILABLE_COUPONS.map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white rounded-2xl p-6 border border-[#2B402E]/15 hover:border-[#2B402E]/35 hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group"
            >
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-[#EEF3ED] opacity-60 group-hover:scale-120 transition-transform pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#35613A] font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Mã ưu đãi chính thức</span>
                  </div>
                  {coupon.discountPercent && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#EAF1EB] text-[#234F2A]">
                      Giảm {coupon.discountPercent}%
                    </span>
                  )}
                  {coupon.discountAmount && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#EAF1EB] text-[#234F2A]">
                      -{formatVND(coupon.discountAmount)}
                    </span>
                  )}
                </div>

                <div className="p-3 bg-[#F8F9F7] rounded-xl border border-dashed border-[#2B402E]/25 flex items-center justify-between mb-3">
                  <span className="font-mono font-extrabold text-base sm:text-lg text-[#162C19] tracking-wider">
                    {coupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className="p-1.5 rounded-lg text-[#3B6541] hover:bg-white hover:shadow-xs transition-colors cursor-pointer"
                    title="Sao chép mã"
                  >
                    {copiedCode === coupon.code ? (
                      <Check className="w-4 h-4 text-[#2E6B36]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#485E4C] leading-relaxed mb-2">
                  {coupon.description}
                </p>

                {coupon.minOrder && (
                  <span className="text-xs text-[#718874] block">
                    Đơn tối thiểu: <strong className="font-mono">{formatVND(coupon.minOrder)}</strong>
                  </span>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-[#2B402E]/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleCopy(coupon.code)}
                  className="text-xs sm:text-sm text-[#526D56] hover:text-[#182C1C] transition-colors cursor-pointer"
                >
                  {copiedCode === coupon.code ? 'Đã sao chép!' : 'Sao chép mã'}
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyNow(coupon.code)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1B321F] hover:bg-[#28482E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-all active:scale-98 cursor-pointer"
                >
                  <span>Áp Dụng Ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
