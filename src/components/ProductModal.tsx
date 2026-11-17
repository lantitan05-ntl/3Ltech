import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Check,
  Droplets,
  SunMedium,
  Ruler,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Heart,
  Star,
  MessageSquareQuote,
  Reply,
  Send,
  CheckCircle2,
  Truck,
  MapPin,
  Clock
} from 'lucide-react';
import { PlantProduct, ProductReview } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatVND } from '../utils/format';
import { getStoredReviews, saveStoredReviews } from '../data/reviews';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

interface ProductModalProps {
  product: PlantProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, openCheckout, deliveryPreviewAddress, setDeliveryPreviewAddress } = useCart();
  const { currentUser } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<{ id: string; name: string; extraPrice: number } | undefined>(
    product?.potVariants?.[0]
  );
  const [activeTab, setActiveTab] = useState<'info' | 'care' | 'reviews'>('info');
  const [allReviews, setAllReviews] = useState<ProductReview[]>(() => getStoredReviews());

  // Customer review form states
  const [customerName, setCustomerName] = useState(currentUser?.fullName || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmittedNotice, setReviewSubmittedNotice] = useState(false);

  useEffect(() => {
    setSelectedVariant(product?.potVariants?.[0]);
    setQuantity(1);
    setActiveTab('info');
    setReviewSubmittedNotice(false);
  }, [product?.id]);

  useEffect(() => {
    if (currentUser?.fullName) {
      setCustomerName(currentUser.fullName);
    }
  }, [currentUser?.fullName]);

  useEffect(() => {
    const onReviewsUpdated = () => setAllReviews(getStoredReviews());
    window.addEventListener('3l-garden-reviews-updated', onReviewsUpdated);
    return () => window.removeEventListener('3l-garden-reviews-updated', onReviewsUpdated);
  }, []);

  const productReviews = useMemo(() => {
    if (!product) return [];
    return allReviews.filter((r) => r.productId === product.id && r.status === 'approved');
  }, [allReviews, product]);

  if (!product) return null;

  const handleSubmitCustomerReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `rev-${Date.now().toString().slice(-6)}`,
      productId: product.id,
      customerName: customerName.trim(),
      customerEmail: currentUser?.email,
      rating: reviewRating,
      title: reviewTitle.trim() || undefined,
      comment: reviewComment.trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      verifiedPurchase: Boolean(currentUser)
    };
    const updated = [newRev, ...allReviews];
    setAllReviews(updated);
    saveStoredReviews(updated);
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmittedNotice(true);
  };

  const currentExtra = selectedVariant?.extraPrice || 0;
  const unitPrice = product.price + currentExtra;
  const totalPrice = unitPrice * quantity;

  const shippingPreview = calculateShippingEstimate({
    city: deliveryPreviewAddress.city,
    district: deliveryPreviewAddress.district,
    address: deliveryPreviewAddress.address,
    product
  });

  const handleAddToCart = () => {
    const added = addToCart(product, quantity, selectedVariant);
    if (added) {
      onClose();
    }
  };

  const handleBuyNow = () => {
    const added = addToCart(product, quantity, selectedVariant);
    if (added) {
      onClose();
      openCheckout();
    }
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
                <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#182C1C] leading-snug">
                  {product.name}
                </h2>

                <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs sm:text-sm text-[#5E7361]">
                  <span>{product.vietnameseName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Độ khó: <strong className="text-[#182C1C]">{product.careLevel}</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Mệnh <strong className="text-[#2B5832]">{product.fengShuiElement}</strong></span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className="inline-flex items-center gap-1 text-amber-700 font-semibold hover:underline cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-[#5E7361] font-normal">({product.reviewCount} đánh giá)</span>
                  </button>
                </div>

                {/* Pricing Block */}
                <div className="mt-4 p-4 bg-[#F7F8F6] rounded-xl border border-[#2B402E]/10 flex items-baseline justify-between gap-2">
                  <div>
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[#182C1C] tabular-nums">
                      {formatVND(unitPrice)}
                    </span>
                    {product.originalPrice && (
                      <span className="ml-2 text-xs sm:text-sm line-through text-[#798E7B] font-mono tabular-nums">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm text-[#2F6537] font-semibold flex items-center gap-1 shrink-0">
                    <Check className="w-4 h-4" /> Sẵn hàng tại vườn
                  </span>
                </div>

                {/* Pot Variant Selection */}
                {product.potVariants && product.potVariants.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs sm:text-sm font-semibold text-[#182C1C] mb-2">
                      Lựa chọn chậu cảnh:
                    </label>
                    <div className="space-y-2">
                      {product.potVariants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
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

                {/* Tabs for Info vs Care vs Reviews */}
                <div className="mt-5 border-b border-[#2B402E]/10 flex flex-wrap gap-4 sm:gap-5 text-xs sm:text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('info')}
                    className={`pb-2.5 transition-colors cursor-pointer ${
                      activeTab === 'info'
                        ? 'border-b-2 border-[#1E3823] text-[#182C1C]'
                        : 'text-[#697E6C] hover:text-[#182C1C]'
                    }`}
                  >
                    Ý nghĩa & Đặc điểm
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('care')}
                    className={`pb-2.5 transition-colors cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-b-2 border-[#1E3823] text-[#182C1C]'
                        : 'text-[#697E6C] hover:text-[#182C1C]'
                    }`}
                  >
                    Hướng dẫn chăm sóc
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2.5 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      activeTab === 'reviews'
                        ? 'border-b-2 border-[#1E3823] text-[#182C1C]'
                        : 'text-[#697E6C] hover:text-[#182C1C]'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>Đánh giá ({productReviews.length})</span>
                  </button>
                </div>

                <div className="mt-3 text-xs sm:text-sm text-[#415344] leading-relaxed">
                  {activeTab === 'info' ? (
                    <div>
                      <p className="mb-2.5">{product.fullDescription}</p>
                      <div className="space-y-1.5 mt-2">
                        {product.benefits.map((b, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs sm:text-sm text-[#2A412E]">
                            <Sparkles className="w-4 h-4 text-[#3D7146] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : activeTab === 'care' ? (
                    <div className="space-y-2 bg-[#F8F9F7] p-4 rounded-xl border border-[#2B402E]/10">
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
                      <div className="text-[#24532B] bg-[#E8EFE9] p-2.5 rounded-lg">
                        <strong>Mẹo nghệ nhân: </strong>
                        <span>{product.careGuide.proTip}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Rating Summary */}
                      <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl font-serif font-bold text-[#182C1C]">
                            {product.rating.toFixed(1)}
                          </span>
                          <div>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= Math.round(product.rating)
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-stone-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-[11px] text-[#526855]">
                              Dựa trên {product.reviewCount} lượt đánh giá
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                          {productReviews.length} nhận xét đã duyệt
                        </span>
                      </div>

                      {/* Approved Reviews List */}
                      {productReviews.length === 0 ? (
                        <div className="p-4 text-center rounded-xl bg-[#F8F9F7] border border-[#2B402E]/10 text-xs text-[#5E7361]">
                          <MessageSquareQuote className="w-6 h-6 mx-auto mb-1 opacity-50" />
                          <p>Chưa có bình luận chi tiết nào cho tác phẩm này. Hãy là người đầu tiên chia sẻ cảm nhận!</p>
                        </div>
                      ) : (
                        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                          {productReviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="p-3 rounded-xl bg-[#F8F9F7] border border-[#2B402E]/10 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-bold text-xs text-[#182C1C]">{rev.customerName}</span>
                                  {rev.verifiedPurchase && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                                      <CheckCircle2 className="w-3 h-3" /> Đã mua hàng
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-[#697E6C]">
                                  {new Date(rev.createdAt).toLocaleDateString('vi-VN')}
                                </span>
                              </div>
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star
                                    key={s}
                                    className={`w-3 h-3 ${
                                      s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                                    }`}
                                  />
                                ))}
                                {rev.title && (
                                  <span className="ml-1.5 font-semibold text-xs text-[#182C1C]">{rev.title}</span>
                                )}
                              </div>
                              <p className="text-xs text-[#3E5542]">{rev.comment}</p>
                              {rev.adminReply && (
                                <div className="mt-1.5 p-2.5 rounded-lg bg-[#EBF1EC] border border-emerald-700/15 text-[11px]">
                                  <div className="font-bold text-[#1B3A21] flex items-center gap-1 mb-0.5">
                                    <Reply className="w-3 h-3 text-emerald-700" />
                                    <span>Phản hồi từ 3L Garden:</span>
                                  </div>
                                  <p className="text-[#2E4933]">{rev.adminReply}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Customer Review Form */}
                      <form
                        onSubmit={handleSubmitCustomerReview}
                        className="p-3.5 rounded-xl bg-white border border-[#2B402E]/15 space-y-2.5"
                      >
                        <div className="text-xs font-bold text-[#182C1C]">Gửi đánh giá của bạn</div>
                        {reviewSubmittedNotice && (
                          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>Cảm ơn bạn! Đánh giá đã được gửi và đang chờ Admin phê duyệt hiển thị.</span>
                          </div>
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Tên của bạn *"
                            className="flex-1 min-w-[140px] px-3 py-1.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-lg text-xs"
                          />
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setReviewRating(s)}
                                className="p-0.5 cursor-pointer"
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    s <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                        <input
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="Tiêu đề ngắn (tùy chọn)"
                          className="w-full px-3 py-1.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-lg text-xs"
                        />
                        <div className="flex gap-2">
                          <textarea
                            rows={2}
                            required
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="Chia sẻ cảm nhận về dáng cây, chậu gốm hoặc dịch vụ giao hàng..."
                            className="flex-1 px-3 py-1.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-lg text-xs"
                          />
                          <button
                            type="submit"
                            className="px-3.5 py-2 bg-[#1C3320] hover:bg-[#28482E] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 self-end cursor-pointer shrink-0"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Gửi</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity Stepper, Pre-Order Shipping Preview & Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#2B402E]/10 space-y-3.5">
                {/* Pre-Order Delivery Time Estimator */}
                <div className="p-3 rounded-xl bg-[#F4F7F3] border border-[#2B402E]/12 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#182C1C] flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#2C5E35]" />
                      <span>Dự kiến thời gian giao theo địa chỉ</span>
                    </span>
                    <span className="font-mono font-bold text-[#23592C] bg-white px-2 py-0.5 rounded-md border border-emerald-700/20">
                      {shippingPreview.durationLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={deliveryPreviewAddress.city}
                      onChange={(e) =>
                        setDeliveryPreviewAddress((prev) => ({ ...prev, city: e.target.value }))
                      }
                      className="px-2.5 py-1.5 bg-white border border-[#2B402E]/15 rounded-lg text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732] cursor-pointer"
                    >
                      <option value="Hải Phòng">TP. Hải Phòng</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Quảng Ninh">Quảng Ninh</option>
                      <option value="Hải Dương">Hải Dương</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Tỉnh khác">Tỉnh / Thành khác</option>
                    </select>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-[#647D68] absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={deliveryPreviewAddress.address}
                        onChange={(e) =>
                          setDeliveryPreviewAddress((prev) => ({
                            ...prev,
                            address: e.target.value,
                            district: prev.city === 'Hải Phòng' ? prev.district : ''
                          }))
                        }
                        placeholder="Nhập quận/huyện hoặc địa chỉ..."
                        className="w-full pl-7 pr-2.5 py-1.5 bg-white border border-[#2B402E]/15 rounded-lg text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[#455C49]">
                    <span className="flex items-center gap-1 font-medium text-[#224A29]">
                      <Clock className="w-3 h-3 shrink-0" />
                      {shippingPreview.estimatedDateRange}
                    </span>
                    <span className="text-[#5C7260]">{shippingPreview.zoneLabel}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs sm:text-sm text-[#526855] font-medium">Số lượng:</span>
                    <div className="flex items-center border border-[#2B402E]/20 rounded-xl bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-1.5 text-base text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3.5 py-1.5 text-sm font-mono font-bold text-[#182C1C] min-w-9 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-1.5 text-base text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-[#6A7E6C] block">Tổng tiền</span>
                    <span className="text-xl font-bold font-mono text-[#182C1C] tabular-nums">
                      {formatVND(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-[#EEF2EC] hover:bg-[#DEE5DC] text-[#1E3823] font-semibold text-xs sm:text-sm rounded-xl border border-[#2B402E]/15 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Thêm Giỏ Hàng</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-[#1C3320] hover:bg-[#28482E] text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm transition-all active:scale-98 cursor-pointer whitespace-nowrap"
                  >
                    <span>Mua Ngay</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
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
