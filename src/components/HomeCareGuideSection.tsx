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
            Hướng dẫn tối ưu vùng phủ Wi-Fi 7, cấp nguồn PoE+, bảo mật VLAN và lưu trữ an toàn từ đội ngũ kỹ sư mạng 3L Tech.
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
            <span>1. Tối Ưu Wi-Fi 7 & Mesh</span>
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
            <span>2. Switch PoE+ & Quang SFP+</span>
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
            <span>3. Chống Sét LAN & Tĩnh Điện</span>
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
            <span>4. Bảo Vệ NAS & Nguồn UPS</span>
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#F4F7FB] rounded-2xl border border-blue-100 p-6 sm:p-8">
          {activeTab === 'wifi' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Wifi className="w-5 h-5 text-blue-600" />
                <span>Thiết kế vùng phủ Wi-Fi 7 đa băng tần & giảm nhiễu kênh 6GHz</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Đặt node Wi-Fi Mesh đúng vị trí giúp giữ nguyên băng thông 320MHz, độ trễ dưới 2ms cho họp trực tuyến, truyền dữ liệu lớn và phủ sóng xuyên tầng ổn định.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 1: Ưu Tiên Backhaul Dây 2.5G/10G</strong>
                  <p className="text-xs text-slate-600">
                    Kết nối dây mạng Cat6A giữa các node Mesh giúp giải phóng hoàn toàn băng tần 5GHz/6GHz cho thiết bị đầu cuối.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 2: Đặt Router Thoáng & Cao</strong>
                  <p className="text-xs text-slate-600">
                    Tránh đặt router trong tủ kim loại, gần lò vi sóng hoặc sát tường bê tông dày để không suy hao tín hiệu 6GHz.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Bước 3: Bật MLO & Tách SSID IoT</strong>
                  <p className="text-xs text-slate-600">
                    Kích hoạt Multi-Link Operation (MLO) cho thiết bị Wi-Fi 7 và tách riêng VLAN 2.4GHz cho cảm biến, camera và tổng đài VoIP.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'poe' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Network className="w-5 h-5 text-blue-600" />
                <span>Tính toán quỹ nguồn Switch PoE+ & chọn module quang SFP+</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Phân bổ hợp lý tổng công suất PoE (PoE Budget) và sử dụng cáp chuẩn đồng nguyên chất giúp Camera PoE, Access Point, điện thoại IP hoạt động bền bỉ.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-[#0F172A] block mb-1">Dự Phòng 20% Tổng Quỹ Nguồn PoE</span>
                  <p className="text-xs text-slate-600">
                    Tổng công suất tiêu thụ tối đa của các thiết bị đầu cuối nên nhỏ hơn 80% định mức PoE của Switch để tránh sụt áp khi khởi động đồng loạt.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-[#0F172A] block mb-1">Uplink Quang 10G SFP+ Giữa Các Tầng</span>
                  <p className="text-xs text-slate-600">
                    Dùng cáp quang Single-mode hoặc Multi-mode OM3/OM4 nối tủ tầng nhằm chống nhiễu điện từ, kéo xa hàng trăm mét không suy hao.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'esd' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-rose-700 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Quy tắc tiếp địa tủ Rack, chống sét đường truyền & tĩnh điện ESD</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-rose-200">
                  <strong className="text-xs text-rose-700 block mb-1">Không Cắm Rút Nóng Cổng Đồng Khi Có Sét</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Dây mạng chạy ngoài trời hoặc giữa các nhà xưởng bắt buộc dùng cáp chống nhiễu STP nối đất và lắp thiết bị chống sét lan truyền RJ45.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <strong className="text-xs text-[#0F172A] block mb-1">Giữ Tủ Rack Thông Thoáng & Không Bụi</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Dùng quạt hút tủ Rack đẩy khí nóng ra trên nóc, định kỳ 6 tháng thổi bụi khe tản nhiệt Switch, Router và cập nhật bản vá bảo mật Firmware.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'nas' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                <span>An toàn dữ liệu RAID trên NAS & ghép nối Bộ lưu điện UPS thông minh</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kết hợp ổ cứng chuyên dụng NAS/Camera, cơ chế Snapshot chống mã độc và bộ lưu điện UPS có cổng USB giao tiếp tự tắt máy an toàn khi mất điện lưới:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Quy Tắc 3-2-1</strong>
                  <span className="text-[11px] text-slate-500">3 bản sao, 2 thiết bị, 1 cloud</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Sóng Sine Chuẩn</strong>
                  <span className="text-[11px] text-slate-500">An toàn cho nguồn Active PFC</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Cổng USB Auto-Shutdown</strong>
                  <span className="text-[11px] text-slate-500">NAS tự tắt trước khi cạn pin</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <strong className="text-[#0F172A] block">Hỗ Trợ Từ Xa 24/7</strong>
                  <span className="text-[11px] text-slate-500">Đội kỹ sư mạng 3L Tech</span>
                </div>
              </div>
            </div>
          )}

          {/* Hotline / Live Advice Bar */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#0F172A]">
            <div className="flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Khách hàng 3L Tech được hỗ trợ cấu hình VLAN, Camera, VPN & cập nhật Firmware miễn phí tại Lô CN7, KCN An Dương, TP Hải Phòng.</span>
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
