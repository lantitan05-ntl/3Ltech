import React from 'react';
import { ShieldCheck, HeartHandshake, Router, MapPin, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="gioi-thieu" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-2">
            Về Chúng Tôi · 3L Tech
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#0F172A] mb-3 [text-wrap:balance]">
            Kiến tạo hạ tầng Wi-Fi, mạng LAN & giám sát Camera Tapo tin cậy chuẩn TP-Link Việt Nam
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tọa lạc tại <strong>Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng</strong>, 3L Tech là trung tâm phân phối chính hãng hệ sinh thái <strong>TP-Link Việt Nam (tp-link.com/vn)</strong> gồm Router Wi-Fi Archer, Wi-Fi Mesh Deco, Thiết bị phát 4G LTE, Bộ mở rộng sóng RE, Switch và Camera Tapo hàng đầu khu vực Duyên hải Bắc Bộ.
          </p>
        </div>

        {/* Brand Meaning Strip: 3 Chữ L */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-2">LỰA CHỌN CHUẨN · Đúng Hạ Tầng</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Đội ngũ kỹ sư mạng thực chiến tư vấn đúng chuẩn Wi-Fi và ngân sách: từ căn hộ dùng Archer & Deco Mesh, bộ phát 4G di động, kích sóng RE đến Switch Gigabit/PoE+ và Camera Tapo.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-blue-100 text-xs text-blue-700 font-semibold flex items-center gap-1">
              <Router className="w-3.5 h-3.5" /> 100% Chính hãng TP-Link nguyên seal & CO/CQ
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-2">LIÊN KẾT ĐỈNH · Kiểm Định 25 Bước</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mỗi sản phẩm TP-Link xuất kho đều được kiểm tra số serial chính hãng, đo thông lượng Wi-Fi 7/6, kiểm tra băng tần 4G LTE, công suất Switch PoE+ và test AI Camera Tapo trước khi bàn giao.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-blue-100 text-xs text-blue-700 font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Nhà phân phối chính hãng TP-Link Việt Nam
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center font-serif text-xl font-bold mb-4 shadow-sm">
                L
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-2">LƯU THÔNG BỀN LÂU · Hậu Mãi Trọn Đời</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Bảo hành chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày đầu, kèm đặc quyền hỗ trợ kỹ thuật cấu hình từ xa, cập nhật firmware và cân chỉnh hệ thống trọn đời.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-blue-100 text-xs text-blue-700 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Bảo hành 24–36 tháng chính hãng
            </div>
          </div>
        </div>

        {/* Showroom Highlights */}
        <div className="bg-gradient-to-br from-[#07162E] via-[#0B234A] to-[#1E3A8A] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase block">
              Showroom & Lab Kiểm Định Thiết Bị Hải Phòng
            </span>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
              Trải nghiệm thực tế Router Archer, Wi-Fi Mesh Deco, Thiết bị 4G, Switch & Camera Tapo ngay tại quầy
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              Khách hàng và doanh nghiệp tại Hải Phòng có thể ghé trực tiếp Showroom KCN An Dương để trải nghiệm 69 dòng sản phẩm chính hãng do <strong>TP-Link Việt Nam (tp-link.com/vn)</strong> phân phối (Router Archer BE800/AX73, Wi-Fi Mesh Deco BE85/X50, Thiết bị phát 4G TL-MR100/M7350, Kích sóng RE700X, Switch PoE+/SFP+ và Camera Tapo C200/C520WS/C425) và nhận cài đặt sẵn tên Wi-Fi trước khi lắp đặt.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs text-blue-100">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mở cửa: 8:00 - 21:00 tất cả các ngày trong tuần</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-center">
            <div className="p-4 rounded-xl bg-white/10 border border-sky-300/20 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-sky-300 block font-mono">100%</span>
              <span className="text-xs text-white/85 mt-1 block">Chính hãng đủ CO/CQ</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-sky-300/20 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-sky-300 block font-mono">3.100+</span>
              <span className="text-xs text-white/85 mt-1 block">Doanh nghiệp & Nhà máy tin dùng</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-sky-300/20 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-sky-300 block font-mono">36 Tháng</span>
              <span className="text-xs text-white/85 mt-1 block">Bảo hành chính hãng</span>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-sky-300/20 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-serif font-bold text-sky-300 block font-mono">Trọn Đời</span>
              <span className="text-xs text-white/85 mt-1 block">Hỗ trợ cấu hình kỹ thuật</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
