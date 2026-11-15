import React from 'react';
import {
  Sprout,
  Info,
  BookOpen,
  PackageSearch,
  Tag,
  PhoneCall,
  Sparkles,
  ArrowRight,
  ShieldCheck,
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
      title: 'Sản Phẩm & Bonsai',
      subtitle: '18+ tác phẩm tuyển chọn, bảo hành 30 ngày',
      badge: 'Bộ Sưu Tập',
      icon: <Sprout className="w-5 h-5" />,
      colorClasses: 'bg-[#EBF3ED] text-[#24542E] group-hover:bg-[#204928] group-hover:text-white'
    },
    {
      page: 'about',
      title: 'Giới Thiệu 3L Garden',
      subtitle: 'Triết lý Lành · Lộc · Lâu & Vườn ươm Hải Phòng',
      badge: 'Câu Chuyện',
      icon: <Info className="w-5 h-5" />,
      colorClasses: 'bg-[#EAEFEA] text-[#285032] group-hover:bg-[#1E3E26] group-hover:text-white'
    },
    {
      page: 'guide',
      title: 'Sổ Tay Chăm Cây',
      subtitle: 'Kỹ thuật tưới, ánh sáng & bác sĩ cây cảnh',
      badge: 'Cẩm Nang',
      icon: <BookOpen className="w-5 h-5" />,
      colorClasses: 'bg-[#E8F1EC] text-[#235331] group-hover:bg-[#1D4428] group-hover:text-white'
    },
    {
      page: 'tracking',
      title: isAdmin ? 'Tra Cứu Đơn Hàng' : 'Theo Dõi Đơn Hàng',
      subtitle: isAdmin ? 'Kiểm tra mã vận đơn & lộ trình giao 24/7' : 'Xem tiến độ giao cây của tài khoản bạn',
      badge: 'Tiện Ích',
      icon: <PackageSearch className="w-5 h-5" />,
      colorClasses: 'bg-[#EEF1EB] text-[#2A4D32] group-hover:bg-[#213F29] group-hover:text-white'
    },
    {
      page: 'vouchers',
      title: 'Kho Ưu Đãi Voucher',
      subtitle: 'Mã giảm giá đến 500k & freeship toàn quốc',
      badge: 'Tiết Kiệm',
      icon: <Tag className="w-5 h-5" />,
      colorClasses: 'bg-[#F2EFE8] text-[#715024] group-hover:bg-[#684419] group-hover:text-white'
    },
    {
      page: 'contact',
      title: 'Liên Hệ & Showroom',
      subtitle: 'Số 11 đường số 10, P. Lưu Kiếm, Hải Phòng',
      badge: 'Hỗ Trợ',
      icon: <PhoneCall className="w-5 h-5" />,
      colorClasses: 'bg-[#EAF0F1] text-[#224A50] group-hover:bg-[#18393F] group-hover:text-white'
    }
  ];

  const quickCategories: { id: PlantCategory; label: string; desc: string }[] = [
    { id: 'bonsai', label: 'Bonsai Nghệ Thuật', desc: 'Dáng thế wabi-sabi' },
    { id: 'indoor', label: 'Cây Lọc Không Khí', desc: 'Thanh lọc phòng khách' },
    { id: 'fengshui', label: 'Cây Phong Thủy', desc: 'Chiêu tài hút lộc' },
    { id: 'desktop', label: 'Cây Để Bàn Văn Phòng', desc: 'Chống bức xạ, chịu máy lạnh' },
    { id: 'planters', label: 'Chậu Gốm Sa Sành', desc: 'Gốm thủ công Bát Tràng' }
  ];

  return (
    <section className="bg-white border-b border-[#2A3B2C]/10 py-10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase mb-1">
              <Compass className="w-4 h-4" />
              <span>Mục Điều Hướng Trang Chính</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#142918]">
              Khám Phá Các Phân Mục Chuyên Sâu Của 3L Garden
            </h2>
          </div>
          <button
            onClick={() => openChat()}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#24562D] hover:text-[#16381C] bg-[#EBF3ED] hover:bg-[#DEECDF] px-4 py-2.5 rounded-xl transition-all cursor-pointer self-start md:self-auto border border-[#2D5A34]/20"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>Cần tư vấn ngay? Chat với AI 24/7</span>
          </button>
        </div>

        {/* 6 Core Navigation Portals (Sang từng trang riêng biệt) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {navigationPortals.map((portal) => (
            <button
              key={portal.page}
              type="button"
              onClick={() => onNavigate(portal.page)}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#FBFBFA] hover:bg-[#F2F5F1] border border-[#2B402E]/10 hover:border-[#2B402E]/30 transition-all text-left group cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${portal.colorClasses}`}
              >
                {portal.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs sm:text-sm font-medium text-[#5A745E]">{portal.badge}</span>
                  <ArrowRight className="w-4 h-4 text-[#869E8B] group-hover:text-[#18361E] group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#162919] group-hover:text-[#25562F] transition-colors truncate">
                  {portal.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#526856] mt-0.5 line-clamp-1">
                  {portal.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Category Jump Bar to Product Catalog */}
        <div className="pt-6 border-t border-[#2A3B2C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-[#182C1C] uppercase tracking-wider">
              Danh Mục Cây Nhanh:
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full max-w-full min-w-0">
            {quickCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate('products', cat.id)}
                className="px-4 py-2 rounded-xl bg-[#F3F6F2] hover:bg-[#1E3B24] hover:text-white text-[#29452E] text-xs sm:text-sm font-medium border border-[#2B402E]/10 transition-all cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <span>{cat.label}</span>
                <span className="text-xs text-[#637C67] group-hover:text-emerald-200 ml-1.5 opacity-80">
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
