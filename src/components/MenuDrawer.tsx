import React from 'react';
import {
  X,
  LogIn,
  UserPlus,
  LogOut,
  Sprout,
  Info,
  PhoneCall,
  BookOpen,
  PackageCheck,
  ShoppingBag,
  Home,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Tag,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useAiChat } from '../context/AiChatContext';
import { PageId } from '../types';

interface MenuDrawerProps {
  currentPage: PageId;
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({ currentPage, onNavigate }) => {
  const { isMenuOpen, closeMenu, currentUser, isAdmin, isStaff, openAuth, logout } = useAuth();
  const { totalItems, openCart } = useCart();
  const { openChat } = useAiChat();

  if (!isMenuOpen) return null;

  const handleActionClick = (pageId: PageId, catId?: string) => {
    closeMenu();
    onNavigate(pageId, catId);
  };

  const navLinks: { id: PageId; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'home', label: 'Trang Chủ', icon: <Home className="w-4 h-4 text-[#3C6B43]" />, desc: 'Tổng quan & tác phẩm nổi bật' },
    { id: 'products', label: 'Sản Phẩm & Bonsai', icon: <Sprout className="w-4 h-4 text-[#3C6B43]" />, desc: '18+ tác phẩm thuần khí hậu' },
    { id: 'about', label: 'Giới Thiệu 3L Garden', icon: <Info className="w-4 h-4 text-[#3C6B43]" />, desc: 'Triết lý Lành - Lộc - Lâu' },
    { id: 'guide', label: 'Sổ Tay Chăm Cây', icon: <BookOpen className="w-4 h-4 text-[#3C6B43]" />, desc: 'Kỹ thuật tưới & dưỡng rễ' },
    {
      id: 'tracking',
      label: isAdmin ? 'Tra Cứu Đơn Hàng' : 'Theo Dõi Đơn Hàng',
      icon: <PackageCheck className="w-4 h-4 text-[#3C6B43]" />,
      desc: isAdmin ? 'Kiểm tra lộ trình & in biên nhận' : 'Xem tiến độ đơn của tài khoản'
    },
    { id: 'vouchers', label: 'Kho Mã Giảm Giá', icon: <Tag className="w-4 h-4 text-[#3C6B43]" />, desc: 'Ưu đãi & voucher tiết kiệm' },
    { id: 'contact', label: 'Liên Hệ & Showroom', icon: <PhoneCall className="w-4 h-4 text-[#3C6B43]" />, desc: 'Khu thưởng trà Lưu Kiếm' },
    ...(isAdmin
      ? [
          {
            id: 'admin' as PageId,
            label: 'Bảng Quản Trị Website',
            icon: <ShieldCheck className="w-4 h-4 text-emerald-700" />,
            desc: 'Quản lý kho cây, đơn hàng & voucher'
          }
        ]
      : [])
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-full max-w-sm bg-white shadow-2xl flex flex-col border-l border-[#2B402E]/15">
          {/* Drawer Header */}
          <div className="p-5 border-b border-[#2B402E]/10 flex items-center justify-between bg-[#FBFBFA]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#172D1B] flex items-center justify-center text-[#EAF3EC]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[#73CE87]"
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
              <span className="text-lg font-serif font-bold text-[#142617]">
                Menu 3L Garden
              </span>
            </div>

            <button
              onClick={closeMenu}
              aria-label="Đóng menu"
              className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Account Bar (Đăng ký, Đăng nhập, Đăng xuất & Admin Link) */}
          <div className="p-5 bg-[#F6F8F5] border-b border-[#2B402E]/10">
            {currentUser ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-full text-white flex items-center justify-center text-sm font-bold uppercase shadow-sm ${
                      isAdmin ? 'bg-emerald-800 ring-2 ring-emerald-500/50' : isStaff ? 'bg-sky-700 ring-2 ring-sky-400/50' : 'bg-[#1C3220]'
                    }`}
                  >
                    {isAdmin ? 'A' : currentUser.fullName.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-[#182C1C] block truncate flex items-center gap-1.5">
                      <span>{currentUser.fullName}</span>
                      {isAdmin && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300">
                          Admin
                        </span>
                      )}
                      {isStaff && (
                        <span className="px-1.5 py-0.2 rounded bg-sky-100 text-sky-900 text-[10px] font-bold border border-sky-300">
                          Nhân viên
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-[#556F59] block truncate">
                      {currentUser.email || currentUser.phone}
                    </span>
                    <span className="text-[10px] text-[#2C6236] font-medium flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-3 h-3" />
                      {isAdmin
                        ? 'Quản trị viên tối cao (Super Admin)'
                        : isStaff
                        ? 'Nhân viên 3L Garden'
                        : 'Khách hàng thành viên 3L Garden'}
                    </span>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleActionClick('admin')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1C3A22] hover:bg-[#285030] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Mở Bảng Quản Trị Website</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    logout();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-red-50 text-red-700 text-xs sm:text-sm font-semibold rounded-xl border border-red-200 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng Xuất Tài Khoản</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-semibold text-[#182C1C] block">
                    Tài Khoản Thành Viên
                  </span>
                  <p className="text-xs text-[#556F59] mt-0.5">
                    Đăng nhập để nhận voucher 15% và theo dõi đơn hàng dễ dàng.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      openAuth('login');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#1C3220] hover:bg-[#28482E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Đăng Nhập</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      openAuth('register');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-[#EAEFE8] text-[#182C1C] text-xs sm:text-sm font-semibold rounded-xl border border-[#2B402E]/20 transition-colors cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Đăng Ký</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Links to Dedicated Pages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#647C68] px-3 py-1.5">
              Chuyển Sang Từng Trang
            </div>

            {navLinks.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleActionClick(item.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#EAF3EC] text-[#14321A] border border-[#2D6038]/25 shadow-xs'
                      : 'text-[#182C1C] hover:bg-[#F4F6F2]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-[#2E683E] text-white' : 'bg-[#EAEFEA]'}`}>
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate">{item.label}</span>
                      <span className="block text-xs font-normal text-[#627A66] truncate">{item.desc}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#2E683E]' : 'text-[#8CA090]'}`} />
                </button>
              );
            })}

            {/* AI Assistant in menu */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openChat();
                }}
                className="w-full flex items-center justify-between p-3.5 rounded-xl text-sm font-semibold bg-[#EAF4EB] text-[#193B20] border border-[#2D5A34]/20 hover:bg-[#DCECDD] transition-colors cursor-pointer text-left shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#2E6B39] animate-pulse" />
                  <span>Trò Chuyện Với Trợ Lý AI</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#2C6236] text-white">
                  24/7
                </span>
              </button>
            </div>

            {/* Cart trigger in menu */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openCart();
                }}
                className="w-full flex items-center justify-between p-3.5 rounded-xl text-sm font-semibold bg-[#F2F5F1] text-[#1D3A22] hover:bg-[#E4ECE3] transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-4 h-4 text-[#2C6236]" />
                  <span>Giỏ Hàng Của Bạn</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#2C6236] text-white">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>

          {/* Drawer Footer Contact */}
          <div className="p-4 bg-[#FBFBFA] border-t border-[#2B402E]/10 text-xs text-[#526856] space-y-1">
            <div className="font-semibold text-[#182C1C]">3L Garden Hải Phòng</div>
            <div className="text-[11px]">Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng</div>
            <div className="text-[11px] text-[#2C6236] font-semibold">Hotline: 1900 8829 (8:00 - 21:00)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
