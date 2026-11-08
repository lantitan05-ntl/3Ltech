import React from 'react';
import { X, Droplets, Sun, Wind, Sprout, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CareGuideDrawer: React.FC = () => {
  const { isCareGuideOpen, closeCareGuide } = useCart();

  if (!isCareGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-full max-w-lg bg-white shadow-2xl flex flex-col border-l border-[#2B402E]/15">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#2B402E]/10 flex items-center justify-between bg-[#FBFBFA]">
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-[#182C1C]">
                Sổ Tay Chăm Sóc Cây Cảnh
              </h2>
              <p className="text-xs text-[#567059]">Bí quyết từ nghệ nhân vườn 3L Garden</p>
            </div>
            <button
              onClick={closeCareGuide}
              aria-label="Đóng sổ tay"
              className="p-1.5 rounded-lg text-[#556958] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Guide Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-xs text-[#314633] leading-relaxed">
            {/* Rule 1: Watering */}
            <div className="p-4 bg-[#F7F9F6] rounded-xl border border-[#2B402E]/10 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#182C1C]">
                <Droplets className="w-4 h-4 text-[#35653C]" />
                <span>1. Nguyên Tắc Tưới Nước "Bất Can Bất Tưới"</span>
              </div>
              <p>
                Đa số cây cảnh chết vì <strong>thừa nước thối rễ</strong> hơn là thiếu nước. Hãy cắm ngón tay trỏ sâu 2-3cm vào đất: nếu đất còn ẩm dính tay, tuyệt đối chưa tưới. Chỉ tưới khi lớp đất mặt đã se khô hoàn toàn.
              </p>
              <div className="bg-white p-2.5 rounded-lg border border-[#2B402E]/10 text-[11px] text-[#294B2E]">
                <strong>Cách tưới đúng:</strong> Tưới từ từ quanh miệng chậu cho đến khi nước bắt đầu rỉ nhẹ ra đáy đĩa lót. Sau 15 phút, nhớ đổ bỏ phần nước đọng ở đĩa để rễ không bị ngộp khí.
              </div>
            </div>

            {/* Rule 2: Lighting */}
            <div className="p-4 bg-[#F7F9F6] rounded-xl border border-[#2B402E]/10 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#182C1C]">
                <Sun className="w-4 h-4 text-[#35653C]" />
                <span>2. Ánh Sáng Lý Tưởng Trong Phòng Máy Lạnh</span>
              </div>
              <p>
                Cây cảnh nội thất thích <strong>ánh sáng khuếch tán</strong> (ánh sáng gián tiếp gần cửa sổ, rèm mỏng). Tránh để ánh nắng trưa gắt rọi trực tiếp qua kính vì hiệu ứng nhà kính sẽ làm bỏng cháy mép lá.
              </p>
              <p className="text-[11px] text-[#556F58]">
                <strong>Mẹo:</strong> Xoay mặt chậu 90 độ mỗi 2 tuần để các nhánh cây nhận đều ánh sáng và không bị xiêu vẹo về một phía.
              </p>
            </div>

            {/* Rule 3: Common problems */}
            <div className="p-4 bg-[#FBF7F6] rounded-xl border border-[#9A4C3E]/20 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#943B2E]">
                <AlertTriangle className="w-4 h-4" />
                <span>3. Cấp Cứu Khi Lá Vàng & Khô Chóp</span>
              </div>
              <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#5C3B34]">
                <li>
                  <strong>Lá vàng mềm, rũ xuống:</strong> Biểu hiện cây bị úng nước. Hãy ngưng tưới ngay, xới nhẹ mặt đất và mang cây ra nơi thoáng gió.
                </li>
                <li>
                  <strong>Chóp lá khô giòn, co quắp:</strong> Không khí phòng điều hòa quá khô hoặc thiếu nước. Hãy phun sương ẩm quanh tán cây.
                </li>
                <li>
                  <strong>Lá non nhạt màu, nhánh vươn dài khẳng khiu:</strong> Cây đang thiếu ánh sáng, cần dời ra gần cửa sổ hoặc ban công râm mát.
                </li>
              </ul>
            </div>

            {/* Rule 4: Soil & Nutrition */}
            <div className="p-4 bg-[#F7F9F6] rounded-xl border border-[#2B402E]/10 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#182C1C]">
                <Sprout className="w-4 h-4 text-[#35653C]" />
                <span>4. Đất Trồng & Phân Bón Khoa Học</span>
              </div>
              <p>
                Tất cả cây cảnh tại 3L Garden đều dùng giá thể phối trộn chuyên sâu gồm mùn dừa đã xả chát, trấu hun ủ trichoderma, đá perlite và phân trùn quế hữu cơ.
              </p>
              <p className="text-[11px]">
                Nên bổ sung phân bón hữu cơ tan chậm 2-3 tháng/lần vào mùa sinh trưởng (mùa xuân - hè).
              </p>
            </div>

            {/* Life Guarantee Note */}
            <div className="p-3.5 bg-[#EAF1EB] rounded-xl text-xs text-[#254B2A] flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#2C6236] shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Cần trợ giúp từ chuyên gia?</strong>
                <span>
                  Chụp ảnh tình trạng cây và gửi cho 3L Garden qua Zalo/Hotline 1900 8829 để được kỹ sư chẩn đoán và hướng dẫn phục hồi miễn phí trọn đời.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
