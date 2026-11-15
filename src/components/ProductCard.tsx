import React from 'react';
import { Plus, Check, Eye, Heart } from 'lucide-react';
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
      className="group flex flex-col bg-white rounded-xl border border-[#233525]/10 overflow-hidden hover:border-[#233525]/25 hover:shadow-md transition-all duration-300 cursor-pointer text-left"
    >
      {/* Product Image Slot with 4:3 Aspect Ratio */}
      <div className="relative aspect-[4/3] bg-[#F2F1ED] overflow-hidden">
        <img
          src={getSafeImageUrl(product.image)}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />

        {/* Quiet 1-Line Text Kicker at top left if present (No rounded pill badge) */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#1B2F1F]/85 backdrop-blur-sm text-[#E7EFE8] text-xs font-medium px-2.5 py-1 rounded">
            {product.badge}
          </div>
        )}

        {/* Favorite Heart Button (Top Right) */}
        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={isFav ? `Bỏ lưu yêu thích cây ${product.name}` : `Thêm cây ${product.name} vào yêu thích`}
          title={isFav ? 'Bỏ yêu thích' : 'Yêu thích (Lưu lại)'}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm backdrop-blur-xs cursor-pointer ${
            isFav
              ? 'bg-white text-rose-600 scale-100 ring-2 ring-rose-500/30 shadow-md'
              : 'bg-white/85 hover:bg-white text-[#2B402E] hover:text-rose-600 opacity-90 sm:opacity-0 sm:group-hover:opacity-100'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform ${
              isFav ? 'fill-rose-500 text-rose-500 scale-110' : 'hover:scale-115'
            }`}
          />
        </button>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none sm:pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-white/95 text-[#182C1C] text-xs sm:text-sm font-semibold rounded-lg shadow-sm hover:bg-white transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Xem chi tiết</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Clean Unboxed Metadata with Typographic Separator */}
          <div className="flex items-center gap-2 text-xs text-[#5C7260] mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-xs text-[#446648]">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.height}</span>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-[#182B1C] line-clamp-1 group-hover:text-[#2A5E33] transition-colors">
            {product.name}
          </h3>

          <p className="text-xs sm:text-sm text-[#526855] line-clamp-2 mt-1.5 leading-relaxed font-sans">
            {product.shortDescription}
          </p>

          {/* Plant Care Attribute Specs - Clean unboxed text */}
          <div className="mt-3 pt-3 border-t border-[#233525]/8 flex items-center justify-between text-xs text-[#556958]">
            <span>{product.lightRequirement}</span>
            <span aria-hidden="true">·</span>
            <span>Tưới {product.watering}</span>
            <span aria-hidden="true">·</span>
            <span>Mệnh {product.fengShuiElement}</span>
          </div>
        </div>

        {/* Pricing and Action Row */}
        <div className="mt-4 pt-3 flex items-center justify-between border-t border-[#233525]/8 gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-bold font-mono text-[#182C1C] tabular-nums">
                {formatVND(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs sm:text-sm line-through text-[#849987] font-mono tabular-nums">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="text-xs text-[#697E6C] mt-0.5">
              ★ {product.rating} ({product.reviewCount} đánh giá)
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
            className={`px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              justAdded
                ? 'bg-[#295932] text-white shadow-sm'
                : 'bg-[#EEF2EC] hover:bg-[#1E3722] hover:text-white text-[#1E3722]'
            }`}
          >
            {justAdded ? (
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-white" />
                <span className="text-xs font-semibold hidden sm:inline">Đã thêm</span>
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Plus className="w-4 h-4" />
                <span className="text-xs font-semibold hidden sm:inline">Chọn mua</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
