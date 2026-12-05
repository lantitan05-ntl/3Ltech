import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { useAuth } from '../context/AuthContext';

interface FooterProps {
  onNavigate: (page: PageId, catId?: string) => void;
  onOpenCareGuide: () => void;
  onOpenOrderLookup: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate
}) => {
  const { isAdmin } = useAuth();

  return (
    <footer className="bg-[#07162E] text-blue-100/80 pt-14 pb-24 md:pb-12 border-t border-blue-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand & Story (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center text-sky-400 border border-sky-400/30 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-sky-300 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="14" width="20" height="6" rx="2" />
                  <path d="M6 14v-2m12 2v-2M5 8a10 10 0 0 1 14 0M8.5 11a5 5 0 0 1 7 0" />
                  <circle cx="12" cy="17" r="1" />
                </svg>
              </div>
              <span className="text-xl font-serif font-bold text-white tracking-tight flex items-baseline">
                <span className="font-extrabold tracking-tight">3L</span>
                <span className="font-serif italic font-normal text-sky-400 ml-1.5">Tech</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-400 ml-1 mb-1" />
              </span>
            </button>

            <p className="text-xs sm:text-sm text-blue-200/75 leading-relaxed max-w-sm">
              Showroom thiết bị mạng, camera an ninh, truyền thông và điện tử công nghiệp chính hãng tại TP Hải Phòng. Cung cấp trọn bộ thiết bị LIANYUE (Việt Nam), Router Wi-Fi 7, Switch PoE+ 10G, Tổng đài VoIP, Bộ đàm 5G, NAS & UPS với quy trình kiểm định kỹ thuật 25 bước nghiêm ngặt.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs sm:text-sm text-blue-100">
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-start gap-2 hover:text-white transition-colors text-left cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng</span>
              </button>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Hotline kỹ sư mạng: <strong>1900 8829</strong> (8:00 - 21:00)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Email hỗ trợ: support@3ltech.vn</span>
              </div>
            </div>
          </div>

          {/* Dedicated Page Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Chuyển Sang Từng Trang
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-200/80">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Trang Chủ 3L Tech
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Thiết Bị Mạng, Camera & Điện Tử
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Giới Thiệu 3L Tech Hải Phòng
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('guide')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cẩm Nang Hạ Tầng & Bảo Trì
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
                  Liên Hệ & Chỉ Đường Showroom
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Policies (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Dịch Vụ & Bảo Đảm
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-200/80">
              <li>
                <button
                  onClick={() => onNavigate('guide')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                  <span>Hướng dẫn triển khai Wi-Fi 7 Mesh, Camera & PoE+</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                  <span>{isAdmin ? 'Tra cứu tiến độ đơn hàng và mã vận đơn' : 'Theo dõi tiến độ giao thiết bị của tài khoản'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-white/95"
                >
                  <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Bảo hành chính hãng 24–36 tháng (1 đổi 1 trong 15 ngày)</span>
                </button>
              </li>
              <li className="flex items-center gap-1.5 text-white/95">
                <HeartHandshake className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Kiểm tra nguyên seal, số serial & CO/CQ trước khi nhận</span>
              </li>
            </ul>

            <div className="pt-3">
              <span className="text-[11px] text-blue-200/75 block mb-1.5">
                Chấp nhận thanh toán trực tuyến:
              </span>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/90">
                <span className="px-2 py-1 bg-blue-900/50 rounded border border-sky-400/20">VietQR</span>
                <span className="px-2 py-1 bg-blue-900/50 rounded border border-sky-400/20">MoMo</span>
                <span className="px-2 py-1 bg-blue-900/50 rounded border border-sky-400/20">Visa / Mastercard</span>
                <span className="px-2 py-1 bg-blue-900/50 rounded border border-sky-400/20">COD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-200/70 gap-2 text-center sm:text-left">
          <div>
            © 2026 3L Tech. Cửa hàng Thiết Bị Mạng, Camera, Truyền Thông & Điện Tử Chính Hãng Hải Phòng.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 text-[11px]">
            <span>Chính sách bảo mật</span>
            <span>·</span>
            <span>Điều khoản bảo hành</span>
            <span>·</span>
            <span>Vận chuyển chống sốc ESD 100% bảo hiểm</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
