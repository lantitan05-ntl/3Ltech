import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, HeartHandshake, ArrowRight, Tag } from 'lucide-react';
import { PageId } from '../types';
import { useAuth } from '../context/AuthContext';

interface FooterProps {
  onNavigate: (page: PageId, catId?: string) => void;
  onOpenCareGuide: () => void;
  onOpenOrderLookup: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCareGuide,
  onOpenOrderLookup
}) => {
  const { isAdmin } = useAuth();

  return (
    <footer className="bg-[#142316] text-[#D0DBD2] pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand & Story (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#5ED074] border border-white/15 group-hover:bg-[#203D25] transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[#5ED074]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21V11" />
                  <path d="M12 11C8.5 11 6 8.5 6 5c3.5 0 6 2.5 6 6z" />
                  <path d="M12 15c3 0 6-2 6-5-3 0-6 1.5-6 5z" />
                </svg>
              </div>
              <span className="text-xl font-serif font-bold text-white tracking-tight flex items-baseline">
                <span className="font-extrabold tracking-tight">3L</span>
                <span className="font-serif italic font-normal text-[#86DCA0] ml-1.5">Garden</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5ED074] ml-1 mb-1" />
              </span>
            </button>

            <p className="text-xs sm:text-sm text-[#A9B8AC] leading-relaxed max-w-sm">
              Không gian sáng tạo và vườn ươm cây cảnh cao cấp tại TP. Hải Phòng. Chúng tôi mang đến những tác phẩm bonsai nghệ thuật và cây cảnh nội thất thuần khí hậu, kết hợp chậu gốm sa sành thủ công tinh tế.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs sm:text-sm text-[#C5D5C8]">
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-start gap-2 hover:text-white transition-colors text-left cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#5ED074] shrink-0 mt-0.5" />
                <span>Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng</span>
              </button>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#5ED074] shrink-0" />
                <span>Hotline tư vấn cây cảnh: <strong>1900 8829</strong> (8:00 - 21:00)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#5ED074] shrink-0" />
                <span>Email hỗ trợ: vuon@3lgarden.vn</span>
              </div>
            </div>
          </div>

          {/* Dedicated Page Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Chuyển Sang Từng Trang
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#B2C4B5]">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Trang Chủ 3L Garden
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Toàn Bộ Sản Phẩm Cây Cảnh & Bonsai
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Giới Thiệu Triết Lý Lành · Lộc · Lâu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('guide')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sổ Tay Chăm Cây & Dưỡng Rễ
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {isAdmin ? 'Tra Cứu Lộ Trình Đơn Hàng' : 'Theo Dõi Đơn Hàng Của Bạn'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('vouchers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Kho Voucher & Mã Giảm Giá
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Liên Hệ & Chỉ Đường Đến Showroom
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Policies (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Dịch Vụ & Bảo Đảm
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#B2C4B5]">
              <li>
                <button
                  onClick={() => onNavigate('guide')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#5ED074]" />
                  <span>Sổ tay hướng dẫn tưới nước & bón phân</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#5ED074]" />
                  <span>{isAdmin ? 'Tra cứu tiến độ đơn hàng và mã vận đơn' : 'Theo dõi tiến độ đơn hàng của tài khoản'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-white/90"
                >
                  <ShieldCheck className="w-4 h-4 text-[#5ED074] shrink-0" />
                  <span>Chính sách bảo hành sống khỏe 30 ngày (1 đổi 1)</span>
                </button>
              </li>
              <li className="flex items-center gap-1.5 text-white/90">
                <HeartHandshake className="w-4 h-4 text-[#5ED074] shrink-0" />
                <span>Kiểm tra cây tận mắt trước khi thanh toán COD</span>
              </li>
            </ul>

            <div className="pt-3">
              <span className="text-[11px] text-[#8EA091] block mb-1.5">
                Chấp nhận thanh toán trực tuyến:
              </span>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/80">
                <span className="px-2 py-1 bg-white/10 rounded border border-white/10">VietQR</span>
                <span className="px-2 py-1 bg-white/10 rounded border border-white/10">MoMo</span>
                <span className="px-2 py-1 bg-white/10 rounded border border-white/10">Visa / Mastercard</span>
                <span className="px-2 py-1 bg-white/10 rounded border border-white/10">COD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8EA091] gap-2 text-center sm:text-left">
          <div>
            © 2026 3L Garden. Bản quyền thuộc về Vườn Cây Cảnh Tinh Tế Hải Phòng.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 text-[11px]">
            <span>Chính sách bảo mật</span>
            <span>·</span>
            <span>Điều khoản dịch vụ</span>
            <span>·</span>
            <span>Vận chuyển an toàn cây xanh</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
