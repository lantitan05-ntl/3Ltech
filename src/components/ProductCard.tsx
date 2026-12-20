import React from 'react';
import { Plus, Check, Heart } from 'lucide-react';
import { PlantProduct } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatVND } from '../utils/format';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

interface ProductCardProps {
  product: PlantProduct;
  onOpenDetails: (product: PlantProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [justAdded, setJustAdded] = React.useState(false);
  const isFav = isFavorite(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = addToCart(product, 1);
    if (added) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <div
      onClick={() => onOpenDetails(product)}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-blue-300 hover:shadow-md transition-all duration-300 cursor-pointer text-left h-full"
    >
      {/* Compact Product Image Slot */}
      <div className="relative h-36 sm:h-40 bg-[#F8FAFC] overflow-hidden border-b border-slate-100 p-3 flex items-center justify-center">
        <img
          src={getSafeImageUrl(product.image)}
          alt={product.name}
          className="max-h-full max-w-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />

        {product.badge && (
          <span className="absolute top-3 left-3 text-[11px] font-medium text-[#0B1F3A] bg-white/95 border border-slate-200/90 px-2.5 py-0.5 rounded-md shadow-2xs">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={isFav ? `Bỏ lưu yêu thích ${product.name}` : `Thêm ${product.name} vào yêu thích`}
          title={isFav ? 'Bỏ yêu thích' : 'Yêu thích'}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isFav
              ? 'bg-white text-rose-600 shadow-sm ring-1 ring-rose-200'
              : 'bg-white/90 hover:bg-white text-slate-500 hover:text-rose-600 shadow-2xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Crisp Uncluttered Body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="uppercase tracking-wider font-semibold text-blue-700">
              {product.categoryLabel}
            </span>
            {product.height && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{product.height}</span>
              </>
            )}
          </div>

          <h3 className="text-base font-semibold text-[#0F172A] line-clamp-1 group-hover:text-blue-700 transition-colors">
            {product.name}
          </h3>

          <p className="text-xs sm:text-[13px] text-slate-500 line-clamp-2 leading-relaxed">
            {product.vietnameseName || product.shortDescription}
          </p>
        </div>

        {/* Hairline Price & Action Footer */}
        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-base sm:text-lg font-bold font-mono text-[#0F172A] tabular-nums">
                {formatVND(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs line-through text-slate-400 font-mono tabular-nums">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              ★ {product.rating} ({product.reviewCount})
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
            className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Đã thêm</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Mua</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
