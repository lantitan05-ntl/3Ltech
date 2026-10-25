import React from 'react';
import { Home, Sprout, ShoppingBag, BookOpen, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAiChat } from '../context/AiChatContext';
import { PageId } from '../types';

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId, catId?: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPage, onNavigate }) => {
  const { totalItems, openCart, isCartShaking } = useCart();
  const { openChat } = useAiChat();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#2B402E]/10 md:hidden h-14 flex items-center justify-around px-1 shadow-lg">
      {/* Trang Chủ */}
      <button
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center text-[10px] transition-colors py-1 px-1.5 cursor-pointer ${
          currentPage === 'home' ? 'text-[#1D4A27] font-bold' : 'text-[#48604C] hover:text-[#182C1C]'
        }`}
      >
        <Home className={`w-4 h-4 mb-0.5 ${currentPage === 'home' ? 'text-[#246132]' : ''}`} />
        <span>Trang chủ</span>
      </button>

      {/* Cây Cảnh (Sản Phẩm) */}
      <button
        onClick={() => onNavigate('products')}
        className={`flex flex-col items-center justify-center text-[10px] transition-colors py-1 px-1.5 cursor-pointer ${
          currentPage === 'products' ? 'text-[#1D4A27] font-bold' : 'text-[#48604C] hover:text-[#182C1C]'
        }`}
      >
        <Sprout className={`w-4 h-4 mb-0.5 ${currentPage === 'products' ? 'text-[#246132]' : ''}`} />
        <span>Cây cảnh</span>
      </button>

      {/* AI Chat Consultation */}
      <button
        onClick={() => openChat()}
        className="flex flex-col items-center justify-center text-[10px] text-[#24592F] font-semibold transition-colors py-1 px-1.5 cursor-pointer"
      >
        <div className="relative">
          <Sparkles className="w-4 h-4 mb-0.5 text-[#2B6635] animate-pulse" />
          <span className="absolute -top-0.5 -right-1 w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
        </div>
        <span>AI Tư vấn</span>
      </button>

      {/* Sổ Tay Chăm Cây */}
      <button
        onClick={() => onNavigate('guide')}
        className={`flex flex-col items-center justify-center text-[10px] transition-colors py-1 px-1.5 cursor-pointer ${
          currentPage === 'guide' ? 'text-[#1D4A27] font-bold' : 'text-[#48604C] hover:text-[#182C1C]'
        }`}
      >
        <BookOpen className={`w-4 h-4 mb-0.5 ${currentPage === 'guide' ? 'text-[#246132]' : ''}`} />
        <span>Sổ tay</span>
      </button>

      {/* Cart button with prominent badge & gentle shake */}
      <button
        onClick={openCart}
        className="relative flex flex-col items-center justify-center text-[10px] text-[#1A3420] font-semibold py-1 px-1.5 cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag
            className={`w-4 h-4 mb-0.5 transition-transform ${
              isCartShaking ? 'animate-cart-shake text-[#2D7A3A]' : 'text-[#1A3420]'
            }`}
          />
          {totalItems > 0 && (
            <span
              key={totalItems}
              className={`absolute -top-1.5 -right-2 bg-[#2B6635] text-white text-[9px] font-mono font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm transition-transform ${
                isCartShaking ? 'animate-badge-pop bg-[#43A047] scale-125' : ''
              }`}
            >
              {totalItems}
            </span>
          )}
        </div>
        <span className={isCartShaking ? 'text-[#2D7A3A] font-bold' : ''}>Giỏ hàng</span>
      </button>
    </div>
  );
};
