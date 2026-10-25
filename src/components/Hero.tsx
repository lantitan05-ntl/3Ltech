import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/plants';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCareGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenCareGuide }) => {
  return (
    <section className="relative overflow-hidden bg-[#0C1A0F] text-white pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20 border-b border-[#2A3B2C]/30 min-h-[580px] lg:min-h-[640px] flex items-center">
      {/* Grand Full-Bleed Background Image at the Top of the Page */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Không gian vườn cây cảnh và bonsai 3L Garden"
          className="w-full h-full object-cover object-center scale-102 transform transition-transform duration-1000 ease-out"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Layered Botanical Gradients for Maximum Legibility & Atmospheric Depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07130A]/96 via-[#0B1E10]/85 to-[#0E2314]/65 sm:to-[#0E2314]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07130A] via-[#07130A]/30 to-[#07130A]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#A7F3D0] text-xs font-semibold tracking-wide uppercase mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#6EE7B7]" />
              <span>Tuyển Chọn Cây Cảnh & Bonsai Thuần Khí Hậu</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.15] tracking-tight mb-5 drop-shadow-md [text-wrap:balance]">
              Đưa thiên nhiên tĩnh tại và vượng khí vào không gian sống
            </h1>

            {/* Subheading / Description */}
            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed mb-8 max-w-2xl font-light drop-shadow-sm">
              Mỗi tác phẩm tại 3L Garden đều được dưỡng rễ khỏe mạnh từ 6 đến 24 tháng trong chậu gốm sa sành thủ công, sẵn sàng thanh lọc không khí và sinh trưởng bền vững trong ngôi nhà bạn.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2E683E] hover:bg-[#387D4B] text-white font-semibold text-sm rounded-xl shadow-lg shadow-black/30 border border-emerald-400/25 transition-all active:scale-98 cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <span>Khám Phá Bộ Sưu Tập</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenCareGuide}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium text-sm rounded-xl border border-white/25 backdrop-blur-md transition-all active:scale-98 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Xem Sổ Tay Chăm Sóc Cây</span>
              </button>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums drop-shadow">100%</div>
                <div className="text-xs sm:text-sm text-emerald-200/80 mt-0.5 font-light">Thuần khí hậu nhiệt đới</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums drop-shadow">30 Ngày</div>
                <div className="text-xs sm:text-sm text-emerald-200/80 mt-0.5 font-light">Bảo hành sống khỏe 1-1</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums drop-shadow">4.9/5★</div>
                <div className="text-xs sm:text-sm text-emerald-200/80 mt-0.5 font-light">Đánh giá 2.400+ gia chủ</div>
              </div>
            </div>
          </div>

          {/* Right Floating Showcase Feature */}
          <div className="lg:col-span-5 hidden lg:flex flex-col justify-end items-end">
            <div className="bg-black/45 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white max-w-sm shadow-2xl hover:border-white/30 transition-all duration-300">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Vườn Ươm & Không Gian Mẫu 3L Garden
              </div>
              <p className="text-sm font-serif italic text-white/95 leading-relaxed mb-4">
                "Mỗi chậu cây là một khoảng lặng xanh mát, gửi gắm tinh hoa tạo tác wabi-sabi giữa nhịp sống đô thị hiện đại."
              </p>
              <div className="text-xs text-emerald-100/75 border-t border-white/15 pt-3.5 flex items-center justify-between">
                <span>Số 11 Đ.10, P. Lưu Kiếm, Hải Phòng</span>
                <span className="text-emerald-300 font-medium">8:00 - 20:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Item Trust Bar inside Hero with Frosted Glass styling */}
        <div className="mt-12 sm:mt-16 bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-white shadow-xl">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-emerald-300 border border-white/10 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Bảo Hành Sống Khỏe</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">1 đổi 1 trong 30 ngày tận nơi</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-emerald-300 border border-white/10 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Đóng Gói Khung Gỗ</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">Cố định bầu cây chống dập gãy</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-emerald-300 border border-white/10 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Giá Thể Dinh Dưỡng</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">Trộn sẵn xơ dừa vi sinh hữu cơ</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-emerald-300 border border-white/10 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Tư Vấn Trọn Đời</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">Kỹ sư nông nghiệp hỗ trợ 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
