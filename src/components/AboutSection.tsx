import React from 'react';
import { ShieldCheck, HeartHandshake, Sparkles, MapPin, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="gioi-thieu" className="py-16 sm:py-20 bg-white border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-2">
            Về Chúng Tôi · 3L Garden
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#162719] mb-3 [text-wrap:balance]">
            Khởi nguồn từ tình yêu tĩnh tại và nghệ thuật tạo tác thiên nhiên
          </h2>
          <p className="text-sm sm:text-base text-[#526655] leading-relaxed">
            Đặt tại <strong>Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng</strong>, 3L Garden là không gian vườn ươm chuyên biệt cho cây cảnh nội thất thuần khí hậu và các tác phẩm bonsai nghệ thuật tạo hình công phu.
          </p>
        </div>

        {/* Brand Meaning Strip: 3 Chữ L */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-[#F8F9F7] border border-[#2B402E]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#1C3220] text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#182C1C] mb-2">LÀNH · Sức Sống Tự Nhiên</h3>
              <p className="text-xs sm:text-sm text-[#526855] leading-relaxed">
                Mỗi chậu cây đều thuần khí hậu nhiệt đới, dưỡng rễ tơ tự nhiên trong giá thể hữu cơ vi sinh không hóa chất, nhả oxy tươi làm lành không gian sống.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs text-[#2C6236] font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 100% Cây thuần khỏe
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8F9F7] border border-[#2B402E]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#1C3220] text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#182C1C] mb-2">LỘC · Vượng Khí Gia Trạch</h3>
              <p className="text-xs sm:text-sm text-[#526855] leading-relaxed">
                Được tuyển chọn chuẩn mực theo ngũ hành tương sinh (Kim - Mộc - Thủy - Hỏa - Thổ), mang lại may mắn, tài lộc dồi dào và năng lượng tích cực cho gia chủ.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs text-[#2C6236] font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Phong thủy tương sinh
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8F9F7] border border-[#2B402E]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#1C3220] text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#182C1C] mb-2">LÂU · Bền Bỉ Trường Tồn</h3>
              <p className="text-xs sm:text-sm text-[#526855] leading-relaxed">
                Kết hợp chậu gốm sa sành thủ công Bát Tràng nung củi 1250°C có độ bền trên 20 năm, đi kèm chính sách hỗ trợ kỹ thuật và chăm sóc cây trọn đời.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs text-[#2C6236] font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Bảo hành 30 ngày 1-đổi-1
            </div>
          </div>
        </div>

        {/* Showroom & Nursery Highlights */}
        <div className="bg-[#172D1B] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold tracking-wider text-[#73CE87] uppercase block">
              Không Gian Vườn Ươm Hải Phòng
            </span>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
              Vườn cây dưỡng ẩm & tạo tác bonsai thủ công
            </h3>
            <p className="text-xs sm:text-sm text-[#D1E0D4] leading-relaxed">
              Khách hàng tại Hải Phòng và các tỉnh lân cận có thể ghé thăm trực tiếp vườn ươm để tự tay chọn lựa từng dáng cây ưng ý, thưởng thức trà đạo và nghe nghệ nhân chia sẻ về thế kỷ uốn cành bonsai.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs text-[#C5D5C8]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#73CE87] shrink-0" />
                <span>Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#73CE87] shrink-0" />
                <span>Mở cửa: 8:00 - 18:30 tất cả các ngày trong tuần</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-center">
            <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#86DCA0] block font-mono">5.000m²</span>
              <span className="text-xs text-white/80 mt-1 block">Diện tích vườn ươm</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#86DCA0] block font-mono">2.400+</span>
              <span className="text-xs text-white/80 mt-1 block">Gia chủ đồng hành</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#86DCA0] block font-mono">100%</span>
              <span className="text-xs text-white/80 mt-1 block">Cây thuần chậu khỏe</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#86DCA0] block font-mono">30 Ngày</span>
              <span className="text-xs text-white/80 mt-1 block">Bảo hành 1 đổi 1</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
