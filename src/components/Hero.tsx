import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/plants';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCareGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenCareGuide }) => {
  return (
    <section className="relative overflow-hidden bg-[#0C1A0F] text-white py-4 sm:py-5 lg:py-6 border-b border-[#2A3B2C]/30 min-h-[160px] sm:min-h-[180px] lg:min-h-[200px] flex items-center">
      {/* Background Image with Rich Botanical Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Không gian vườn cây cảnh và bonsai 3L Garden"
          className="w-full h-full object-cover object-center scale-102 transform transition-transform duration-1000 ease-out"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07130A]/95 via-[#0B1E10]/85 to-[#0E2314]/65 sm:to-[#0E2314]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07130A] via-transparent to-[#07130A]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
          {/* Main Title & Description */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#A7F3D0] text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase mb-1.5 shadow-xs">
              <Sparkles className="w-2.5 h-2.5 text-[#6EE7B7]" />
              <span>Vườn Cây Cảnh & Bonsai Thuần Khí Hậu 3L Garden</span>
            </div>

            <h1 className="text-xs sm:text-base lg:text-lg font-serif font-bold text-white leading-snug tracking-tight mb-1 drop-shadow-sm">
              Đưa thiên nhiên tĩnh tại và vượng khí vào không gian sống
            </h1>

            <p className="text-[11px] sm:text-xs text-emerald-100/85 leading-relaxed line-clamp-1 sm:line-clamp-2 max-w-2xl font-light">
              Mỗi tác phẩm đều được dưỡng rễ khỏe mạnh từ 6 đến 24 tháng trong chậu gốm sa sành thủ công, sẵn sàng thanh lọc không khí và trường tồn cùng gia đình bạn.
            </p>
          </div>

          {/* Action Buttons & Fast Stats */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#2E683E] hover:bg-[#387D4B] text-white font-semibold text-xs rounded-lg shadow-sm border border-emerald-400/25 transition-all active:scale-98 cursor-pointer whitespace-nowrap group"
            >
              <span>Xem Bộ Sưu Tập</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={onOpenCareGuide}
              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-lg border border-white/25 backdrop-blur-md transition-all active:scale-98 cursor-pointer whitespace-nowrap"
            >
              <span>Sổ Tay Chăm Cây</span>
            </button>
          </div>
        </div>

        {/* Slim 4-Badge Micro Trust Bar */}
        <div className="mt-3 pt-2.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-2 text-white">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] text-emerald-100/90 truncate">Bảo hành 30 ngày 1-1</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] text-emerald-100/90 truncate">Đóng gói khung gỗ chống dập</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] text-emerald-100/90 truncate">Giá thể dinh dưỡng hữu cơ</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] text-emerald-100/90 truncate">Đánh giá 4.9/5★ (2.400+ gia chủ)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
