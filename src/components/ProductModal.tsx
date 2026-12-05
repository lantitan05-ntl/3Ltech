import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Check,
  Activity,
  Wifi,
  Scale,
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
  Clock,
  Pencil,
  Trash2,
  LogIn
} from 'lucide-react';
import { PlantProduct, ProductReview } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatVND } from '../utils/format';
import { getStoredReviews, saveStoredReviews } from '../data/reviews';
import { calculateShippingEstimate } from '../utils/shippingEstimate';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

interface ProductModalProps {
  product: PlantProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, openCheckout, deliveryPreviewAddress, setDeliveryPreviewAddress } = useCart();
  const { currentUser, openAuth } = useAuth();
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

  // Own-review inline edit states
  const [editingOwnReviewId, setEditingOwnReviewId] = useState<string | null>(null);
  const [editOwnRating, setEditOwnRating] = useState(5);
  const [editOwnTitle, setEditOwnTitle] = useState('');
  const [editOwnComment, setEditOwnComment] = useState('');

  useEffect(() => {
    setSelectedVariant(product?.potVariants?.[0]);
    setQuantity(1);
    setActiveTab('info');
    setReviewSubmittedNotice(false);
    setEditingOwnReviewId(null);
  }, [product?.id]);

  useEffect(() => {
    if (currentUser?.fullName) {
      setCustomerName(currentUser.fullName);
    }
  }, [currentUser?.fullName]);

  useEffect(() => {
    const onReviewsUpdated = () => setAllReviews(getStoredReviews());
    window.addEventListener('3l-tech-reviews-updated', onReviewsUpdated);
    return () => window.removeEventListener('3l-tech-reviews-updated', onReviewsUpdated);
  }, []);

  const isOwnReview = (rev: ProductReview) => {
    if (!currentUser) return false;
    if (rev.userId && rev.userId === currentUser.id) return true;
    if (
      rev.customerEmail &&
      currentUser.email &&
      rev.customerEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
    ) {
      return true;
    }
    return false;
  };

  const productReviews = useMemo(() => {
    if (!product) return [];
    return allReviews.filter(
      (r) => r.productId === product.id && (r.status === 'approved' || isOwnReview(r))
    );
  }, [allReviews, product, currentUser?.id, currentUser?.email]);

  if (!product) return null;

  const handleSubmitCustomerReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      openAuth('login', 'Vui lòng đăng nhập tài khoản để gửi và quản lý đánh giá của bạn.');
      return;
    }
    if (!customerName.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `rev-${Date.now().toString().slice(-6)}`,
      productId: product.id,
      userId: currentUser.id,
      customerName: customerName.trim(),
      customerEmail: currentUser.email,
      rating: reviewRating,
      title: reviewTitle.trim() || undefined,
      comment: reviewComment.trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      verifiedPurchase: true
    };
    const updated = [newRev, ...allReviews];
    setAllReviews(updated);
    saveStoredReviews(updated);
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmittedNotice(true);
  };

  const handleStartEditOwnReview = (rev: ProductReview) => {
    if (!isOwnReview(rev)) return;
    setEditingOwnReviewId(rev.id);
    setEditOwnRating(rev.rating);
    setEditOwnTitle(rev.title || '');
    setEditOwnComment(rev.comment);
  };

  const handleSaveEditOwnReview = (e: React.FormEvent, revId: string) => {
    e.preventDefault();
    if (!editOwnComment.trim()) return;
    const target = allReviews.find((r) => r.id === revId);
    if (!target || !isOwnReview(target)) return;

    const updated = allReviews.map((r) =>
      r.id === revId
        ? {
            ...r,
            rating: editOwnRating,
            title: editOwnTitle.trim() || undefined,
            comment: editOwnComment.trim()
          }
        : r
    );
    setAllReviews(updated);
    saveStoredReviews(updated);
    setEditingOwnReviewId(null);
  };

  const handleDeleteOwnReview = (rev: ProductReview) => {
    if (!isOwnReview(rev)) return;
    const updated = allReviews.filter((r) => r.id !== rev.id);
    setAllReviews(updated);
    saveStoredReviews(updated);
    if (editingOwnReviewId === rev.id) {
      setEditingOwnReviewId(null);
    }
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F4F7FB]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-slate-600 min-w-0 pr-2">
            <span className="font-semibold uppercase tracking-wider text-blue-700 shrink-0">{product.categoryLabel}</span>
            <span aria-hidden="true" className="shrink-0">·</span>
            <span className="truncate font-mono">{product.scientificName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleFavorite(product)}
              aria-label={isFavorite(product.id) ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
              title={isFavorite(product.id) ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
              className={`p-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-xs font-medium ${
                isFavorite(product.id)
                  ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                  : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-200/60'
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
              className="p-1.5 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-200/60 transition-colors cursor-pointer"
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
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-slate-200 p-4">
                <img
                  src={getSafeImageUrl(product.image)}
                  alt={product.name}
                  className="w-full h-full object-contain object-center"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-[#0B1F3A]/90 backdrop-blur-sm text-sky-200 text-xs font-medium px-3 py-1 rounded">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Network & Telecom Specs Quick Bar */}
              <div className="mt-4 grid grid-cols-3 gap-2 p-3 bg-[#F4F7FB] rounded-xl border border-slate-200 text-center text-xs">
                <div className="flex flex-col items-center px-1">
                  <Wifi className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="font-semibold text-[#0F172A] line-clamp-1">{product.lightRequirement}</span>
                  <span className="text-[10px] text-slate-500">Chuẩn kết nối</span>
                </div>
                <div className="flex flex-col items-center border-x border-slate-200 px-1">
                  <Activity className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="font-semibold text-[#0F172A] line-clamp-1">{product.watering}</span>
                  <span className="text-[10px] text-slate-500">Thông lượng / Công suất</span>
                </div>
                <div className="flex flex-col items-center px-1">
                  <Scale className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="font-semibold text-[#0F172A] line-clamp-1">{product.height}</span>
                  <span className="text-[10px] text-slate-500">Kích thước / Lắp đặt</span>
                </div>
              </div>
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#0F172A] leading-snug">
                  {product.name}
                </h2>

                <div className="mt-1.5 px-3 py-2 rounded-lg bg-blue-50/75 border border-blue-100 text-xs sm:text-sm font-medium text-blue-900 leading-snug">
                  <div>{product.vietnameseName}</div>
                  {product.scientificName && product.scientificName !== product.vietnameseName && (
                    <div className="text-[11px] font-mono text-slate-600 mt-0.5">{product.scientificName}</div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm text-slate-600">
                  <span>Phân khúc: <strong className="text-[#0F172A]">{product.careLevel}</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Dòng thiết bị: <strong className="text-blue-700">{product.fengShuiElement}</strong></span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-slate-500 font-normal">({product.reviewCount} đánh giá)</span>
                  </button>
                </div>

                {/* Pricing Block */}
                <div className="mt-4 p-4 bg-[#F4F7FB] rounded-xl border border-slate-200 flex items-baseline justify-between gap-2">
                  <div>
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[#0F172A] tabular-nums">
                      {formatVND(unitPrice)}
                    </span>
                    {product.originalPrice && (
                      <span className="ml-2 text-xs sm:text-sm line-through text-slate-400 font-mono tabular-nums">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500 font-medium shrink-0">
                    Chính hãng · Bảo hành 24–36T
                  </span>
                </div>

                {/* Combo / Kit Variant Selection */}
                {product.potVariants && product.potVariants.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-2">
                      Lựa chọn phiên bản / Combo đi kèm:
                    </label>
                    <div className="space-y-2">
                      {product.potVariants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                            selectedVariant?.id === variant.id
                              ? 'bg-blue-50/80 border-blue-600 text-[#0F172A] font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{variant.name}</span>
                          <span className="font-mono text-blue-700 font-semibold shrink-0 ml-2">
                            {variant.extraPrice > 0 ? `+${formatVND(variant.extraPrice)}` : 'Tiêu chuẩn'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tabs for Info vs Setup Guide vs Reviews */}
                <div className="mt-5 border-b border-slate-200 flex flex-wrap gap-4 sm:gap-5 text-xs sm:text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('info')}
                    className={`pb-2.5 transition-colors cursor-pointer ${
                      activeTab === 'info'
                        ? 'border-b-2 border-blue-700 text-blue-700'
                        : 'text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    Thông số & Tính năng
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('care')}
                    className={`pb-2.5 transition-colors cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-b-2 border-blue-700 text-blue-700'
                        : 'text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    Cấu hình & Bảo quản
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2.5 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      activeTab === 'reviews'
                        ? 'border-b-2 border-blue-700 text-blue-700'
                        : 'text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>Đánh giá ({productReviews.length})</span>
                  </button>
                </div>

                <div className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeTab === 'info' ? (
                    <div>
                      <p className="mb-2.5">{product.fullDescription}</p>
                      <div className="space-y-1.5 mt-2">
                        {product.benefits.map((b, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-700">
                            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : activeTab === 'care' ? (
                    <div className="space-y-2 bg-[#F4F7FB] p-4 rounded-xl border border-slate-200">
                      <div>
                        <strong className="text-[#0F172A]">Chuẩn phát & Phần cứng: </strong>
                        <span>{product.careGuide.light}</span>
                      </div>
                      <div>
                        <strong className="text-[#0F172A]">Cổng kết nối & Băng thông: </strong>
                        <span>{product.careGuide.water}</span>
                      </div>
                      <div>
                        <strong className="text-[#0F172A]">Bảo mật & Quản trị: </strong>
                        <span>{product.careGuide.soil}</span>
                      </div>
                      <div>
                        <strong className="text-[#0F172A]">Nguồn điện & Hạ tầng: </strong>
                        <span>{product.careGuide.fertilizer}</span>
                      </div>
                      <div className="text-blue-900 bg-blue-50 border border-blue-200 p-2.5 rounded-lg">
                        <strong>Mẹo kỹ sư mạng: </strong>
                        <span>{product.careGuide.proTip}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Rating Summary */}
                      <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl font-serif font-bold text-[#0F172A]">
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
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-[11px] text-slate-600">
                              Dựa trên {product.reviewCount} lượt đánh giá
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-[#0F172A] bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                          {productReviews.length} nhận xét đã duyệt
                        </span>
                      </div>

                      {/* Approved & Own Reviews List */}
                      {productReviews.length === 0 ? (
                        <div className="p-4 text-center rounded-xl bg-[#F4F7FB] border border-slate-200 text-xs text-slate-500">
                          <MessageSquareQuote className="w-6 h-6 mx-auto mb-1 opacity-50" />
                          <p>Chưa có bình luận chi tiết nào cho thiết bị này. Hãy là người đầu tiên chia sẻ trải nghiệm!</p>
                        </div>
                      ) : (
                        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                          {productReviews.map((rev) => {
                            const owned = isOwnReview(rev);
                            const isEditingThis = editingOwnReviewId === rev.id;
                            return (
                              <div
                                key={rev.id}
                                className="p-3 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-1.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="font-bold text-xs text-[#0F172A]">{rev.customerName}</span>
                                    {rev.verifiedPurchase && (
                                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                                        <CheckCircle2 className="w-3 h-3" /> Đã mua hàng
                                      </span>
                                    )}
                                    {owned && rev.status === 'pending' && (
                                      <span className="text-[10px] font-semibold text-blue-800 bg-blue-100 px-1.5 py-0.5 rounded">
                                        Chờ duyệt
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span className="text-[10px] text-slate-500">
                                      {new Date(rev.createdAt).toLocaleDateString('vi-VN')}
                                    </span>
                                    {owned && !isEditingThis && (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => handleStartEditOwnReview(rev)}
                                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white hover:bg-blue-50 text-blue-700 border border-slate-200 text-[10px] font-semibold cursor-pointer"
                                          title="Sửa đánh giá của bạn"
                                        >
                                          <Pencil className="w-2.5 h-2.5" />
                                          <span>Sửa</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteOwnReview(rev)}
                                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white hover:bg-red-50 text-red-600 border border-slate-200 text-[10px] font-semibold cursor-pointer"
                                          title="Xóa đánh giá của bạn"
                                        >
                                          <Trash2 className="w-2.5 h-2.5" />
                                          <span>Xóa</span>
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>

                                {isEditingThis ? (
                                  <form
                                    onSubmit={(e) => handleSaveEditOwnReview(e, rev.id)}
                                    className="space-y-2 pt-1"
                                  >
                                    <div className="flex items-center gap-1">
                                      {[1, 2, 3, 4, 5].map((s) => (
                                        <button
                                          key={s}
                                          type="button"
                                          onClick={() => setEditOwnRating(s)}
                                          className="p-0.5 cursor-pointer"
                                        >
                                          <Star
                                            className={`w-4 h-4 ${
                                              s <= editOwnRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                                            }`}
                                          />
                                        </button>
                                      ))}
                                    </div>
                                    <input
                                      type="text"
                                      value={editOwnTitle}
                                      onChange={(e) => setEditOwnTitle(e.target.value)}
                                      placeholder="Tiêu đề ngắn (tùy chọn)"
                                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                                    />
                                    <textarea
                                      rows={2}
                                      required
                                      value={editOwnComment}
                                      onChange={(e) => setEditOwnComment(e.target.value)}
                                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                                    />
                                    <div className="flex items-center justify-end gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => setEditingOwnReviewId(null)}
                                        className="px-2.5 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg text-[11px] font-semibold cursor-pointer"
                                      >
                                        Hủy
                                      </button>
                                      <button
                                        type="submit"
                                        className="px-3 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-[11px] font-semibold cursor-pointer"
                                      >
                                        Lưu thay đổi
                                      </button>
                                    </div>
                                  </form>
                                ) : (
                                  <>
                                    <div className="flex items-center gap-0.5">
                                      {[1, 2, 3, 4, 5].map((s) => (
                                        <Star
                                          key={s}
                                          className={`w-3 h-3 ${
                                            s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                                          }`}
                                        />
                                      ))}
                                      {rev.title && (
                                        <span className="ml-1.5 font-semibold text-xs text-[#0F172A]">{rev.title}</span>
                                      )}
                                    </div>
                                    <p className="text-xs text-slate-700">{rev.comment}</p>
                                  </>
                                )}

                                {rev.adminReply && (
                                  <div className="mt-1.5 p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px]">
                                    <div className="font-bold text-[#0F172A] flex items-center gap-1 mb-0.5">
                                      <Reply className="w-3 h-3 text-blue-600" />
                                      <span>Phản hồi từ 3L Tech:</span>
                                    </div>
                                    <p className="text-slate-700">{rev.adminReply}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Customer Review Form (Authenticated per account) */}
                      {!currentUser ? (
                        <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                          <span className="text-xs text-slate-600">
                            Đăng nhập tài khoản để gửi đánh giá (chỉ chủ tài khoản mới được sửa hoặc xóa đánh giá của mình).
                          </span>
                          <button
                            type="button"
                            onClick={() => openAuth('login', 'Đăng nhập tài khoản để gửi đánh giá sản phẩm.')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg shrink-0 cursor-pointer"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>Đăng nhập</span>
                          </button>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleSubmitCustomerReview}
                          className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5"
                        >
                          <div className="text-xs font-bold text-[#0F172A]">Gửi đánh giá của bạn</div>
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
                              className="flex-1 min-w-[140px] px-3 py-1.5 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs"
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
                                      s <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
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
                            className="w-full px-3 py-1.5 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs"
                          />
                          <div className="flex gap-2">
                            <textarea
                              rows={2}
                              required
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              placeholder="Chia sẻ cảm nhận về độ phủ sóng Wi-Fi, tốc độ hoặc hình ảnh Camera Tapo..."
                              className="flex-1 px-3 py-1.5 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs"
                            />
                            <button
                              type="submit"
                              className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 self-end cursor-pointer shrink-0"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>Gửi</span>
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity Stepper, Pre-Order Shipping Preview & Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-200 space-y-3.5">
                {/* Pre-Order Delivery Time Estimator */}
                <div className="p-3 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-blue-600" />
                      <span>Dự kiến thời gian giao theo địa chỉ</span>
                    </span>
                    <span className="font-mono font-bold text-[#0F172A] bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      {shippingPreview.durationLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={deliveryPreviewAddress.city}
                      onChange={(e) =>
                        setDeliveryPreviewAddress((prev) => ({ ...prev, city: e.target.value }))
                      }
                      className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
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
                      <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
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
                        className="w-full pl-7 pr-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-600">
                    <span className="flex items-center gap-1 font-medium text-[#0F172A]">
                      <Clock className="w-3 h-3 shrink-0 text-blue-600" />
                      {shippingPreview.estimatedDateRange}
                    </span>
                    <span className="text-slate-500">{shippingPreview.zoneLabel}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs sm:text-sm text-slate-600 font-medium">Số lượng:</span>
                    <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-1.5 text-base text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3.5 py-1.5 text-sm font-mono font-bold text-[#0F172A] min-w-9 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-1.5 text-base text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-500 block">Tổng tiền</span>
                    <span className="text-xl font-bold font-mono text-[#0F172A] tabular-nums">
                      {formatVND(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold text-xs sm:text-sm rounded-xl border border-blue-200 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0 text-blue-700" />
                    <span>Thêm Giỏ Hàng</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm transition-all active:scale-98 cursor-pointer whitespace-nowrap"
                  >
                    <span>Mua Ngay</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-sky-200" />
                  </button>
                </div>

                {/* Trust guarantee inside purchase module */}
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-600 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Bảo hành chính hãng 24–36 tháng
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="flex items-center gap-1">
                    <HeartHandshake className="w-3.5 h-3.5 text-blue-600" /> Chính hãng TP-Link Việt Nam (tp-link.com/vn) · Đủ CO/CQ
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
