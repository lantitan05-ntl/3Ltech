import React, { useState } from 'react';
import { Tag, Copy, Check, ArrowRight } from 'lucide-react';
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
    <section id="uu-dai" className="py-16 bg-[#F4F7FB] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
              Đặc Quyền Khách Hàng 3L Tech
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Kho Mã Giảm Giá & Miễn Phí Vận Chuyển
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-sm">
            Áp dụng trực tiếp tại giỏ hàng để nhận ưu đãi cho Router Wi-Fi, Wi-Fi Mesh Deco, Thiết bị phát 4G, Bộ mở rộng sóng, Switch & Camera Tapo chính hãng TP-Link.
          </p>
        </div>

        {appliedFeedback && (
          <div className="mb-6 p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold flex items-center justify-between animate-in fade-in">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-700" />
              <span>{appliedFeedback}</span>
            </span>
            <button
              onClick={openCart}
              className="text-xs underline text-[#0F172A] font-bold cursor-pointer"
            >
              Mở giỏ hàng
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AVAILABLE_COUPONS.map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group"
            >
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-blue-50 opacity-80 group-hover:scale-120 transition-transform pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-blue-700 font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Mã ưu đãi chính thức</span>
                  </div>
                  {coupon.discountPercent && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-blue-50 text-blue-800 border border-blue-200">
                      Giảm {coupon.discountPercent}%
                    </span>
                  )}
                  {coupon.discountAmount && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-blue-50 text-blue-800 border border-blue-200">
                      -{formatVND(coupon.discountAmount)}
                    </span>
                  )}
                </div>

                <div className="p-3 bg-[#F4F7FB] rounded-xl border border-dashed border-blue-200 flex items-center justify-between mb-3">
                  <span className="font-mono font-extrabold text-base sm:text-lg text-[#0B1F3A] tracking-wider">
                    {coupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className="p-1.5 rounded-lg text-blue-700 hover:bg-white hover:shadow-xs transition-colors cursor-pointer"
                    title="Sao chép mã"
                  >
                    {copiedCode === coupon.code ? (
                      <Check className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                  {coupon.description}
                </p>

                {coupon.minOrder && (
                  <span className="text-xs text-slate-500 block">
                    Đơn tối thiểu: <strong className="font-mono text-[#0F172A]">{formatVND(coupon.minOrder)}</strong>
                  </span>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleCopy(coupon.code)}
                  className="text-xs sm:text-sm text-slate-500 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  {copiedCode === coupon.code ? 'Đã sao chép!' : 'Sao chép mã'}
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyNow(coupon.code)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-all active:scale-98 cursor-pointer"
                >
                  <span>Áp Dụng Ngay</span>
                  <ArrowRight className="w-4 h-4 text-sky-200" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
