import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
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
  LogIn,
  SlidersHorizontal,
  Shield,
  MessageCircle
} from 'lucide-react';
import { PlantProduct, ProductReview, ReviewReply } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatVND } from '../utils/format';
import { getStoredReviews, saveStoredReviews, REVIEWS_STORAGE_KEY } from '../data/reviews';
import { calculateShippingEstimate } from '../utils/shippingEstimate';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

interface ProductModalProps {
  product: PlantProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const {
    addToCart,
    openCheckout,
    deliveryPreviewAddress,
    setDeliveryPreviewAddress,
    myOrders,
    triggerMissingAddressNotice,
    dismissMissingAddressNotice
  } = useCart();
  const { currentUser, openAuth } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<
    { id: string; name: string; extraPrice: number } | undefined
  >(product?.potVariants?.[0]);
  const [allReviews, setAllReviews] = useState<ProductReview[]>(() => getStoredReviews());

  const configCareSectionRef = useRef<HTMLDivElement | null>(null);
  const reviewsSectionRef = useRef<HTMLDivElement | null>(null);

  // Customer review form states
  const [customerName, setCustomerName] = useState(currentUser?.fullName || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [confirmUsedProduct, setConfirmUsedProduct] = useState(true);
  const [reviewSubmittedNotice, setReviewSubmittedNotice] = useState(false);

  // Own-review inline edit states
  const [editingOwnReviewId, setEditingOwnReviewId] = useState<string | null>(null);
  const [editOwnRating, setEditOwnRating] = useState(5);
  const [editOwnTitle, setEditOwnTitle] = useState('');
  const [editOwnComment, setEditOwnComment] = useState('');

  // Public reply under review states (any logged-in account can reply under any public review)
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  // Own-reply inline edit states
  const [editingReplyKey, setEditingReplyKey] = useState<{ reviewId: string; replyId: string } | null>(
    null
  );
  const [editReplyComment, setEditReplyComment] = useState('');

  useEffect(() => {
    setSelectedVariant(product?.potVariants?.[0]);
    setQuantity(1);
    setReviewSubmittedNotice(false);
    setEditingOwnReviewId(null);
    setReplyingReviewId(null);
    setReplyDraft('');
    setEditingReplyKey(null);
    setEditReplyComment('');
  }, [product?.id]);

  useEffect(() => {
    if (currentUser?.fullName) {
      setCustomerName(currentUser.fullName);
    }
  }, [currentUser?.fullName]);

  useEffect(() => {
    const onReviewsUpdated = () => setAllReviews(getStoredReviews());
    const onStorage = (e: StorageEvent) => {
      if (e.key === REVIEWS_STORAGE_KEY) {
        setAllReviews(getStoredReviews());
      }
    };
    window.addEventListener('3l-tech-reviews-updated', onReviewsUpdated);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('3l-tech-reviews-updated', onReviewsUpdated);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const isOwnReview = (rev: ProductReview) => {
    if (!currentUser) return false;
    if (rev.userId && rev.userId === currentUser.id) return true;
    if (
      !rev.userId &&
      rev.customerEmail &&
      currentUser.email &&
      rev.customerEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
    ) {
      return true;
    }
    return false;
  };

  const isOwnReply = (reply: ReviewReply) => {
    if (!currentUser) return false;
    if (reply.userId && reply.userId === currentUser.id) return true;
    if (
      !reply.userId &&
      reply.authorEmail &&
      currentUser.email &&
      reply.authorEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
    ) {
      return true;
    }
    return false;
  };

  const hasPurchasedProduct = useMemo(() => {
    if (!product || !currentUser) return false;
    return myOrders.some((order) =>
      order.items.some((item) => item.product.id === product.id)
    );
  }, [myOrders, product, currentUser]);

  useEffect(() => {
    setConfirmUsedProduct(true);
  }, [hasPurchasedProduct, product?.id]);

  const productReviews = useMemo(() => {
    if (!product) return [];
    return allReviews.filter(
      (r) => r.productId === product.id && (r.status === 'approved' || isOwnReview(r))
    );
  }, [allReviews, product, currentUser?.id, currentUser?.email]);

  if (!product) return null;

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitCustomerReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      openAuth('login', 'Vui lòng đăng nhập tài khoản để gửi đánh giá sau khi sử dụng.');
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
      status: 'approved',
      verifiedPurchase: hasPurchasedProduct || confirmUsedProduct,
      replies: []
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

  const handleOpenReplyForm = (reviewId: string) => {
    if (!currentUser) {
      openAuth('login', 'Vui lòng đăng nhập tài khoản để phản hồi dưới đánh giá này.');
      return;
    }
    if (replyingReviewId === reviewId) {
      setReplyingReviewId(null);
      setReplyDraft('');
      return;
    }
    setReplyingReviewId(reviewId);
    setReplyDraft('');
  };

  const handleSubmitReply = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!currentUser) {
      openAuth('login', 'Vui lòng đăng nhập tài khoản để gửi phản hồi.');
      return;
    }
    const cleanText = replyDraft.trim();
    if (!cleanText) return;

    const newReply: ReviewReply = {
      id: `rep-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 5)}`,
      userId: currentUser.id,
      authorName: currentUser.fullName,
      authorEmail: currentUser.email,
      authorRole: currentUser.role === 'admin' ? 'admin' : 'customer',
      comment: cleanText,
      createdAt: new Date().toISOString()
    };

    const updated = allReviews.map((r) =>
      r.id === reviewId
        ? {
            ...r,
            replies: [...(r.replies || []), newReply]
          }
        : r
    );
    setAllReviews(updated);
    saveStoredReviews(updated);
    setReplyingReviewId(null);
    setReplyDraft('');
  };

  const handleStartEditOwnReply = (reviewId: string, reply: ReviewReply) => {
    if (!isOwnReply(reply)) return;
    setEditingReplyKey({ reviewId, replyId: reply.id });
    setEditReplyComment(reply.comment);
  };

  const handleSaveEditOwnReply = (e: React.FormEvent, reviewId: string, replyId: string) => {
    e.preventDefault();
    const cleanText = editReplyComment.trim();
    if (!cleanText) return;

    const targetRev = allReviews.find((r) => r.id === reviewId);
    const targetReply = targetRev?.replies?.find((rp) => rp.id === replyId);
    if (!targetReply || !isOwnReply(targetReply)) return;

    const updated = allReviews.map((r) =>
      r.id === reviewId
        ? {
            ...r,
            replies: (r.replies || []).map((rp) =>
              rp.id === replyId
                ? {
                    ...rp,
                    comment: cleanText,
                    updatedAt: new Date().toISOString()
                  }
                : rp
            )
          }
        : r
    );
    setAllReviews(updated);
    saveStoredReviews(updated);
    setEditingReplyKey(null);
    setEditReplyComment('');
  };

  const handleDeleteOwnReply = (reviewId: string, reply: ReviewReply) => {
    if (!isOwnReply(reply)) return;
    const updated = allReviews.map((r) =>
      r.id === reviewId
        ? {
            ...r,
            replies: (r.replies || []).filter((rp) => rp.id !== reply.id)
          }
        : r
    );
    setAllReviews(updated);
    saveStoredReviews(updated);
    if (editingReplyKey?.replyId === reply.id) {
      setEditingReplyKey(null);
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

  const totalRepliesCount = productReviews.reduce(
    (sum, rev) => sum + (rev.replies?.length || 0) + (rev.adminReply ? 1 : 0),
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button & quick jump pills */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F4F7FB]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-slate-600 min-w-0 pr-2">
            <span className="font-semibold uppercase tracking-wider text-blue-700 shrink-0">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true" className="shrink-0">
              ·
            </span>
            <span className="truncate font-mono">{product.scientificName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSection(configCareSectionRef)}
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Cấu hình & Bảo quản</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(reviewsSectionRef)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>Đánh giá ({productReviews.length})</span>
            </button>
            <button
              type="button"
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
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết"
              className="p-1.5 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8 flex-1 space-y-8">
          {/* SECTION 1: TOP PRODUCT OVERVIEW & PURCHASE */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {/* Left: Product Visual & Quick Specs */}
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
                  <span className="font-semibold text-[#0F172A] line-clamp-1">
                    {product.lightRequirement}
                  </span>
                  <span className="text-[10px] text-slate-500">Chuẩn kết nối</span>
                </div>
                <div className="flex flex-col items-center border-x border-slate-200 px-1">
                  <Activity className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="font-semibold text-[#0F172A] line-clamp-1">
                    {product.watering}
                  </span>
                  <span className="text-[10px] text-slate-500">Thông lượng / Công suất</span>
                </div>
                <div className="flex flex-col items-center px-1">
                  <Scale className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="font-semibold text-[#0F172A] line-clamp-1">
                    {product.height}
                  </span>
                  <span className="text-[10px] text-slate-500">Kích thước / Lắp đặt</span>
                </div>
              </div>

              {/* Thông số & Tính năng nổi bật */}
              <div className="mt-4 p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-800">
                  Thông số & Tính năng nổi bật
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {product.fullDescription}
                </p>
                <div className="space-y-1.5 pt-1">
                  {product.benefits.map((b, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-700"
                    >
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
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
                    <div className="text-[11px] font-mono text-slate-600 mt-0.5">
                      {product.scientificName}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm text-slate-600">
                  <span>
                    Phân khúc: <strong className="text-[#0F172A]">{product.careLevel}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Dòng thiết bị: <strong className="text-blue-700">{product.fengShuiElement}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => scrollToSection(reviewsSectionRef)}
                    className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-slate-500 font-normal">
                      ({product.reviewCount} đánh giá)
                    </span>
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
                            {variant.extraPrice > 0
                              ? `+${formatVND(variant.extraPrice)}`
                              : 'Tiêu chuẩn'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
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
                      onChange={(e) => {
                        setDeliveryPreviewAddress((prev) => ({ ...prev, city: e.target.value }));
                        if (!deliveryPreviewAddress.address.trim()) {
                          triggerMissingAddressNotice({
                            title: 'Chưa nhập địa chỉ chi tiết',
                            message:
                              'Vui lòng nhập quận/huyện, số nhà hoặc tên đường để tính chính xác thời gian giao hàng dự kiến.',
                            focusInputId: 'product-address-input'
                          });
                        }
                      }}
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
                        id="product-address-input"
                        type="text"
                        value={deliveryPreviewAddress.address}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDeliveryPreviewAddress((prev) => ({
                            ...prev,
                            address: val,
                            district: prev.city === 'Hải Phòng' ? prev.district : ''
                          }));
                          if (val.trim()) dismissMissingAddressNotice();
                        }}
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
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Bảo hành chính hãng 24–36
                    tháng
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="flex items-center gap-1">
                    <HeartHandshake className="w-3.5 h-3.5 text-blue-600" /> Chính hãng TP-Link Việt
                    Nam (tp-link.com/vn) · Đủ CO/CQ
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: CẤU HÌNH & BẢO QUẢN */}
          <div
            ref={configCareSectionRef}
            id="product-config-care-section"
            className="pt-6 border-t border-slate-200 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-700" />
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#0F172A]">
                  Cấu Hình & Bảo Quản Thiết Bị
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                Hướng dẫn kỹ thuật & vận hành bền bỉ 24/7
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-[#F4F7FB] p-4 sm:p-5 rounded-xl border border-slate-200 text-xs sm:text-sm">
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/80">
                <strong className="block text-[#0F172A] mb-1">Chuẩn phát & Phần cứng</strong>
                <span className="text-slate-600 leading-relaxed">{product.careGuide.light}</span>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/80">
                <strong className="block text-[#0F172A] mb-1">Cổng kết nối & Băng thông</strong>
                <span className="text-slate-600 leading-relaxed">{product.careGuide.water}</span>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/80">
                <strong className="block text-[#0F172A] mb-1">Bảo mật & Quản trị</strong>
                <span className="text-slate-600 leading-relaxed">{product.careGuide.soil}</span>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/80">
                <strong className="block text-[#0F172A] mb-1">Nguồn điện & Hạ tầng</strong>
                <span className="text-slate-600 leading-relaxed">{product.careGuide.fertilizer}</span>
              </div>
              <div className="md:col-span-2 text-blue-900 bg-blue-50 border border-blue-200 p-3.5 rounded-lg">
                <strong className="font-bold">Mẹo kỹ sư mạng & bảo quản: </strong>
                <span>{product.careGuide.proTip}</span>
              </div>
            </div>
          </div>

          {/* SECTION 3: ĐÁNH GIÁ SẢN PHẨM SAU KHI SỬ DỤNG & PHẢN HỒI CÔNG KHAI */}
          <div
            ref={reviewsSectionRef}
            id="product-reviews-section"
            className="pt-6 border-t border-slate-200 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <MessageSquareQuote className="w-5 h-5 text-blue-700" />
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#0F172A]">
                    Đánh Giá Sản Phẩm Sau Khi Sử Dụng
                  </h3>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Đánh giá được hiển thị công khai để các khách hàng khác tham khảo và trao đổi phản hồi trực tiếp bên dưới.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{productReviews.length} đánh giá · {totalRepliesCount} phản hồi</span>
                </span>
              </div>
            </div>

            {/* Rating Overview Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-blue-50/70 border border-blue-200">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl bg-white border border-blue-200 flex flex-col items-center justify-center shrink-0">
                  <span className="text-2xl font-serif font-bold text-[#0F172A] leading-none">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5">/ 5.0</span>
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= Math.round(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-[#0F172A] mt-1">
                    {product.reviewCount} lượt đánh giá thực tế từ khách hàng
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Công khai bình luận & thảo luận đa tài khoản trên từng đánh giá
                  </p>
                </div>
              </div>
              {hasPurchasedProduct && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Tài khoản của bạn đã đặt mua thiết bị này</span>
                </div>
              )}
            </div>

            {/* Customer Post Review Form (Public immediately after submit) */}
            {!currentUser ? (
              <div className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-700 space-y-0.5">
                  <div className="font-bold text-[#0F172A]">
                    Bạn đã sử dụng {product.name}?
                  </div>
                  <p>
                    Đăng nhập tài khoản để viết đánh giá công khai hoặc phản hồi thảo luận dưới đánh giá của khách hàng khác.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openAuth(
                      'login',
                      'Đăng nhập tài khoản để gửi đánh giá sau khi sử dụng hoặc phản hồi bình luận.'
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shrink-0 cursor-pointer transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Đăng nhập để đánh giá</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitCustomerReview}
                className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-bold text-[#0F172A]">
                    Viết đánh giá của bạn sau khi sử dụng
                  </div>
                  <span className="text-[11px] text-slate-600">
                    Đang đăng với tài khoản: <strong className="text-[#0F172A]">{currentUser.fullName}</strong>
                  </span>
                </div>

                {reviewSubmittedNotice && (
                  <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>
                      Đánh giá của bạn đã được đăng công khai! Các tài khoản khác có thể xem và phản hồi ngay bên dưới.
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tên hiển thị của bạn *"
                    className="flex-1 min-w-[180px] px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                  <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-600 mr-1 font-medium">Chấm điểm:</span>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setReviewRating(s)}
                        className="p-0.5 cursor-pointer"
                        aria-label={`Chọn ${s} sao`}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            s <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-1 text-xs font-mono font-bold text-[#0F172A]">
                      {reviewRating}/5
                    </span>
                  </div>
                </div>

                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Tiêu đề tóm tắt trải nghiệm (vd: Sóng khỏe, chạy ổn định 24/7...)"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                />

                <div className="space-y-2">
                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Chia sẻ cảm nhận thực tế sau khi lắp đặt và sử dụng (tốc độ, độ ổn định, chất lượng hình ảnh, dịch vụ giao hàng)..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasPurchasedProduct || confirmUsedProduct}
                        disabled={hasPurchasedProduct}
                        onChange={(e) => setConfirmUsedProduct(e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span>
                        {hasPurchasedProduct
                          ? 'Đã xác nhận mua hàng trên hệ thống 3L Tech'
                          : 'Xác nhận đã mua & trải nghiệm thực tế sản phẩm'}
                      </span>
                    </label>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Đăng Đánh Giá Công Khai</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Public Reviews & Multi-Account Replies List */}
            {productReviews.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-[#F4F7FB] border border-slate-200 text-xs text-slate-500">
                <MessageSquareQuote className="w-7 h-7 mx-auto mb-1.5 opacity-50" />
                <p>
                  Chưa có đánh giá công khai nào cho thiết bị này. Hãy là người đầu tiên chia sẻ trải nghiệm sử dụng!
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {productReviews.map((rev) => {
                  const owned = isOwnReview(rev);
                  const isEditingThis = editingOwnReviewId === rev.id;
                  const isReplyingThis = replyingReviewId === rev.id;
                  const communityReplies = rev.replies || [];

                  return (
                    <div
                      key={rev.id}
                      className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 shadow-2xs"
                    >
                      {/* Review Author Header */}
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-[#0B1F3A] text-white flex items-center justify-center text-xs font-bold shrink-0">
                            {rev.customerName.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-bold text-xs sm:text-sm text-[#0F172A]">
                                {rev.customerName}
                              </span>
                              {rev.verifiedPurchase && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                                  <CheckCircle2 className="w-3 h-3" /> Đã mua & sử dụng
                                </span>
                              )}
                              {owned && (
                                <span className="text-[10px] font-semibold text-blue-800 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded">
                                  Đánh giá của bạn
                                </span>
                              )}
                              {rev.status === 'hidden' && owned && (
                                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                                  Đang bị ẩn
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500">
                              {new Date(rev.createdAt).toLocaleDateString('vi-VN')}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {owned && !isEditingThis && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEditOwnReview(rev)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F4F7FB] hover:bg-blue-50 text-blue-700 border border-slate-200 text-[11px] font-semibold cursor-pointer"
                                title="Sửa đánh giá của bạn"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>Sửa</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteOwnReview(rev)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F4F7FB] hover:bg-red-50 text-red-600 border border-slate-200 text-[11px] font-semibold cursor-pointer"
                                title="Xóa đánh giá của bạn"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Xóa</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Review Body or Own-Edit Form */}
                      {isEditingThis ? (
                        <form
                          onSubmit={(e) => handleSaveEditOwnReview(e, rev.id)}
                          className="space-y-2 pt-1 pl-0 sm:pl-10"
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
                                    s <= editOwnRating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-slate-300'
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
                            className="w-full px-3 py-1.5 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs"
                          />
                          <textarea
                            rows={2}
                            required
                            value={editOwnComment}
                            onChange={(e) => setEditOwnComment(e.target.value)}
                            className="w-full px-3 py-1.5 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs"
                          />
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingOwnReviewId(null)}
                              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Hủy
                            </button>
                            <button
                              type="submit"
                              className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Lưu thay đổi
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="pl-0 sm:pl-10 space-y-1.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= rev.rating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                            {rev.title && (
                              <span className="font-bold text-xs sm:text-sm text-[#0F172A]">
                                {rev.title}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      )}

                      {/* Official 3L Tech Reply (legacy adminReply if present) */}
                      {rev.adminReply && (
                        <div className="ml-0 sm:ml-10 p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-xs">
                          <div className="font-bold text-[#0B1F3A] flex items-center gap-1.5 mb-1">
                            <Shield className="w-3.5 h-3.5 text-blue-700" />
                            <span>Phản hồi chính thức từ 3L Tech</span>
                            {rev.adminReplyAt && (
                              <span className="font-normal text-[11px] text-slate-500">
                                · {new Date(rev.adminReplyAt).toLocaleDateString('vi-VN')}
                              </span>
                            )}
                          </div>
                          <p className="text-slate-700 leading-relaxed">{rev.adminReply}</p>
                        </div>
                      )}

                      {/* Public Community Replies Thread under Review */}
                      {communityReplies.length > 0 && (
                        <div className="ml-0 sm:ml-10 pl-3 border-l-2 border-blue-200 space-y-2 pt-1">
                          {communityReplies.map((rep) => {
                            const ownedReply = isOwnReply(rep);
                            const isEditingThisReply =
                              editingReplyKey?.reviewId === rev.id &&
                              editingReplyKey?.replyId === rep.id;
                            const isSameReviewAuthor =
                              (rep.userId && rev.userId && rep.userId === rev.userId) ||
                              (rep.authorEmail &&
                                rev.customerEmail &&
                                rep.authorEmail.toLowerCase() === rev.customerEmail.toLowerCase());

                            return (
                              <div
                                key={rep.id}
                                className="p-2.5 rounded-lg bg-[#F4F7FB] border border-slate-200 text-xs space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="font-bold text-[#0F172A]">
                                      {rep.authorName}
                                    </span>
                                    {rep.authorRole === 'admin' ? (
                                      <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                                        Kỹ thuật / Admin 3L Tech
                                      </span>
                                    ) : isSameReviewAuthor ? (
                                      <span className="text-[10px] font-semibold bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                                        Tác giả đánh giá
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-semibold bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                                        Thành viên khác
                                      </span>
                                    )}
                                    <span className="text-[10px] text-slate-500">
                                      · {new Date(rep.createdAt).toLocaleDateString('vi-VN')}
                                      {rep.updatedAt ? ' (đã sửa)' : ''}
                                    </span>
                                  </div>

                                  {ownedReply && !isEditingThisReply && (
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => handleStartEditOwnReply(rev.id, rep)}
                                        className="px-1.5 py-0.5 rounded bg-white hover:bg-blue-50 text-blue-700 border border-slate-200 text-[10px] font-semibold cursor-pointer"
                                      >
                                        Sửa
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteOwnReply(rev.id, rep)}
                                        className="px-1.5 py-0.5 rounded bg-white hover:bg-red-50 text-red-600 border border-slate-200 text-[10px] font-semibold cursor-pointer"
                                      >
                                        Xóa
                                      </button>
                                    </div>
                                  )}
                                </div>

                                {isEditingThisReply ? (
                                  <form
                                    onSubmit={(e) => handleSaveEditOwnReply(e, rev.id, rep.id)}
                                    className="space-y-1.5 pt-1"
                                  >
                                    <textarea
                                      rows={2}
                                      required
                                      value={editReplyComment}
                                      onChange={(e) => setEditReplyComment(e.target.value)}
                                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                                    />
                                    <div className="flex justify-end gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => setEditingReplyKey(null)}
                                        className="px-2.5 py-1 bg-white border border-slate-200 text-slate-600 rounded text-[11px] font-semibold cursor-pointer"
                                      >
                                        Hủy
                                      </button>
                                      <button
                                        type="submit"
                                        className="px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded text-[11px] font-semibold cursor-pointer"
                                      >
                                        Lưu
                                      </button>
                                    </div>
                                  </form>
                                ) : (
                                  <p className="text-slate-700 leading-relaxed">{rep.comment}</p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Reply Button & Inline Reply Input under every review */}
                      <div className="pl-0 sm:pl-10 pt-1">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleOpenReplyForm(rev.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline cursor-pointer"
                          >
                            <Reply className="w-3.5 h-3.5" />
                            <span>
                              {isReplyingThis
                                ? 'Đóng khung phản hồi'
                                : currentUser
                                  ? 'Phản hồi đánh giá này'
                                  : 'Đăng nhập để phản hồi'}
                            </span>
                          </button>
                          {communityReplies.length > 0 && (
                            <span className="text-[11px] text-slate-500">
                              {communityReplies.length} thảo luận bên dưới
                            </span>
                          )}
                        </div>

                        {isReplyingThis && currentUser && (
                          <form
                            onSubmit={(e) => handleSubmitReply(e, rev.id)}
                            className="mt-2.5 flex flex-col sm:flex-row gap-2"
                          >
                            <input
                              type="text"
                              required
                              autoFocus
                              value={replyDraft}
                              onChange={(e) => setReplyDraft(e.target.value)}
                              placeholder={`Phản hồi dưới tên ${currentUser.fullName}...`}
                              className="flex-1 px-3 py-2 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setReplyingReviewId(null);
                                  setReplyDraft('');
                                }}
                                className="px-3 py-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg cursor-pointer"
                              >
                                Hủy
                              </button>
                              <button
                                type="submit"
                                className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Gửi phản hồi</span>
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
