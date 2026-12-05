import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Tag,
  Check,
  Sparkles,
  Lock,
  LogIn,
  UserPlus,
  Truck,
  Clock,
  MapPin,
  ArrowLeft,
  CheckSquare,
  Square,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatVND } from '../utils/format';
import { AVAILABLE_COUPONS } from '../data/plants';
import { calculateShippingEstimate } from '../utils/shippingEstimate';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';
import { Breadcrumb } from './Breadcrumb';
import { PageId } from '../types';

interface CartPageProps {
  onNavigate: (page: PageId, catId?: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    items,
    selectedItemIds,
    selectedItems,
    toggleItemSelection,
    toggleSelectAllItems,
    removeSelectedItems,
    updateQuantity,
    removeFromCart,
    selectedSubtotal,
    selectedDiscount,
    selectedShippingFee,
    selectedTotal,
    selectedTotalQuantity,
    freeShippingThreshold,
    coupon,
    applyCoupon,
    removeCoupon,
    openCheckout,
    setSelectedProduct,
    deliveryPreviewAddress,
    setDeliveryPreviewAddress,
    triggerMissingAddressNotice,
    dismissMissingAddressNotice
  } = useCart();

  const { currentUser, openAuth } = useAuth();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const isAllSelected = items.length > 0 && items.every((i) => selectedItemIds.includes(i.id));

  const cartShippingEstimate = calculateShippingEstimate({
    city: deliveryPreviewAddress.city,
    district: deliveryPreviewAddress.district,
    address: deliveryPreviewAddress.address,
    items: selectedItems
  });

  const remainingForFreeShip = Math.max(0, freeShippingThreshold - selectedSubtotal);
  const freeShipPercent = Math.min(100, (selectedSubtotal / freeShippingThreshold) * 100);

