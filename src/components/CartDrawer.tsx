import React, { useState } from 'react';
import {
  X,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Tag,
  Check,
  Sparkles,
  Lock,
  LogIn,
  UserPlus,
  Truck,
  Clock,
  MapPin
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatVND } from '../utils/format';
import { AVAILABLE_COUPONS } from '../data/plants';
import { calculateShippingEstimate } from '../utils/shippingEstimate';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shippingFee,
    total,
    freeShippingThreshold,
    coupon,
    applyCoupon,
    removeCoupon,
    openCheckout,
    deliveryPreviewAddress,
    setDeliveryPreviewAddress
  } = useCart();

  const { currentUser, openAuth } = useAuth();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const cartShippingEstimate = calculateShippingEstimate({
    city: deliveryPreviewAddress.city,
    district: deliveryPreviewAddress.district,
    address: deliveryPreviewAddress.address,
    items
  });

  const remainingForFreeShip = Math.max(0, freeShippingThreshold - subtotal);
  const freeShipPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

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
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/55 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={closeCart}
    >
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
        <div
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#2B402E]/10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="px-5 sm:px-6 py-4 border-b border-[#2B402E]/10 flex items-center justify-between bg-[#FBFBFA] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <ShoppingBag className="w-5 h-5 text-[#2C5732] shrink-0" />
              <h2 className="text-base sm:text-lg font-serif font-bold text-[#182C1C] truncate">
                Giỏ Hàng {currentUser ? `(${items.length})` : ''}
              </h2>
            </div>
            <button
              onClick={closeCart}
              aria-label="Đóng giỏ hàng"
              className="p-2 rounded-lg text-[#556958] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Auth Gate View when user is NOT logged in */}
          {!currentUser ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#EEF2EB] flex items-center justify-center text-[#2B5C33] mb-4 border border-[#2B402E]/10">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#182C1C]">
                Đăng nhập để sử dụng Giỏ Hàng
              </h3>
              <p className="text-xs sm:text-sm text-[#5A705E] mt-2 max-w-xs leading-relaxed">
                Khách hàng, Nhân viên và Admin cần đăng nhập hoặc đăng ký tài khoản mới có thể thêm và xem sản phẩm trong giỏ hàng.
              </p>

              <div className="w-full max-w-xs mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    openAuth('login', 'Đăng nhập tài khoản để thêm và xem sản phẩm trong giỏ hàng.');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#1C3220] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng Nhập Ngay</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    openAuth('register', 'Đăng ký tài khoản thành viên để bắt đầu chọn mua cây cảnh.');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#EEF2EC] hover:bg-[#DFE7DC] text-[#182C1C] text-sm font-semibold rounded-xl border border-[#2B402E]/15 transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-[#2C5E35]" />
                  <span>Đăng Ký Tài Khoản Mới</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Free Shipping Progress Indicator */}
              {items.length > 0 && (
                <div className="px-5 sm:px-6 py-3 bg-[#F4F6F2] border-b border-[#2B402E]/10 shrink-0">
                  <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                    <span className="text-[#3A503E] font-medium">
                      {remainingForFreeShip === 0 ? (
                        <span className="text-[#2C6236] font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" /> Đã đạt Miễn Phí Vận Chuyển!
                        </span>
                      ) : (
                        <span>
                          Mua thêm{' '}
                          <strong className="font-mono text-[#182C1C]">{formatVND(remainingForFreeShip)}</strong> để được
                          Miễn Phí Ship
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#2C6236] shrink-0">
                      {Math.round(freeShipPercent)}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E0E5DC] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#2D6636] h-full transition-all duration-300"
                      style={{ width: `${freeShipPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Drawer Body - Items List */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 divide-y divide-[#2B402E]/10 min-h-0">
                {items.length === 0 ? (
                  <div className="py-14 text-center">
                    <div className="w-14 h-14 mx-auto mb-3.5 rounded-full bg-[#EEF2EB] flex items-center justify-center text-[#4B7351]">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-semibold text-[#182C1C]">Giỏ hàng đang trống</h3>
                    <p className="text-xs sm:text-sm text-[#5E7261] mt-1.5 max-w-[260px] mx-auto leading-relaxed">
                      Hãy chọn một tác phẩm xanh mát để làm dịu không gian sống của bạn.
                    </p>
                    <button
                      onClick={closeCart}
                      className="mt-5 px-5 py-2.5 bg-[#1C3220] hover:bg-[#28482E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                    >
                      Khám phá cây cảnh ngay
                    </button>
                  </div>
                ) : (
                  items.map((item) => {
                    const itemUnitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
                    return (
                      <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-3.5">
                        {/* Thumbnail */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F2F1ED] border border-[#2B402E]/10 shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-semibold text-[#182C1C] line-clamp-1">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                aria-label="Xoá món hàng"
                                className="text-[#849B88] hover:text-[#A83226] transition-colors p-1 shrink-0 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {item.selectedPotVariant && (
                              <div className="text-xs text-[#556E58] mt-0.5 truncate">
                                {item.selectedPotVariant.name}
                              </div>
                            )}
                          </div>

                          {/* Quantity Stepper & Subtotal */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#2B402E]/20 rounded-lg bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-2.5 py-1 text-sm text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                              >
                                -
                              </button>
                              <span className="px-2.5 py-1 text-xs font-mono font-semibold text-[#182C1C] min-w-7 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-2.5 py-1 text-sm text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <span className="text-sm font-mono font-bold text-[#295730] tabular-nums">
                              {formatVND(itemUnitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Drawer Footer - Coupon & Totals */}
              {items.length > 0 && (
                <div className="p-5 sm:p-6 border-t border-[#2B402E]/10 bg-[#FBFBFA] space-y-3.5 shrink-0">
                  {/* Coupon input */}
                  <div>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F7563]" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                          placeholder="Nhập mã ưu đãi (vd: 3LGARDEN)"
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs uppercase font-mono text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyCoupon()}
                        className="px-3.5 py-2 bg-[#EEF2EB] hover:bg-[#DCE4D8] text-[#1E3823] text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Áp dụng
                      </button>
                    </div>

                    {/* Quick Preset Voucher Chips */}
                    {!coupon && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {AVAILABLE_COUPONS.slice(0, 4).map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() => handleApplyCoupon(c.code)}
                            className="text-[11px] font-mono px-2 py-0.5 bg-white border border-[#2B402E]/15 text-[#3E5B43] rounded-md hover:bg-[#EEF2EC] transition-colors cursor-pointer"
                          >
                            +{c.code}
                          </button>
                        ))}
                      </div>
                    )}

                    {couponFeedback && (
                      <div
                        className={`mt-1.5 text-xs ${
                          couponFeedback.success ? 'text-[#2D6636]' : 'text-[#A83226]'
                        }`}
                      >
                        {couponFeedback.message}
                      </div>
                    )}

                    {coupon && (
                      <div className="mt-2 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#EBF1EC] border border-[#2B402E]/15 text-xs text-[#234A29]">
                        <span className="flex items-center gap-1.5 font-semibold font-mono">
                          <Check className="w-3.5 h-3.5" /> Đang áp dụng: {coupon.code}
                        </span>
                        <button
                          onClick={removeCoupon}
                          className="text-xs text-[#A83226] hover:underline cursor-pointer"
                        >
                          Bỏ mã
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-1.5 text-xs sm:text-sm pt-2 border-t border-[#2B402E]/10">
                    <div className="flex justify-between text-[#536856]">
                      <span>Tạm tính</span>
                      <span className="font-mono text-[#182C1C] tabular-nums">{formatVND(subtotal)}</span>
                    </div>

                    <div className="flex justify-between text-[#536856]">
                      <span>Phí vận chuyển bọc gỗ</span>
                      <span className="font-mono text-[#182C1C] tabular-nums">
                        {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                      </span>
                    </div>

                    {discount > 0 && (
                      <div className="flex justify-between text-[#2D6636]">
                        <span>Giảm giá voucher</span>
                        <span className="font-mono tabular-nums">-{formatVND(discount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-baseline text-base font-bold text-[#182C1C] pt-2 border-t border-[#2B402E]/10">
                      <span>Tổng thanh toán</span>
                      <span className="font-mono text-[#1A3821] text-lg tabular-nums">
                        {formatVND(total)}
                      </span>
                    </div>
                  </div>

                  {/* Pre-Payment Delivery Time Preview by Customer Address */}
                  <div className="p-3 rounded-xl bg-[#F2F6F1] border border-[#2C5E35]/20 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#182C1C] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#2C5E35] shrink-0" />
                        <span>Thời gian giao hàng dự kiến</span>
                      </span>
                      <span className="font-mono font-bold text-[#1B4A24] bg-white px-2 py-0.5 rounded-md border border-emerald-700/20">
                        {cartShippingEstimate.durationLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <select
                        value={deliveryPreviewAddress.city}
                        onChange={(e) =>
                          setDeliveryPreviewAddress((prev) => ({ ...prev, city: e.target.value }))
                        }
                        aria-label="Chọn Tỉnh/Thành giao hàng"
                        className="px-2 py-1.5 bg-white border border-[#2B402E]/15 rounded-lg text-[11px] text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732] cursor-pointer"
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
                        <MapPin className="w-3 h-3 text-[#647D68] absolute left-2 top-1/2 -translate-y-1/2" />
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
                          placeholder="Quận / địa chỉ..."
                          className="w-full pl-6 pr-2 py-1.5 bg-white border border-[#2B402E]/15 rounded-lg text-[11px] text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#35533A]">
                      <span className="flex items-center gap-1 font-medium truncate">
                        <Truck className="w-3 h-3 text-[#2C5E35] shrink-0" />
                        {cartShippingEstimate.estimatedDateRange}
                      </span>
                      <span className="text-[#5A725E] shrink-0">{cartShippingEstimate.zoneLabel}</span>
                    </div>
                  </div>

                  {/* Checkout Trigger */}
                  <button
                    type="button"
                    onClick={openCheckout}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-[#1C3220] hover:bg-[#28482E] text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    <span>Đặt Hàng & Thanh Toán</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
