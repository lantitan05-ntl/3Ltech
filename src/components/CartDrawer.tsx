import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Tag, Check, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND } from '../utils/format';
import { AVAILABLE_COUPONS } from '../data/plants';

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
    openCheckout
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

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
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-full max-w-md bg-white shadow-2xl flex flex-col border-l border-[#2B402E]/15">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 border-b border-[#2B402E]/10 flex items-center justify-between bg-[#FBFBFA]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#2C5732]" />
              <h2 className="text-base font-serif font-bold text-[#182C1C]">
                Giỏ Hàng Của Bạn ({items.length})
              </h2>
            </div>
            <button
              onClick={closeCart}
              aria-label="Đóng giỏ hàng"
              className="p-1.5 rounded-lg text-[#556958] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          {items.length > 0 && (
            <div className="px-5 py-3 bg-[#F4F6F2] border-b border-[#2B402E]/10">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#3A503E] font-medium">
                  {remainingForFreeShip === 0 ? (
                    <span className="text-[#2C6236] font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Chúc mừng! Đơn hàng được Miễn Phí Giao Hàng
                    </span>
                  ) : (
                    <span>
                      Mua thêm <strong className="font-mono text-[#182C1C]">{formatVND(remainingForFreeShip)}</strong> để freeship
                    </span>
                  )}
                </span>
                <span className="font-mono text-xs font-semibold text-[#2C6236]">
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
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-[#2B402E]/10">
            {items.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#EEF2EB] flex items-center justify-center text-[#4B7351]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-[#182C1C]">Giỏ hàng đang trống</h3>
                <p className="text-xs sm:text-sm text-[#5E7261] mt-1 max-w-xs mx-auto">
                  Hãy dạo quanh vườn 3L Garden và chọn một tác phẩm xanh mát cho tổ ấm của bạn.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-5 px-6 py-3 bg-[#1C3220] hover:bg-[#28482E] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  Khám phá cây cảnh
                </button>
              </div>
            ) : (
              items.map((item) => {
                const itemUnitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
                return (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-3 sm:gap-4">
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2F1ED] border border-[#2B402E]/10 shrink-0">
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
                          <h4 className="text-sm sm:text-base font-semibold text-[#182C1C] line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Xoá món hàng"
                            className="text-[#849B88] hover:text-[#A83226] transition-colors p-0.5"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {item.selectedPotVariant && (
                          <div className="text-xs text-[#556E58] mt-0.5">
                            Chậu: {item.selectedPotVariant.name}
                          </div>
                        )}

                        <div className="text-xs sm:text-sm font-mono font-bold text-[#182C1C] mt-1 tabular-nums">
                          {formatVND(itemUnitPrice)}
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#2B402E]/5">
                        <div className="flex items-center border border-[#2B402E]/20 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2.5 py-1 text-sm text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-xs sm:text-sm font-mono font-semibold text-[#182C1C] min-w-7 text-center">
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

                        <span className="text-xs sm:text-sm font-mono font-semibold text-[#295730] tabular-nums">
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
            <div className="p-4 sm:p-5 border-t border-[#2B402E]/10 bg-[#FBFBFA] space-y-3">
              {/* Coupon input */}
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F7563]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Nhập mã ưu đãi (3LGARDEN)"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#2B402E]/15 rounded-xl text-xs sm:text-sm uppercase font-mono text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon()}
                    className="px-4 py-2 bg-[#EEF2EB] hover:bg-[#DCE4D8] text-[#1E3823] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Áp dụng
                  </button>
                </div>

                {/* Quick Preset Voucher Chips */}
                {!coupon && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {AVAILABLE_COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleApplyCoupon(c.code)}
                        className="text-xs font-mono px-2.5 py-1 bg-white border border-[#2B402E]/15 text-[#3E5B43] rounded-md hover:bg-[#EEF2EC] transition-colors cursor-pointer"
                      >
                        +{c.code}
                      </button>
                    ))}
                  </div>
                )}

                {/* Feedback message */}
                {couponFeedback && (
                  <div
                    className={`mt-1.5 text-xs ${
                      couponFeedback.success ? 'text-[#2D6636]' : 'text-[#A83226]'
                    }`}
                  >
                    {couponFeedback.message}
                  </div>
                )}

                {/* Applied coupon pill */}
                {coupon && (
                  <div className="mt-2 flex items-center justify-between p-2.5 rounded-lg bg-[#EBF1EC] border border-[#2B402E]/15 text-xs sm:text-sm text-[#234A29]">
                    <span className="flex items-center gap-1 font-semibold font-mono">
                      <Check className="w-4 h-4" /> Mã: {coupon.code}
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-[#A83226] hover:underline"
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

                {discount > 0 && (
                  <div className="flex justify-between text-[#2D6636]">
                    <span>Giảm giá khuyến mãi</span>
                    <span className="font-mono tabular-nums">-{formatVND(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#536856]">
                  <span>Phí vận chuyển bọc gỗ</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? (
                      <span className="text-[#2D6636] font-semibold">Miễn phí</span>
                    ) : (
                      formatVND(shippingFee)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base sm:text-lg font-bold text-[#182C1C] pt-2 border-t border-[#2B402E]/10">
                  <span>Tổng thanh toán</span>
                  <span className="font-mono text-[#1A3821] text-lg sm:text-xl tabular-nums">
                    {formatVND(total)}
                  </span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                type="button"
                onClick={openCheckout}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-[#1C3220] hover:bg-[#28482E] text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
              >
                <span>Tiến Hành Đặt Hàng & Thanh Toán</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
