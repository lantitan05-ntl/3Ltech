import React, { useState } from 'react';
import { Wifi, Network, AlertTriangle, Server, ShieldCheck, PhoneCall } from 'lucide-react';

export const HomeCareGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'wifi' | 'poe' | 'esd' | 'nas'>('wifi');

  return (
    <section id="cam-nang" className="py-16 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
              Kiến Thức Hạ Tầng Mạng & Viễn Thông
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Cẩm Nang Triển Khai & Bảo Trì Thiết Bị
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-sm">
            Hướng dẫn tối ưu Router Wi-Fi 7/6, phủ sóng Mesh Deco & kích sóng RE, phát 4G LTE, Switch PoE+ và Camera Tapo từ đội ngũ kỹ sư 3L Tech.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('wifi')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'wifi'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-[#F4F7FB] text-slate-700 hover:bg-blue-50'
            }`}
          >
            <Wifi className={`w-4 h-4 ${activeTab === 'wifi' ? 'text-sky-300' : 'text-blue-600'}`} />
            <span>1. Router Wi-Fi & Mesh Deco</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('poe')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'poe'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-[#F4F7FB] text-slate-700 hover:bg-blue-50'
            }`}
          >
            <Network className={`w-4 h-4 ${activeTab === 'poe' ? 'text-sky-300' : 'text-blue-600'}`} />
            <span>2. Bộ Mở Rộng Sóng & 4G LTE</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('esd')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'esd'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-[#F4F7FB] text-slate-700 hover:bg-blue-50'
            }`}
          >
            <AlertTriangle className={`w-4 h-4 ${activeTab === 'esd' ? 'text-sky-300' : 'text-blue-600'}`} />
            <span>3. Switch TP-Link & Chống Sét</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('nas')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'nas'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-[#F4F7FB] text-slate-700 hover:bg-blue-50'
            }`}
          >
            <Server className={`w-4 h-4 ${activeTab === 'nas' ? 'text-sky-300' : 'text-blue-600'}`} />
            <span>4. Camera Tapo & Lưu Trữ AI</span>
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#F4F7FB] rounded-2xl border border-blue-100 p-6 sm:p-8">
          {activeTab === 'wifi' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Wifi className="w-5 h-5 text-blue-600" />
                <span>Thiết kế vùng phủ Router Archer Wi-Fi 7/6 & hệ thống Wi-Fi Mesh Deco</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Đặt node Deco Mesh đúng vị trí giúp giữ nguyên băng thông 320MHz, tự động chuyển vùng mượt mà (Seamless Roaming) và phủ sóng xuyên tầng ổn định cho gia đình lẫn văn phòng.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 1: Ưu Tiên Ethernet Backhaul</strong>
                  <p className="text-xs text-slate-600">
                    Nối dây mạng Cat6/Cat6A giữa các node Deco qua cổng 2.5G/Gigabit để giữ tối đa tốc độ không dây 5GHz/6GHz cho thiết bị đầu cuối.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 2: Đặt Router Thoáng & Cao</strong>
                  <p className="text-xs text-slate-600">
                    Đặt Router Archer hoặc Deco ở khu vực trung tâm cách mặt sàn 1.2–1.6m, tránh giấu trong tủ kim loại hay sát tường bê tông dày.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 3: Bật MLO & HomeShield</strong>
                  <p className="text-xs text-slate-600">
                    Kích hoạt Multi-Link Operation (MLO) trên dòng Wi-Fi 7 và bật bảo mật TP-Link HomeShield bảo vệ Camera Tapo, thiết bị IoT.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'poe' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Network className="w-5 h-5 text-blue-600" />
                <span>Đặt Bộ Mở Rộng Sóng RE EasyMesh & tối ưu Thiết Bị Phát 4G LTE</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Chọn đúng vị trí đặt bộ kích sóng TP-Link RE và lắp SIM 4G ổn định cho TL-MR100, Archer MR600 hoặc bộ phát di động M7350 giúp kết nối không gián đoạn ở mọi nơi.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-[#0F172A] block mb-1">Quy Tắc "Điểm Giữa" Cho Bộ Mở Rộng Sóng RE</span>
                  <p className="text-xs text-slate-600">
                    Cắm bộ kích sóng RE505X/RE700X ở vị trí còn 2–3 vạch sóng từ Router chính (đèn Signal báo xanh dương/xanh lá) để khuếch đại tốc độ cao nhất.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-[#0F172A] block mb-1">Tối Ưu Sóng 4G+ LTE & Chế Độ Failover</span>
                  <p className="text-xs text-slate-600">
                    Đặt Router 4G TP-Link gần cửa sổ, gắn ăng-ten ngoài SMA ở vùng sóng yếu và bật tự động dự phòng WAN/4G cho văn phòng, camera giám sát.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'esd' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-rose-700 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Tính quỹ nguồn Switch TP-Link PoE+ & quy tắc chống sét đường truyền</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-rose-200">
                  <strong className="text-xs text-rose-700 block mb-1">Dự Phòng 20% Quỹ Nguồn PoE & Chống Sét LAN</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Giữ tổng tải PoE dưới 80% định mức của Switch (TL-SG1008P, TL-SG1210MP, TL-SG3428MP) và dùng cáp đồng nguyên chất có tiếp địa khi đi dây ngoài trời.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Dùng Module Quang SFP/SFP+ & QoS 802.1p</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Nối các tầng xa trên 90m bằng cổng quang SFP/SFP+ và bật chế độ Extend/Priority trên Switch TP-Link để luồng hình ảnh ổn định 24/7.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'nas' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                <span>Thiết lập Camera Tapo AI 2K/4K, lưu trữ microSD & Pin năng lượng mặt trời</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Quản lý đồng bộ hàng chục Camera Tapo trong nhà, ngoài trời và dùng pin năng lượng mặt trời trên ứng dụng Tapo với độ bảo mật cao và ghi hình liên tục:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Thẻ High-Endurance</strong>
                  <span className="text-[11px] text-slate-500">Hỗ trợ microSD tới 512GB</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Tapo Care Cloud</strong>
                  <span className="text-[11px] text-slate-500">Lưu lịch sử 30 ngày mã hóa</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Chuẩn Chống Nước IP66</strong>
                  <span className="text-[11px] text-slate-500">Bền bỉ nắng mưa ngoài trời</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Hỗ Trợ Từ Xa 24/7</strong>
                  <span className="text-[11px] text-slate-500">Đội kỹ sư TP-Link 3L Tech</span>
                </div>
              </div>
            </div>
          )}

          {/* Hotline / Live Advice Bar */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#0F172A]">
            <div className="flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Khách hàng 3L Tech được hỗ trợ cấu hình Router TP-Link, Deco Mesh, Switch & Camera Tapo miễn phí tại Lô CN7, KCN An Dương, TP Hải Phòng.</span>
            </div>
            <a
              href="tel:19008829"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <PhoneCall className="w-4 h-4 text-sky-300" />
              <span>Gọi Kỹ Thuật: 1900 8829</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
