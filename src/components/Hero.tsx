import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Wifi, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/plants';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCareGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenCareGuide }) => {
  return (
    <section className="relative overflow-hidden bg-[#07162E] text-white py-7 sm:py-9 lg:py-10 border-b border-blue-900/60 flex items-center">
      {/* Full-Bleed Background Image with Ocean Blue Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Không gian Showroom thiết bị mạng, truyền thông và điện tử 3L Tech"
          className="w-full h-full object-cover object-center"
          loading="eager"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallbackApplied) {
              img.dataset.fallbackApplied = 'true';
              img.src = '/images/hero_network_datacenter_1796397185857.jpg';
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162E]/95 via-[#0B234A]/85 to-[#1D4ED8]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07162E]/90 via-transparent to-[#07162E]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Concise Headline & Subtitle */}
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-sky-300 uppercase">
              Thiết bị mạng &amp; Smart Home chính hãng
            </p>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white leading-tight tracking-tight text-balance">
              Hạ tầng Wi-Fi 7, Mesh &amp; Smart Home
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed">
              Showroom 3L Tech Hải Phòng · Đầy đủ CO/CQ, bảo hành 24–36 tháng.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm border border-sky-300/25 transition-colors cursor-pointer whitespace-nowrap group"
            >
              <span>Xem sản phẩm</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onOpenCareGuide}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm rounded-xl border border-white/25 backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Cẩm nang</span>
            </button>
          </div>
        </div>

        {/* Clean 4-Item Trust Strip */}
        <div className="mt-5 pt-3.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-blue-100/90">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
            <span className="text-xs truncate">Bảo hành 24–36 tháng</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Truck className="w-4 h-4 text-sky-300 shrink-0" />
            <span className="text-xs truncate">Đóng gói ESD</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Wifi className="w-4 h-4 text-sky-300 shrink-0" />
            <span className="text-xs truncate">Hỗ trợ cài đặt</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Award className="w-4 h-4 text-sky-300 shrink-0" />
            <span className="text-xs truncate">4.9/5 · 3.100+ khách</span>
          </div>
        </div>
      </div>
    </section>
  );
};
