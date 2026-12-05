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
                Cẩm Nang Hạ Tầng Mạng & Điện Tử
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
                <span>1. Tối Ưu Sóng Wi-Fi 7 & Hệ Thống Mesh</span>
              </div>
              <p>
                Nối dây LAN Cat6A (Ethernet Backhaul) giữa Router chính và các node vệ tinh giúp tận dụng trọn vẹn băng thông <strong>320MHz trên băng tần 6GHz</strong>, giảm thiểu rớt gói khi di chuyển giữa các tầng.
              </p>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-[11px] text-[#0F172A]">
                <strong>Mẹo đặt thiết bị:</strong> Đặt Router cách mặt sàn 1.2–1.8m ở khu vực thông thoáng, tránh giấu trong tủ sắt hoặc sát nguồn nhiễu điện từ.
              </div>
            </div>

            {/* Rule 2: Switch PoE+ & VLAN */}
            <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                <Network className="w-4 h-4 text-blue-600" />
                <span>2. Phân Bổ Switch PoE+ & Cô Lập VLAN</span>
              </div>
              <p>
                Luôn giữ mức tiêu thụ PoE dưới <strong>80% công suất nguồn Switch</strong> và tách riêng VLAN cho hệ thống tổng đài VoIP, mạng nội bộ doanh nghiệp và Wi-Fi khách nhằm đảm bảo băng thông và bảo mật.
              </p>
              <p className="text-[11px] text-slate-500">
                <strong>Lưu ý QoS:</strong> Bật ưu tiên gói thoại SIP/RTP (DSCP EF) để cuộc gọi hội nghị luôn rõ nét ngay cả khi mạng đang tải dữ liệu lớn.
              </p>
            </div>

            {/* Rule 3: Surge & ESD Protection */}
            <div className="p-4 bg-rose-50/60 rounded-xl border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-rose-700">
                <AlertTriangle className="w-4 h-4" />
                <span>3. Chống Sét Đường Truyền & Bảo Vệ Tĩnh Điện</span>
              </div>
              <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-slate-700">
                <li>
                  <strong>Tiếp địa tủ Rack đúng chuẩn:</strong> Tránh hiện tượng rò điện vỏ Switch và hỏng cổng RJ45/SFP+ khi thời tiết ẩm hoặc giông sét.
                </li>
                <li>
                  <strong>Dùng mô-đun quang khi kéo xa:</strong> Kết nối liên tòa nhà hoặc nhà xưởng dài trên 90m bằng cáp quang thay cho cáp đồng.
                </li>
                <li>
                  <strong>Cập nhật Firmware định kỳ:</strong> Vá lỗi bảo mật và cải thiện độ ổn định định tuyến trên Router & NAS.
                </li>
              </ul>
            </div>

            {/* Rule 4: NAS & UPS */}
            <div className="p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                <Server className="w-4 h-4 text-blue-600" />
                <span>4. Lưu Trữ RAID NAS & Bộ Lưu Điện UPS</span>
              </div>
              <p>
                Cắm nguồn Router, Switch lõi và NAS Synology qua <strong>UPS Sóng Sine Chuẩn</strong> kèm cáp USB điều khiển để tự động đóng mảng đĩa RAID an toàn trước khi hết ắc-quy.
              </p>
              <p className="text-[11px]">
                Duy trì thay ắc-quy UPS định kỳ 24–36 tháng và kiểm tra tình trạng S.M.A.R.T của ổ cứng mỗi tháng một lần.
              </p>
            </div>

            {/* Technical Support Note */}
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-[#0F172A] flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Hỗ trợ cấu hình & bảo trì miễn phí</strong>
                <span>
                  Liên hệ Showroom 3L Tech tại Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng hoặc Hotline 1900 8829 để được kỹ sư hỗ trợ VLAN, Mesh, VoIP & cập nhật Firmware miễn phí.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
