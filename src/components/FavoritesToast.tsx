import React from 'react';
import { Heart, X, ArrowRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { PageId } from '../types';

interface FavoritesToastProps {
  onNavigate: (page: PageId) => void;
}

export const FavoritesToast: React.FC<FavoritesToastProps> = ({ onNavigate }) => {
  const { recentNotice, clearNotice } = useFavorites();

  if (!recentNotice) return null;

  const isAdded = recentNotice.type === 'added';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-18 md:bottom-6 right-4 sm:right-6 z-50 max-w-sm w-[calc(100vw-2rem)] animate-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      <div className="bg-[#0B1F3A] text-white rounded-xl shadow-2xl border border-white/10 p-3.5 flex items-center justify-between gap-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              isAdded ? 'bg-rose-500/20 text-rose-400' : 'bg-white/10 text-slate-300'
            }`}
          >
            <Heart className={`w-4 h-4 ${isAdded ? 'fill-rose-500 text-rose-500' : ''}`} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate leading-tight">
              {recentNotice.message}
            </p>
            {isAdded && (
              <span className="text-[11px] text-sky-300 block">
                Đã đồng bộ vào danh sách thiết bị Yêu Thích
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isAdded && (
            <button
              onClick={() => {
                clearNotice();
                onNavigate('favorites');
              }}
              className="text-[11px] font-semibold text-sky-300 hover:text-white px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Xem</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
          <button
            onClick={clearNotice}
            aria-label="Đóng"
            className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
