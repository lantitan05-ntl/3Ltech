import React from 'react';
import { X, Wifi, Network, Server, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CareGuideDrawer: React.FC = () => {
  const { isCareGuideOpen, closeCareGuide } = useCart();

  if (!isCareGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-full max-w-lg bg-white shadow-2xl flex flex-col border-l border-slate-200">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-[#F4F7FB]">
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-[#0F172A]">
                Cẩm Nang Thiết Bị TP-Link & Camera Tapo
              </h2>
              <p className="text-xs text-slate-500">Kinh nghiệm triển khai thực tế từ kỹ sư 3L Tech</p>
            </div>
            <button
              onClick={closeCareGuide}
              aria-label="Đóng cẩm nang"
              className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Guide Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-xs text-slate-700 leading-relaxed">
            {/* Rule 1: Wi-Fi 7 & Mesh */}
            <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                <Wifi className="w-4 h-4 text-blue-600" />
                <span>1. Tối Ưu Router Archer & Hệ Thống Wi-Fi Mesh Deco</span>
              </div>
              <p>
                Nối dây LAN Cat6A (Ethernet Backhaul) giữa các node Deco giúp tận dụng trọn vẹn băng thông <strong>320MHz trên băng tần 6GHz</strong>, giữ kết nối liền mạch khi di chuyển giữa các tầng.
              </p>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-[11px] text-[#0F172A]">
                <strong>Mẹo đặt thiết bị:</strong> Đặt Router Archer hoặc Deco cách mặt sàn 1.2–1.6m ở vị trí thoáng, tránh đặt trong tủ sắt hoặc sát tường dày.
              </div>
            </div>

            {/* Rule 2: 4G LTE & Range Extender */}
            <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                <Network className="w-4 h-4 text-blue-600" />
                <span>2. Thiết Bị Phát 4G LTE & Bộ Mở Rộng Sóng RE</span>
              </div>
              <p>
                Đặt bộ kích sóng TP-Link RE ở điểm giữa còn <strong>2–3 vạch tín hiệu Wi-Fi</strong> từ Router chính và kích hoạt EasyMesh để dùng chung 1 tên Wi-Fi duy nhất. Với Router 4G (TL-MR100, Archer MR600), đặt gần cửa sổ để sóng di động mạnh nhất.
              </p>
              <p className="text-[11px] text-slate-500">
                <strong>Mẹo di động:</strong> Luôn sạc pin chuẩn 5V/2A cho dòng MiFi M7000/M7350 và bật chế độ tiết kiệm pin khi mang đi công tác dài ngày.
              </p>
            </div>

            {/* Rule 3: Switch TP-Link & Surge Protection */}
            <div className="p-4 bg-rose-50/60 rounded-xl border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-rose-700">
                <AlertTriangle className="w-4 h-4" />
                <span>3. Switch TP-Link PoE+ & Chống Sét Đường Truyền</span>
              </div>
              <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-slate-700">
                <li>
                  <strong>Dự phòng 20% công suất PoE:</strong> Giúp Switch PoE+ cấp nguồn ổn định cho Camera hoặc Access Point, không bị sụt áp vào ban đêm.
                </li>
                <li>
                  <strong>Dùng cổng quang SFP/SFP+ khi kéo xa:</strong> Kết nối liên tầng hoặc nhà xưởng trên 90m bằng cáp quang thay cho cáp đồng.
                </li>
                <li>
                  <strong>Cập nhật Firmware định kỳ:</strong> Vá lỗi bảo mật và cải thiện hiệu năng trên ứng dụng TP-Link Tether, Deco & Omada.
                </li>
              </ul>
            </div>

            {/* Rule 4: Camera Tapo */}
            <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                <Server className="w-4 h-4 text-blue-600" />
                <span>4. Camera Tapo AI, Thẻ Nhớ & Tấm Pin Năng Lượng Mặt Trời</span>
              </div>
              <p>
                Sử dụng <strong>thẻ nhớ microSD chuẩn High-Endurance</strong> (tới 512GB) hoặc gói Tapo Care Cloud để ghi hình AI 2K/4K liên tục không mất khung hình quan trọng.
              </p>
              <p className="text-[11px]">
                Với dòng camera dùng pin ngoài trời (Tapo C420S2, C425), lắp tấm pin mặt trời hướng nắng tối thiểu 3–4 giờ mỗi ngày để duy trì hoạt động quanh năm.
              </p>
            </div>

            {/* Technical Support Note */}
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-[#0F172A] flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Hỗ trợ cấu hình & bảo trì miễn phí</strong>
                <span>
                  Liên hệ Showroom 3L Tech tại Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng hoặc Hotline 1900 8829 để được kỹ sư hỗ trợ cài Router, Deco Mesh, Switch & Camera Tapo miễn phí.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
