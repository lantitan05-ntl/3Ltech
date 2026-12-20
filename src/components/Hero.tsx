import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Wifi, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/plants';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCareGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenCareGuide }) => {
  return (
    <section className="bg-white border-b border-slate-200/80 py-5 sm:py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#07162E] text-white rounded-2xl overflow-hidden border border-blue-900/40 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-7 lg:p-8">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-3.5">
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-sky-300 uppercase">
                Showroom Thiết Bị Mạng &amp; Smart Home · Hải Phòng
              </p>

              <h1 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-white leading-[1.2] tracking-tight text-balance">
                Hạ tầng Wi-Fi 7, Mesh &amp; Smart Home chính hãng
              </h1>

              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed max-w-lg">
                Router Wi-Fi, Deco Mesh, Switch PoE+, Camera Tapo, thiết bị nhà thông minh và SmartPhone đầy đủ CO/CQ, bảo hành 24–36 tháng.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  onClick={onExploreClick}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer group"
                >
                  <span>Xem sản phẩm</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  onClick={onOpenCareGuide}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-white/10 hover:bg-white/18 text-white font-medium text-xs sm:text-sm rounded-xl border border-white/20 transition-colors cursor-pointer"
                >
                  <span>Cẩm nang kỹ thuật</span>
                </button>
              </div>
            </div>

            {/* Right Compact Framed Image */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full lg:max-w-[360px] h-40 sm:h-48 lg:h-48 rounded-xl overflow-hidden border border-white/15 bg-[#0B234A] shrink-0">
                <img
                  src={HERO_IMAGE}
                  alt="Showroom thiết bị mạng, an ninh và Smart Home 3L Tech"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Slim Unboxed Trust Strip */}
          <div className="px-5 sm:px-7 lg:px-8 py-3 bg-[#0B1F3A]/80 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2 text-blue-100/85 text-xs">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="truncate">Bảo hành 24–36 tháng</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="truncate">Đóng gói chống sốc ESD</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="truncate">Hỗ trợ cài đặt miễn phí</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="truncate">4.9/5 từ 3.100+ khách hàng</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
