import React from 'react';
import { ShoppingBag, Search, Menu, Sparkles, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useAiChat } from '../context/AiChatContext';
import { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, catId?: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const { totalItems, openCart, isCartShaking } = useCart();
  const { currentUser, isAdmin, isStaff, openMenu } = useAuth();
  const { openChat } = useAiChat();

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Trang Chủ' },
    { id: 'products', label: 'Sản Phẩm' },
    { id: 'about', label: 'Giới Thiệu' },
    { id: 'guide', label: 'Sổ Tay Chăm Sóc' },
    { id: 'tracking', label: isAdmin ? 'Tra Cứu Đơn' : 'Theo Dõi Đơn' },
    { id: 'vouchers', label: 'Ưu Đãi' },
    { id: 'contact', label: 'Liên Hệ' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBFBFA]/95 backdrop-blur-md border-b border-[#2A3B2C]/10 transition-colors w-full max-w-full overflow-hidden">
      {/* Slim Promotional Trust Bar */}
      <div className="bg-[#1A2E1D] text-[#DCE6DD] text-xs sm:text-sm py-2 px-3 sm:px-4 text-center font-medium tracking-wide">
        <div className="flex items-center justify-center flex-wrap gap-x-2 gap-y-0.5 max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate('about')}
            className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Bảo hành 1 đổi 1 (30 ngày)</span>
          </button>
          <span className="text-[#567E5B]">·</span>
          <button
            onClick={() => onNavigate('vouchers')}
            className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Freeship đơn từ 1.000.000₫</span>
          </button>
          <span className="hidden md:inline text-[#567E5B]">·</span>
          <button
            onClick={() => onNavigate('contact')}
            className="hidden md:inline hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Showroom Hải Phòng: Số 11 đường số 10, Phường Lưu Kiếm</span>
          </button>
        </div>
      </div>

      {/* Main Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2 sm:gap-2.5 min-w-0 transition-opacity hover:opacity-95 text-left cursor-pointer shrink-0"
          aria-label="3L Garden Trang chủ"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#172D1B] flex items-center justify-center text-[#EAF3EC] shadow-sm border border-[#2D5A34]/30 group-hover:bg-[#203D25] group-hover:border-[#4B8355]/50 transition-all duration-300 shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#73CE87] transition-transform duration-300 group-hover:scale-110"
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
          <span className="text-lg sm:text-2xl font-serif font-bold tracking-tight text-[#142617] group-hover:text-[#234A29] transition-colors flex items-baseline">
            <span className="font-extrabold tracking-tight">3L</span>
            <span className="font-serif italic font-normal text-[#2B5C33] ml-1 sm:ml-1.5">Garden</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3A7545] ml-0.5 sm:ml-1 mb-0.5 sm:mb-1" />
          </span>
        </button>

        {/* Zone 2: Multi-Page Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[15px] font-medium text-[#465A49]">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#142B18] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#2E683E] after:rounded-full'
                    : 'text-[#465A49] hover:text-[#162719]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Quản trị Admin, AI Tư Vấn, Tìm kiếm, Giỏ hàng, Menu) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Admin Management Button (only shown when logged in as Admin) */}
          {isAdmin && (
            <button
              onClick={() => onNavigate('admin')}
              aria-label="Mở bảng quản lý Admin"
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs shrink-0 ${
                currentPage === 'admin'
                  ? 'bg-[#18361E] text-white border border-[#2B402E]'
                  : 'bg-emerald-100/90 hover:bg-emerald-200 text-emerald-950 border border-emerald-500/40'
              }`}
              title="Mở Bảng Quản Trị Website 3L Garden"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="hidden sm:inline">Quản Trị</span>
            </button>
          )}

          {/* AI Chat Consultation Trigger (Hidden on mobile as it is already in MobileBottomNav & floating button) */}
          <button
            onClick={() => openChat()}
            aria-label="Trò chuyện với AI tư vấn cây cảnh"
            className="hidden md:flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#EBF3ED] hover:bg-[#DEECDF] text-[#1A3821] border border-[#2D5A34]/20 transition-all cursor-pointer font-medium text-xs sm:text-sm shadow-xs shrink-0"
            title="Trò chuyện với Trợ lý AI 3L Garden 24/7"
          >
            <Sparkles className="w-4 h-4 text-[#2E6B39] animate-pulse" />
            <span className="font-semibold">Tư Vấn AI</span>
          </button>

          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            aria-label="Tìm kiếm sản phẩm cây cảnh"
            className="p-2 text-[#384A3B] hover:text-[#162719] hover:bg-[#EEF1EB] rounded-xl transition-colors cursor-pointer shrink-0"
            title="Tìm kiếm cây cảnh"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Cart Trigger with Shake Animation */}
          <button
            onClick={openCart}
            aria-label="Mở giỏ hàng"
            className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 bg-[#1C3320] hover:bg-[#27452D] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all active:scale-98 cursor-pointer whitespace-nowrap shrink-0 ${
              isCartShaking ? 'ring-2 ring-[#4CAF50]/60 ring-offset-2' : ''
            }`}
          >
            <ShoppingBag
              className={`w-4 h-4 transition-transform ${
                isCartShaking ? 'animate-cart-shake text-[#88EB9E]' : ''
              }`}
            />
            <span className="hidden sm:inline">Giỏ Hàng</span>
            <span
              key={totalItems}
              className={`px-1.5 py-0.5 rounded-md text-xs font-mono font-bold transition-all ${
                isCartShaking
                  ? 'animate-badge-pop bg-[#43A047] text-white scale-110 shadow-sm'
                  : totalItems > 0
                  ? 'bg-[#407B49] text-white'
                  : 'bg-white/20 text-[#D5E3D7]'
              }`}
            >
              {totalItems}
            </span>
          </button>

          {/* User Account / 3-Line Hamburger Menu Button */}
          <button
            onClick={openMenu}
            aria-label="Mở menu tài khoản & điều hướng"
            className={`flex items-center gap-1.5 sm:gap-2 p-2 sm:px-3.5 sm:py-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
              isAdmin
                ? 'bg-[#EAF3EC] border-emerald-600/40 text-[#14321A]'
                : 'bg-[#EEF2EC] hover:bg-[#E0E7DC] text-[#1A3420] border-[#2B402E]/15'
            }`}
            title="Menu tài khoản & các trang"
          >
            {currentUser ? (
              <div
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center uppercase shrink-0 ${
                  isAdmin ? 'bg-emerald-800' : isStaff ? 'bg-sky-700' : 'bg-[#1C3220]'
                }`}
              >
                {isAdmin ? 'A' : currentUser.fullName.charAt(0)}
              </div>
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-[#1C3220]" />
            )}
            <span className="hidden md:inline text-xs sm:text-sm font-semibold">
              {currentUser ? (isAdmin ? 'Admin' : currentUser.fullName.split(' ').slice(-1)[0]) : 'Menu'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
