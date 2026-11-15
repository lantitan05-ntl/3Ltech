import React, { useState } from 'react';
import { Droplets, Sun, AlertTriangle, Sprout, ShieldCheck, PhoneCall, ChevronRight } from 'lucide-react';

export const HomeCareGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'water' | 'light' | 'firstaid' | 'soil'>('water');

  return (
    <section id="cam-nang" className="py-16 bg-white border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
              Kiến Thức Cây Cảnh Thực Chiến
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719]">
              Sổ Tay Chăm Cây & Bác Sĩ Cây Cảnh
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#546857] max-w-sm">
            Kỹ thuật chăm sóc chuẩn khoa học từ đội ngũ nghệ nhân vườn 3L Garden giúp cây phát triển bền bỉ nhiều năm.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('water')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'water'
                ? 'bg-[#1C3220] text-white shadow-sm'
                : 'bg-[#F4F6F2] text-[#425946] hover:bg-[#EAEFE8]'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>1. Kỹ Thuật Tưới Nước "Bất Can Bất Tưới"</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('light')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'light'
                ? 'bg-[#1C3220] text-white shadow-sm'
                : 'bg-[#F4F6F2] text-[#425946] hover:bg-[#EAEFE8]'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>2. Ánh Sáng Phòng Máy Lạnh</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('firstaid')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'firstaid'
                ? 'bg-[#1C3220] text-white shadow-sm'
                : 'bg-[#F4F6F2] text-[#425946] hover:bg-[#EAEFE8]'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>3. Cấp Cứu Vàng Lá & Khô Chóp</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('soil')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'soil'
                ? 'bg-[#1C3220] text-white shadow-sm'
                : 'bg-[#F4F6F2] text-[#425946] hover:bg-[#EAEFE8]'
            }`}
          >
            <Sprout className="w-4 h-4" />
            <span>4. Giá Thể Vi Sinh & Bón Phân</span>
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-6 sm:p-8">
          {activeTab === 'water' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#182C1C] flex items-center gap-2">
                <Droplets className="w-5 h-5 text-[#306437]" />
                <span>Quy tắc kiểm tra độ ẩm đất: 90% cây nội thất chết vì tưới quá nhiều</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#445847] leading-relaxed">
                Trong phòng máy lạnh đóng kín, nước bốc hơi chậm hơn ngoài trời từ 3 đến 5 lần. Việc tưới theo lịch cố định hàng ngày rất dễ khiến bầu rễ bị ngập úng, rễ thối đen và lá bắt đầu rũ vàng.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/10">
                  <strong className="text-xs text-[#182C1C] block mb-1">Bước 1: Thử Đất Bằng Tay</strong>
                  <p className="text-xs text-[#526855]">
                    Cắm ngón tay trỏ sâu 2-3cm hoặc dùng que tăm tre. Nếu que còn dính đất nâu ẩm, hoãn tưới 2 ngày nữa.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/10">
                  <strong className="text-xs text-[#182C1C] block mb-1">Bước 2: Tưới Đẫm Xung Quanh</strong>
                  <p className="text-xs text-[#526855]">
                    Rưới đều nước quanh mép chậu cho nước ngấm từ từ xuống toàn bộ bầu rễ đến khi rỉ nhẹ ra đáy đĩa.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/10">
                  <strong className="text-xs text-[#182C1C] block mb-1">Bước 3: Đổ Nước Đọng Sau 15 Phút</strong>
                  <p className="text-xs text-[#526855]">
                    Luôn đổ bỏ nước thừa đọng ở đĩa lót đáy để ngăn ngừa thối cổ rễ và muỗi sinh sôi.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'light' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#182C1C] flex items-center gap-2">
                <Sun className="w-5 h-5 text-[#306437]" />
                <span>Bố trí ánh sáng tối ưu cho căn hộ chung cư & văn phòng</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#445847] leading-relaxed">
                Đa số cây cảnh nội thất (Monstera, Kim Ngân, Trầu Bà) sinh trưởng dưới tán rừng nhiệt đới, nên chúng cực kỳ yêu thích ánh sáng gián tiếp khuếch tán.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/10">
                  <span className="text-xs font-semibold text-[#182C1C] block mb-1">Vị Trí Vàng (Cách Cửa Sổ 1m - 2m)</span>
                  <p className="text-xs text-[#526855]">
                    Nơi có ánh sáng tự nhiên dịu mát hoặc có rèm che mỏng. Tránh để ánh nắng gắt trưa chiều rọi trực tiếp qua kính vì nhiệt độ cục bộ có thể lên tới 45°C làm cháy mép lá.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/10">
                  <span className="text-xs font-semibold text-[#182C1C] block mb-1">Bí Quyết Xoay Chậu 90°</span>
                  <p className="text-xs text-[#526855]">
                    Cây có xu hướng vươn cành về phía nguồn sáng. Xoay chậu 90 độ mỗi 2 tuần một lần để tán cây phát triển đều đặn 4 hướng và giữ phom dáng cân đối.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'firstaid' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#943B2E] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Quy trình cấp cứu nhanh khi cây bị vàng lá hoặc rụng cuống</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-[#943B2E]/20">
                  <strong className="text-xs text-[#943B2E] block mb-1">Trường Hợp 1: Lá Vàng Mềm & Sũng Nước (Bội Thực Nước)</strong>
                  <p className="text-xs text-[#5C3C36] leading-relaxed">
                    Xảy ra khi đất bí không thoát nước. Cần ngưng tưới ngay, xới nhẹ 3cm lớp mặt, mang chậu ra vị trí thoáng gió có gió đối lưu tự nhiên. Cắt tỉa bỏ các lá vàng úa sát cuống để cây dồn sức nuôi đọt non.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#2B402E]/15">
                  <strong className="text-xs text-[#182C1C] block mb-1">Trường Hợp 2: Mép Lá Khô Giòn Nâu Đen (Khô Không Khí Máy Lạnh)</strong>
                  <p className="text-xs text-[#4E6252] leading-relaxed">
                    Máy lạnh hút hết độ ẩm của lá. Dùng bình xịt phun sương hạt mịn quanh không khí xung quanh tán cây vào mỗi buổi sáng, tránh phun nước đọng vũng ở nách lá non.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'soil' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#182C1C] flex items-center gap-2">
                <Sprout className="w-5 h-5 text-[#306437]" />
                <span>Công thức giá thể tơi xốp vi sinh độc quyền tại 3L Garden</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#445847] leading-relaxed">
                Tất cả tác phẩm tại 3L Garden đều không dùng đất thịt thông thường (dễ chai cứng và nén chặt rễ). Thay vào đó là giá thể 5 thành phần:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                <div className="p-3 bg-white rounded-lg border border-[#2B402E]/10 text-center">
                  <strong className="text-[#182C1C] block">Mùn Dừa Xả Chát</strong>
                  <span className="text-[11px] text-[#697E6D]">Giữ ẩm tự nhiên</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#2B402E]/10 text-center">
                  <strong className="text-[#182C1C] block">Đá Perlite Khoáng</strong>
                  <span className="text-[11px] text-[#697E6D]">Tạo khoang khí thở</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#2B402E]/10 text-center">
                  <strong className="text-[#182C1C] block">Trấu Hun Ủ Vi Sinh</strong>
                  <span className="text-[11px] text-[#697E6D]">Diệt nấm Trichoderma</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#2B402E]/10 text-center">
                  <strong className="text-[#182C1C] block">Phân Trùn Quế</strong>
                  <span className="text-[11px] text-[#697E6D]">Dinh dưỡng chậm 6 tháng</span>
                </div>
              </div>
            </div>
          )}

          {/* Hotline / Live Advice Bar */}
          <div className="mt-6 pt-5 border-t border-[#2B402E]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#2A442E]">
            <div className="flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#2E6B36] shrink-0" />
              <span>Cây của bạn có dấu hiệu bất thường? Gửi ảnh qua Zalo để kỹ sư tư vấn miễn phí.</span>
            </div>
            <a
              href="tel:19008829"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B321F] hover:bg-[#28482E] text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Gọi Kỹ Sư: 1900 8829</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
