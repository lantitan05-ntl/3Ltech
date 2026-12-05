import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Wifi, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/plants';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCareGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenCareGuide }) => {
  return (
    <section className="relative overflow-hidden bg-[#07162E] text-white py-5 sm:py-6 lg:py-7 border-b border-blue-900/60 min-h-[175px] sm:min-h-[195px] lg:min-h-[215px] flex items-center">
      {/* Background Image with Ocean Blue Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Không gian Showroom thiết bị mạng, truyền thông và điện tử 3L Tech"
          className="w-full h-full object-cover object-center scale-102 transform transition-transform duration-1000 ease-out"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162E]/95 via-[#0B234A]/85 to-[#1D4ED8]/45 sm:to-[#1D4ED8]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07162E] via-transparent to-[#07162E]/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Main Title & Description */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-500/20 backdrop-blur-md border border-sky-300/30 text-sky-200 text-[11px] sm:text-xs font-semibold tracking-wide uppercase mb-1.5 shadow-xs">
              <Wifi className="w-3.5 h-3.5 text-sky-400" />
              <span>Thiết Bị Mạng, An Ninh & Nhà Thông Minh Chính Hãng</span>
            </div>

            <h1 className="text-base sm:text-xl lg:text-2xl font-serif font-bold text-white leading-snug tracking-tight mb-1 drop-shadow-sm">
              Hạ tầng Wi-Fi 7 / Mesh tốc độ cao, Switch ổn định & Hệ sinh thái Smart Home chuẩn hãng
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed line-clamp-1 sm:line-clamp-2 max-w-2xl font-light">
              Showroom phân phối chính hãng tại Lô CN7, KCN An Dương, TP Hải Phòng: Router Wi-Fi, Wi-Fi Mesh Deco, 4G/5G, Kích sóng, Switch, Camera Tapo, Khóa cửa thông minh, Đèn & Thiết bị Smart Home. Đầy đủ CO/CQ, bảo hành 24–36 tháng.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm border border-sky-300/30 transition-all active:scale-98 cursor-pointer whitespace-nowrap group"
            >
              <span>Xem Sản Phẩm</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onOpenCareGuide}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm rounded-xl border border-white/25 backdrop-blur-md transition-all active:scale-98 cursor-pointer whitespace-nowrap"
            >
              <span>Cẩm Nang Hạ Tầng</span>
            </button>
          </div>
        </div>

        {/* Slim 4-Badge Micro Trust Bar */}
        <div className="mt-3.5 pt-2.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-2 text-white">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="text-[11px] sm:text-xs text-blue-100 truncate">Bảo hành chính hãng 24–36 tháng</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Truck className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="text-[11px] sm:text-xs text-blue-100 truncate">Đóng thùng chống sốc & ESD</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Wifi className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="text-[11px] sm:text-xs text-blue-100 truncate">Hỗ trợ cấu hình Deco Mesh · Switch · Tapo</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Award className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="text-[11px] sm:text-xs text-blue-100 truncate">Đánh giá 4.9/5★ (3.100+ Doanh nghiệp)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
