import React, { useState } from 'react';
import { X, Check, Droplets, SunMedium, Ruler, Sparkles, HeartHandshake, ShieldCheck, ShoppingBag, ArrowRight, Heart } from 'lucide-react';
import { PlantProduct } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatVND } from '../utils/format';

interface ProductModalProps {
  product: PlantProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, openCheckout } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<{ id: string; name: string; extraPrice: number } | undefined>(
    product?.potVariants?.[0]
  );
  const [activeTab, setActiveTab] = useState<'info' | 'care'>('info');

  if (!product) return null;

  const currentExtra = selectedVariant?.extraPrice || 0;
  const unitPrice = product.price + currentExtra;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    onClose();
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    onClose();
    openCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#526855] min-w-0 pr-2">
            <span className="font-semibold uppercase tracking-wider text-[#315736] shrink-0">{product.categoryLabel}</span>
            <span aria-hidden="true" className="shrink-0">·</span>
            <span className="truncate">{product.scientificName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleFavorite(product)}
              aria-label={isFavorite(product.id) ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
              title={isFavorite(product.id) ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
              className={`p-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-xs font-medium ${
                isFavorite(product.id)
                  ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                  : 'text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite(product.id) ? 'fill-rose-500 text-rose-500 scale-110' : ''
                }`}
              />
              <span className="hidden sm:inline text-[11px]">
                {isFavorite(product.id) ? 'Đã yêu thích' : 'Yêu thích'}
              </span>
            </button>
            <button
              onClick={onClose}
              aria-label="Đóng chi tiết"
              className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {/* Left: Product Visual */}
            <div className="md:col-span-6 flex flex-col">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F2F1EC] border border-[#2B402E]/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-[#1C3320]/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Plant Specs Quick Bar */}
              <div className="mt-4 grid grid-cols-3 gap-2 p-3 bg-[#F8F9F7] rounded-xl border border-[#2B402E]/10 text-center text-xs">
                <div className="flex flex-col items-center">
                  <SunMedium className="w-4 h-4 text-[#446C49] mb-1" />
                  <span className="font-semibold text-[#182C1C]">{product.lightRequirement}</span>
                  <span className="text-[10px] text-[#697E6C]">Ánh sáng</span>
                </div>
                <div className="flex flex-col items-center border-x border-[#2B402E]/10">
                  <Droplets className="w-4 h-4 text-[#446C49] mb-1" />
                  <span className="font-semibold text-[#182C1C]">{product.watering}</span>
                  <span className="text-[10px] text-[#697E6C]">Tưới nước</span>
                </div>
                <div className="flex flex-col items-center">
                  <Ruler className="w-4 h-4 text-[#446C49] mb-1" />
                  <span className="font-semibold text-[#182C1C]">{product.height}</span>
                  <span className="text-[10px] text-[#697E6C]">Chiều cao</span>
                </div>
              </div>
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="text-base sm:text-xl font-serif font-bold text-[#182C1C] leading-snug">
                  {product.name}
                </h2>

                <div className="flex items-center gap-2 mt-1.5 text-xs text-[#5E7361]">
                  <span>{product.vietnameseName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Độ khó: <strong className="text-[#182C1C]">{product.careLevel}</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Mệnh <strong className="text-[#2B5832]">{product.fengShuiElement}</strong></span>
                </div>

                {/* Pricing Block */}
                <div className="mt-4 p-4 bg-[#F7F8F6] rounded-xl border border-[#2B402E]/10 flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-bold font-mono text-[#182C1C] tabular-nums">
                      {formatVND(unitPrice)}
                    </span>
                    {product.originalPrice && (
                      <span className="ml-2 text-xs line-through text-[#798E7B] font-mono tabular-nums">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#2F6537] font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Sẵn hàng tại vườn
                  </span>
                </div>

                {/* Pot Variant Selection */}
                {product.potVariants && product.potVariants.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-[#182C1C] mb-2">
                      Lựa chọn chậu cảnh:
                    </label>
                    <div className="space-y-1.5">
                      {product.potVariants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`w-full p-2.5 rounded-lg border text-left text-xs flex items-center justify-between transition-all cursor-pointer ${
                            selectedVariant?.id === variant.id
                              ? 'bg-[#EBF1EC] border-[#2C5E35] text-[#182C1C] font-semibold'
                              : 'bg-white border-[#2B402E]/15 text-[#425745] hover:bg-[#F8F9F7]'
                          }`}
                        >
                          <span>{variant.name}</span>
                          <span className="font-mono text-[#2C5E35] font-semibold">
                            {variant.extraPrice > 0 ? `+${formatVND(variant.extraPrice)}` : 'Đã bao gồm'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tabs for Info vs Care */}
                <div className="mt-5 border-b border-[#2B402E]/10 flex gap-4 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`pb-2 transition-colors cursor-pointer ${
                      activeTab === 'info'
                        ? 'border-b-2 border-[#1E3823] text-[#182C1C]'
                        : 'text-[#697E6C] hover:text-[#182C1C]'
                    }`}
                  >
                    Ý nghĩa & Đặc điểm
                  </button>
                  <button
                    onClick={() => setActiveTab('care')}
                    className={`pb-2 transition-colors cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-b-2 border-[#1E3823] text-[#182C1C]'
                        : 'text-[#697E6C] hover:text-[#182C1C]'
                    }`}
                  >
                    Hướng dẫn chăm sóc
                  </button>
                </div>

                <div className="mt-3 text-xs text-[#415344] leading-relaxed">
                  {activeTab === 'info' ? (
                    <div>
                      <p className="mb-2.5">{product.fullDescription}</p>
                      <div className="space-y-1.5 mt-2">
                        {product.benefits.map((b, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-[#2A412E]">
                            <Sparkles className="w-3.5 h-3.5 text-[#3D7146] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 bg-[#F8F9F7] p-3.5 rounded-lg border border-[#2B402E]/10">
                      <div>
                        <strong className="text-[#182C1C]">Nắng & Sáng: </strong>
                        <span>{product.careGuide.light}</span>
                      </div>
                      <div>
                        <strong className="text-[#182C1C]">Lượng Nước: </strong>
                        <span>{product.careGuide.water}</span>
                      </div>
                      <div>
                        <strong className="text-[#182C1C]">Giá Thể: </strong>
                        <span>{product.careGuide.soil}</span>
                      </div>
                      <div>
                        <strong className="text-[#182C1C]">Dinh Dưỡng: </strong>
                        <span>{product.careGuide.fertilizer}</span>
                      </div>
                      <div className="text-[#24532B] bg-[#E8EFE9] p-2 rounded">
                        <strong>Mẹo nghệ nhân: </strong>
                        <span>{product.careGuide.proTip}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity Stepper & Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#2B402E]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#526855] font-medium">Số lượng:</span>
                    <div className="flex items-center border border-[#2B402E]/20 rounded-lg bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-2.5 py-1 text-sm text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-mono font-bold text-[#182C1C] min-w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-2.5 py-1 text-sm text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-[#6A7E6C] block">Tổng tiền</span>
                    <span className="text-lg font-bold font-mono text-[#182C1C] tabular-nums">
                      {formatVND(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-3 bg-[#EEF2EC] hover:bg-[#DEE5DC] text-[#1E3823] font-semibold text-[11px] sm:text-xs rounded-xl border border-[#2B402E]/15 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Thêm Giỏ Hàng</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-3 bg-[#1C3320] hover:bg-[#28482E] text-white font-semibold text-[11px] sm:text-xs rounded-xl shadow-sm transition-all active:scale-98 cursor-pointer whitespace-nowrap"
                  >
                    <span>Mua Ngay</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  </button>
                </div>

                {/* Trust guarantee inside purchase module */}
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#556957] pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#326338]" /> 30 ngày bảo dưỡng
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="flex items-center gap-1">
                    <HeartHandshake className="w-3.5 h-3.5 text-[#326338]" /> Kiểm tra trước khi nhận
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
