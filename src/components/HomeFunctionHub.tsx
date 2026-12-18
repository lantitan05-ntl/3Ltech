import React from 'react';
import {
  Router,
  Info,
  BookOpen,
  PackageSearch,
  Tag,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Compass
} from 'lucide-react';
import { useAiChat } from '../context/AiChatContext';
import { useAuth } from '../context/AuthContext';
import { PageId, PlantCategory } from '../types';

interface HomeFunctionHubProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const HomeFunctionHub: React.FC<HomeFunctionHubProps> = ({ onNavigate }) => {
  const { openChat } = useAiChat();
  const { isAdmin } = useAuth();

  const navigationPortals: {
    page: PageId;
    title: string;
    subtitle: string;
    badge: string;
    icon: React.ReactNode;
    colorClasses: string;
  }[] = [
    {
      page: 'products',
      title: 'Thiết Bị Mạng, Smart Home & SmartPhone',
      subtitle: 'Router, Mesh Deco, 4G/5G, Switch, Camera, Smart Home & SmartPhone',
      badge: '10 Danh Mục',
      icon: <Router className="w-5 h-5" />,
      colorClasses: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
    },
    {
      page: 'about',
      title: 'Giới Thiệu 3L Tech',
      subtitle: 'Showroom phân phối thiết bị mạng & Smart Home tại Hải Phòng',
      badge: 'Thương Hiệu',
      icon: <Info className="w-5 h-5" />,
      colorClasses: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
    },
    {
      page: 'guide',
      title: 'Cẩm Nang Kỹ Thuật & Lắp Đặt',
      subtitle: 'Triển khai Wi-Fi 7, Mesh Deco, Switch PoE+, Camera & Smart Home',
      badge: 'Kỹ Thuật',
      icon: <BookOpen className="w-5 h-5" />,
      colorClasses: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
    },
    {
      page: 'tracking',
      title: isAdmin ? 'Tra Cứu Đơn Hàng' : 'Theo Dõi Đơn Hàng',
      subtitle: isAdmin ? 'Kiểm tra mã vận đơn & lộ trình giao 24/7' : 'Xem tiến độ giao thiết bị của bạn',
      badge: 'Vận Chuyển',
      icon: <PackageSearch className="w-5 h-5" />,
      colorClasses: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
    },
    {
      page: 'vouchers',
      title: 'Kho Ưu Đãi Voucher',
      subtitle: 'Mã giảm giá đến 500k & freeship bảo hiểm toàn quốc',
      badge: 'Tiết Kiệm',
      icon: <Tag className="w-5 h-5" />,
      colorClasses: 'bg-sky-100 text-blue-800 group-hover:bg-blue-600 group-hover:text-white'
    },
    {
      page: 'contact',
      title: 'Liên Hệ & Showroom',
      subtitle: 'Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng',
      badge: 'Showroom',
      icon: <PhoneCall className="w-5 h-5" />,
      colorClasses: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
    }
  ];

  const quickCategories: { id: PlantCategory; label: string; desc: string }[] = [
    { id: 'router_wifi', label: 'Router Wi-Fi', desc: 'Archer Wi-Fi 7 / Wi-Fi 6' },
    { id: 'wifi_mesh', label: 'Wi-Fi Mesh Deco', desc: 'Phủ sóng toàn nhà' },
    { id: 'router_4g', label: 'Thiết Bị Phát 4G/5G', desc: 'Router SIM & MiFi' },
    { id: 'range_extender', label: 'Bộ Mở Rộng Sóng', desc: 'Kích sóng EasyMesh RE' },
    { id: 'switch_tplink', label: 'Switch Mạng & PoE+', desc: 'Desktop, Gigabit & PoE+' },
    { id: 'camera_tapo', label: 'Camera An Ninh', desc: 'AI 2K/4K & Pin Solar' },
    { id: 'door_security', label: 'An Ninh & Cửa', desc: 'Khóa, Chuông, Cảm biến' },
    { id: 'smart_lighting', label: 'Đèn Thông Minh', desc: 'Bóng LED & Dây LED' },
    { id: 'smart_devices', label: 'Smart Home Khác', desc: 'Ổ cắm, Công tắc, Robot' },
    { id: 'smartphone', label: 'SmartPhone', desc: 'iPhone, Samsung, Xiaomi, OPPO, Pixel' }
  ];

  return (
    <section className="bg-white border-b border-slate-200 py-10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase mb-1">
              <Compass className="w-4 h-4" />
              <span>Điều Hướng Nhanh Cửa Hàng</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Khám Phá Hệ Sinh Thái Thiết Bị 3L Tech
            </h2>
          </div>
          <button
            onClick={() => openChat()}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B1F3A] hover:text-blue-700 bg-blue-50/80 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition-all cursor-pointer self-start md:self-auto border border-blue-200"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Cần tư vấn thiết bị? Chat với AI 24/7</span>
          </button>
        </div>

        {/* 6 Core Navigation Portals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {navigationPortals.map((portal) => (
            <button
              key={portal.page}
              type="button"
              onClick={() => onNavigate(portal.page)}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#F4F7FB] hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 transition-all text-left group cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${portal.colorClasses}`}
              >
                {portal.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs sm:text-sm font-medium text-blue-700">{portal.badge}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] group-hover:text-blue-700 transition-colors truncate">
                  {portal.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 line-clamp-1">
                  {portal.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Category Jump Bar to Product Catalog */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-[#0F172A] uppercase tracking-wider">
              Danh Mục Thiết Bị:
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full max-w-full min-w-0">
            {quickCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate('products', cat.id)}
                className="px-4 py-2 rounded-xl bg-blue-50/80 hover:bg-blue-700 hover:text-white text-[#0B1F3A] text-xs sm:text-sm font-medium border border-blue-200/80 transition-all cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <span>{cat.label}</span>
                <span className="text-xs text-blue-600 group-hover:text-sky-200 ml-1.5 opacity-80">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
