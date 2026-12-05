import React from 'react';
import { Home, Router, ShoppingBag, BookOpen, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAiChat } from '../context/AiChatContext';
import { PageId } from '../types';

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId, catId?: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPage, onNavigate }) => {
  const { totalItems, isCartShaking } = useCart();
  const { openChat } = useAiChat();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 md:hidden h-16 flex items-center justify-around px-1 shadow-lg">
      {/* Trang Chủ */}
      <button
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center text-[11px] transition-colors py-1.5 px-2 cursor-pointer ${
          currentPage === 'home' ? 'text-blue-700 font-bold' : 'text-slate-500 hover:text-blue-700'
        }`}
      >
        <Home className={`w-5 h-5 mb-0.5 ${currentPage === 'home' ? 'text-blue-600' : ''}`} />
        <span>Trang chủ</span>
      </button>

      {/* Thiết Bị (Sản Phẩm) */}
      <button
        onClick={() => onNavigate('products')}
        className={`flex flex-col items-center justify-center text-[11px] transition-colors py-1.5 px-2 cursor-pointer ${
          currentPage === 'products' ? 'text-blue-700 font-bold' : 'text-slate-500 hover:text-blue-700'
        }`}
      >
        <Router className={`w-5 h-5 mb-0.5 ${currentPage === 'products' ? 'text-blue-600' : ''}`} />
        <span>Thiết bị</span>
      </button>

      {/* AI Chat Consultation */}
      <button
        onClick={() => openChat()}
        className="flex flex-col items-center justify-center text-[11px] text-blue-700 font-semibold transition-colors py-1.5 px-2 cursor-pointer"
      >
        <Sparkles className="w-5 h-5 mb-0.5 text-blue-600" />
        <span>AI Tư vấn</span>
      </button>

      {/* Cẩm Nang */}
      <button
        onClick={() => onNavigate('guide')}
        className={`flex flex-col items-center justify-center text-[11px] transition-colors py-1.5 px-2 cursor-pointer ${
          currentPage === 'guide' ? 'text-blue-700 font-bold' : 'text-slate-500 hover:text-blue-700'
        }`}
      >
        <BookOpen className={`w-5 h-5 mb-0.5 ${currentPage === 'guide' ? 'text-blue-600' : ''}`} />
        <span>Cẩm nang</span>
      </button>

      {/* Cart button */}
      <button
        onClick={() => onNavigate('cart')}
        className={`relative flex flex-col items-center justify-center text-[11px] font-semibold py-1.5 px-2 cursor-pointer ${
          currentPage === 'cart' ? 'text-blue-700 font-bold' : 'text-[#0F172A]'
        }`}
      >
        <div className="relative">
          <ShoppingBag
            className={`w-5 h-5 mb-0.5 transition-transform ${
              isCartShaking
                ? 'animate-cart-shake text-blue-600'
                : currentPage === 'cart'
                ? 'text-blue-600'
                : 'text-[#0F172A]'
            }`}
          />
          {totalItems > 0 && (
            <span
              key={totalItems}
              className={`absolute -top-1.5 -right-2 bg-blue-600 text-white text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm transition-transform ${
                isCartShaking ? 'animate-badge-pop scale-125' : ''
              }`}
            >
              {totalItems}
            </span>
          )}
        </div>
        <span className={isCartShaking || currentPage === 'cart' ? 'text-blue-700 font-bold' : ''}>Giỏ hàng</span>
      </button>
    </div>
  );
};
