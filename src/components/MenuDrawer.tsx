import React from 'react';
import {
  X,
  LogIn,
  UserPlus,
  LogOut,
  Router,
  Info,
  PhoneCall,
  BookOpen,
  PackageCheck,
  ShoppingBag,
  Home,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Tag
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
    { id: 'home', label: 'Trang Chủ', icon: <Home className="w-4 h-4 text-blue-600" />, desc: 'Tổng quan & thiết bị nổi bật' },
    { id: 'products', label: 'Sản Phẩm Mạng & Smart Home', icon: <Router className="w-4 h-4 text-blue-600" />, desc: 'Router, Mesh, 4G, Switch, Camera, Khóa cửa, Đèn' },
    { id: 'about', label: 'Giới Thiệu 3L Tech', icon: <Info className="w-4 h-4 text-blue-600" />, desc: 'Phân phối chính hãng CO/CQ tại Hải Phòng' },
    { id: 'guide', label: 'Cẩm Nang Kỹ Thuật', icon: <BookOpen className="w-4 h-4 text-blue-600" />, desc: 'Setup Router, Mesh, Switch, Camera & Smart Home' },
    {
      id: 'tracking',
      label: isAdmin ? 'Tra Cứu Đơn Hàng' : 'Theo Dõi Đơn Hàng',
      icon: <PackageCheck className="w-4 h-4 text-blue-600" />,
      desc: isAdmin ? 'Kiểm tra lộ trình & in biên nhận' : 'Xem tiến độ giao thiết bị của bạn'
    },
    { id: 'vouchers', label: 'Kho Mã Giảm Giá', icon: <Tag className="w-4 h-4 text-blue-600" />, desc: 'Ưu đãi & voucher tiết kiệm' },
    { id: 'contact', label: 'Liên Hệ & Showroom', icon: <PhoneCall className="w-4 h-4 text-blue-600" />, desc: 'Lô CN7, KCN An Dương, P. An Phong' },
    ...(isAdmin
      ? [
          {
            id: 'admin' as PageId,
            label: 'Bảng Quản Trị Website',
            icon: <ShieldCheck className="w-4 h-4 text-blue-700" />,
            desc: 'Quản lý kho thiết bị, đơn hàng & voucher'
          }
        ]
      : [])
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-full max-w-sm bg-white shadow-2xl flex flex-col border-l border-slate-200">
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-[#F4F7FB]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center text-white">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-sky-200"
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
              <span className="text-lg font-serif font-bold text-[#0F172A]">
                Menu 3L Tech
              </span>
            </div>

            <button
              onClick={closeMenu}
              aria-label="Đóng menu"
              className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Account Bar */}
          <div className="p-5 bg-[#F4F7FB]/70 border-b border-slate-200">
            {currentUser ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-full text-white flex items-center justify-center text-sm font-bold uppercase shadow-sm ${
                      isAdmin ? 'bg-blue-700 ring-2 ring-blue-400/50' : isStaff ? 'bg-sky-700 ring-2 ring-sky-400/50' : 'bg-[#0B1F3A]'
                    }`}
                  >
                    {isAdmin ? 'A' : currentUser.fullName.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-[#0F172A] block truncate flex items-center gap-1.5">
                      <span>{currentUser.fullName}</span>
                      {isAdmin && (
                        <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 text-[10px] font-bold border border-blue-300">
                          Admin
                        </span>
                      )}
                      {isStaff && (
                        <span className="px-1.5 py-0.2 rounded bg-sky-100 text-sky-900 text-[10px] font-bold border border-sky-300">
                          Nhân viên
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-slate-600 block truncate">
                      {currentUser.email || currentUser.phone}
                    </span>
                    <span className="text-[10px] text-blue-700 font-medium flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-3 h-3" />
                      {isAdmin
                        ? 'Quản trị viên tối cao (Super Admin)'
                        : isStaff
                        ? 'Nhân viên 3L Tech'
                        : 'Khách hàng thành viên 3L Tech'}
                    </span>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleActionClick('admin')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#0B1F3A] hover:bg-blue-900 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-sky-300" />
                    <span>Mở Bảng Quản Trị Website</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => logout()}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-red-50 text-red-700 text-xs sm:text-sm font-semibold rounded-xl border border-red-200 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng Xuất Tài Khoản</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-semibold text-[#0F172A] block">
                    Tài Khoản Thành Viên
                  </span>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Đăng nhập để mua thiết bị, nhận mã giảm giá 10% và theo dõi đơn hàng.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      openAuth('login');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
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
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-blue-50 text-[#0F172A] text-xs sm:text-sm font-semibold rounded-xl border border-slate-300 transition-colors cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Đăng Ký</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-3 py-1.5">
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
                      ? 'bg-blue-50 text-[#0F172A] border border-blue-200 shadow-xs'
                      : 'text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-700 text-white' : 'bg-slate-100'}`}>
                      {isActive ? <span className="[&>svg]:!text-white">{item.icon}</span> : item.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate">{item.label}</span>
                      <span className="block text-xs font-normal text-slate-500 truncate">{item.desc}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`} />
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
                className="w-full flex items-center justify-between p-3.5 rounded-xl text-sm font-semibold bg-blue-50 text-[#0F172A] border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer text-left shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>Trò Chuyện Với Trợ Lý AI</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#0B1F3A] text-sky-300">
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
                className="w-full flex items-center justify-between p-3.5 rounded-xl text-sm font-semibold bg-slate-100 text-[#0F172A] hover:bg-slate-200 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-4 h-4 text-blue-600" />
                  <span>Giỏ Hàng Của Bạn</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-blue-700 text-white">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>

          {/* Drawer Footer Contact */}
          <div className="p-4 bg-[#F4F7FB] border-t border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-[#0F172A]">3L Tech Hải Phòng</div>
            <div className="text-[11px]">Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng</div>
            <div className="text-[11px] text-blue-700 font-semibold">Hotline: 1900 8829 (8:00 - 21:00)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