  const handleApplyCoupon = (codeToApply?: string) => {
    const code = codeToApply || couponInput;
    if (!code) return;
    const res = applyCoupon(code);
    setCouponFeedback(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  return (
    <main className="flex-1 bg-[#F4F7FB] min-h-[calc(100vh-140px)] pb-16">
      <Breadcrumb items={[{ label: 'Giỏ Hàng & Chọn Sản Phẩm Thanh Toán' }]} onNavigate={onNavigate} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase mb-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Giỏ Hàng 3L Tech</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Giỏ Hàng Của Bạn {currentUser ? `(${items.length} sản phẩm)` : ''}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Tích chọn từng thiết bị bạn muốn mua ngay để thanh toán riêng, các sản phẩm chưa chọn sẽ được giữ nguyên trong giỏ.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-blue-50 text-[#0F172A] text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-blue-700" />
            <span>Tiếp tục xem sản phẩm</span>
          </button>
        </div>

        {/* Auth Gate when user is NOT logged in */}
        {!currentUser ? (
          <div className="max-w-md mx-auto my-10 bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0F172A] mb-4 mx-auto border border-blue-200">
              <Lock className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-lg font-serif font-bold text-[#0F172A]">
              Đăng nhập để xem và thanh toán Giỏ Hàng
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Vui lòng đăng nhập hoặc đăng ký tài khoản để quản lý sản phẩm trong giỏ, tích chọn thiết bị cần thanh toán và áp dụng mã ưu đãi.
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => openAuth('login', 'Đăng nhập tài khoản để xem sản phẩm trong giỏ hàng.')}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-sky-200" />
                <span>Đăng Nhập Ngay</span>
              </button>
              <button
                type="button"
                onClick={() => openAuth('register', 'Đăng ký tài khoản để bắt đầu chọn mua thiết bị tại 3L Tech.')}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-50 hover:bg-blue-100 text-blue-800 text-sm font-semibold rounded-xl border border-blue-200 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-blue-700" />
                <span>Đăng Ký Tài Khoản Mới</span>
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="max-w-md mx-auto my-12 bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-xs">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-serif font-bold text-[#0F172A]">Giỏ hàng của bạn đang trống</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Hãy chọn Router Wi-Fi, Mesh Deco, Bộ phát 4G, Bộ mở rộng sóng RE, Switch, Camera Tapo hoặc thiết bị nhà thông minh phù hợp với nhu cầu của bạn.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="mt-6 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Khám phá kho thiết bị ngay</span>
              <ArrowRight className="w-4 h-4 text-sky-200" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN: Product Checklist (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              {/* Select All Toolbar & Free Shipping Progress */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={toggleSelectAllItems}
                    className="inline-flex items-center gap-2.5 text-sm font-bold text-[#0F172A] hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    {isAllSelected ? (
                      <CheckSquare className="w-5 h-5 text-blue-700 shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                    <span>
                      Chọn tất cả ({selectedItems.length}/{items.length} sản phẩm)
                    </span>
                  </button>

                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={removeSelectedItems}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa {selectedItems.length} mục đã chọn</span>
                    </button>
                  )}
                </div>

                {/* Free Shipping Bar calculated on SELECTED subtotal */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                    <span className="text-slate-700 font-medium">
                      {selectedItems.length === 0 ? (
                        <span className="text-slate-500">
                          Tích chọn sản phẩm bên dưới để tính ưu đãi miễn phí vận chuyển (từ {formatVND(freeShippingThreshold)}).
                        </span>
                      ) : remainingForFreeShip === 0 ? (
                        <span className="text-emerald-700 font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" /> Các sản phẩm đã chọn đạt Miễn Phí Vận Chuyển Chống Sốc!
                        </span>
                      ) : (
                        <span>
                          Chọn thêm{' '}
                          <strong className="font-mono text-[#0F172A]">{formatVND(remainingForFreeShip)}</strong> để được Miễn Phí Ship
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold text-blue-700 shrink-0">
                      {Math.round(freeShipPercent)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full transition-all duration-300"
                      style={{ width: `${freeShipPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Cart Item Rows with Checkboxes */}
              <div className="space-y-3">
                {items.map((item) => {
                  const isChecked = selectedItemIds.includes(item.id);
                  const itemUnitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
                  const lineTotal = itemUnitPrice * item.quantity;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col sm:flex-row sm:items-center gap-4 shadow-2xs ${
                        isChecked
                          ? 'bg-white border-blue-400 ring-1 ring-blue-500/20'
                          : 'bg-white/75 border-slate-200 opacity-85'
                      }`}
                    >
                      {/* Checkbox + Studio Thumbnail */}
                      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          aria-label={`Chọn thanh toán ${item.product.name}`}
                          onClick={() => toggleItemSelection(item.id)}
                          className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-5 h-5 text-blue-700" />
                          ) : (
                            <Square className="w-5 h-5 text-slate-400" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item.product)}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-white border border-slate-200 p-1.5 shrink-0 cursor-pointer hover:border-blue-300 transition-colors"
                        >
                          <img
                            src={getSafeImageUrl(item.product.image)}
                            alt={item.product.name}
                            className="w-full h-full object-contain object-center"
                            referrerPolicy="no-referrer"
                            onError={handleImageError}
                          />
                        </button>
                      </div>

                      {/* Product Info & Specs */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                              {item.product.categoryLabel}
                            </span>
                            <h3
                              onClick={() => setSelectedProduct(item.product)}
                              className="text-sm sm:text-base font-bold text-[#0F172A] hover:text-blue-700 cursor-pointer line-clamp-1"
                            >
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                              {item.product.vietnameseName}
                            </p>
                            {item.selectedPotVariant && (
                              <span className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 text-[11px] font-medium">
                                {item.selectedPotVariant.name}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Xoá ${item.product.name}`}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Unit price, Stepper & Line Total */}
                        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border border-slate-200 rounded-lg bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-3 py-1 text-sm text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                -
                              </button>
                              <span className="px-3 py-1 text-xs font-mono font-bold text-[#0F172A] min-w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-3 py-1 text-sm text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-xs text-slate-500 font-mono">
                              Đơn giá: {formatVND(itemUnitPrice)}
                            </span>
                          </div>

                          <div className="text-right ml-auto">
                            <span className="text-[11px] text-slate-500 block">
                              {isChecked ? 'Sẽ thanh toán' : 'Chưa chọn mua'}
                            </span>
                            <span
                              className={`text-base font-mono font-bold tabular-nums ${
                                isChecked ? 'text-blue-700' : 'text-slate-500'
                              }`}
                            >
                              {formatVND(lineTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Selected Items Order Summary & Checkout CTA (4 cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-base font-serif font-bold text-[#0F172A]">
                    Tóm Tắt Thanh Toán
                  </h2>
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold font-mono">
                    {selectedItems.length} mục ({selectedTotalQuantity} SP)
                  </span>
                </div>

                {/* Coupon Input */}
                <div>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Mã ưu đãi (vd: 3LTECH10)"
                        className="w-full pl-9 pr-3 py-2 bg-[#F4F7FB] border border-slate-200 rounded-xl text-xs uppercase font-mono text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Áp dụng
                    </button>
                  </div>

                  {!coupon && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {AVAILABLE_COUPONS.slice(0, 4).map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => handleApplyCoupon(c.code)}
                          className="text-[11px] font-mono px-2 py-0.5 bg-[#F4F7FB] border border-slate-200 text-slate-700 rounded-md hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer"
                        >
                          +{c.code}
                        </button>
                      ))}
                    </div>
                  )}

                  {couponFeedback && (
                    <div
                      className={`mt-1.5 text-xs ${
                        couponFeedback.success ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {couponFeedback.message}
                    </div>
                  )}

                  {coupon && (
                    <div className="mt-2 flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                      <span className="flex items-center gap-1.5 font-semibold font-mono">
                        <Check className="w-3.5 h-3.5" /> Đang áp dụng: {coupon.code}
                      </span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-xs text-rose-600 hover:underline cursor-pointer"
                      >
                        Bỏ mã
                      </button>
                    </div>
                  )}
                </div>

                {/* Price Breakdown for SELECTED items */}
                <div className="space-y-2 text-xs sm:text-sm pt-3 border-t border-slate-100">
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính ({selectedItems.length} loại đã chọn)</span>
                    <span className="font-mono text-[#0F172A] tabular-nums">
                      {formatVND(selectedSubtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-slate-600">
                    <span>Phí vận chuyển chống sốc</span>
                    <span className="font-mono text-[#0F172A] tabular-nums">
                      {selectedItems.length === 0
                        ? '0₫'
                        : selectedShippingFee === 0
                        ? 'Miễn phí'
                        : formatVND(selectedShippingFee)}
                    </span>
                  </div>

                  {selectedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Giảm giá voucher</span>
                      <span className="font-mono tabular-nums">-{formatVND(selectedDiscount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-baseline text-base font-bold text-[#0F172A] pt-3 border-t border-slate-200">
                    <span>Tổng thanh toán</span>
                    <span className="font-mono text-blue-700 text-xl tabular-nums">
                      {formatVND(selectedTotal)}
                    </span>
                  </div>
                </div>

                {/* Pre-Payment Delivery Time Preview */}
                <div className="p-3 rounded-xl bg-[#F4F7FB] border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Giao dự kiến</span>
                    </span>
                    <span className="font-mono font-bold text-blue-800 bg-white px-2 py-0.5 rounded-md border border-blue-200">
                      {cartShippingEstimate.durationLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={deliveryPreviewAddress.city}
                      onChange={(e) => {
                        setDeliveryPreviewAddress((prev) => ({ ...prev, city: e.target.value }));
                        if (!deliveryPreviewAddress.address.trim()) {
                          triggerMissingAddressNotice({
                            title: 'Chưa nhập địa chỉ chi tiết',
                            message:
                              'Vui lòng nhập thêm quận/huyện, số nhà hoặc tên đường để ước tính chính xác thời gian giao hàng.',
                            focusInputId: 'cart-address-input'
                          });
                        }
                      }}
                      aria-label="Chọn Tỉnh/Thành giao hàng"
                      className="px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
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
                      <MapPin className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2" />
                      <input
                        id="cart-address-input"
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
                        placeholder="Quận / địa chỉ..."
                        className="w-full pl-6 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                    <span className="flex items-center gap-1 font-medium truncate text-[#0F172A]">
                      <Truck className="w-3 h-3 text-blue-600 shrink-0" />
                      {cartShippingEstimate.estimatedDateRange}
                    </span>
                    <span className="text-slate-500 shrink-0">{cartShippingEstimate.zoneLabel}</span>
                  </div>
                </div>

                {/* Warning if no product checked */}
                {selectedItems.length === 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Vui lòng tích chọn ít nhất 1 sản phẩm bên trái để tiến hành đặt mua.</span>
                  </div>
                )}

                {/* Selective Checkout Trigger */}
                <button
                  type="button"
                  disabled={selectedItems.length === 0}
                  onClick={openCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <span>Thanh Toán Đã Chọn ({selectedItems.length})</span>
                  <ArrowRight className="w-4 h-4 text-sky-200" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Các sản phẩm không tích chọn sẽ vẫn được giữ nguyên trong giỏ hàng</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
