import React, { useEffect, useState } from 'react';
import { Check, ShoppingBag, X, ArrowRight, Sprout } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND } from '../utils/format';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

export const CartToast: React.FC = () => {
  const { toastNotification, dismissToast, openCart } = useCart();
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);

  // Animate the countdown progress bar
  useEffect(() => {
    if (!toastNotification) {
      setProgress(100);
      return;
    }

    const duration = 4200; // 4.2s
    const intervalTime = 30;
    const step = (intervalTime / duration) * 100;

    const interval = setInterval(() => {
      if (!isPaused) {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(interval);
            return 0;
          }
          return Math.max(0, prev - step);
        });
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [toastNotification, isPaused]);

  if (!toastNotification) return null;

  const { product, quantity, selectedPotVariant } = toastNotification;
  const unitPrice = product.price + (selectedPotVariant?.extraPrice || 0);
  const itemTotal = unitPrice * quantity;

  const handleOpenCart = () => {
    dismissToast();
    openCart();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm sm:max-w-md w-[calc(100vw-2rem)] animate-toast-enter"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-[#2B402E]/20 overflow-hidden text-left backdrop-blur-md">
        {/* Top Status Header */}
        <div className="bg-[#172D1B] px-4 py-2.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#41834F] flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
            </div>
            <span className="text-xs font-semibold tracking-wide">
              Đã thêm vào giỏ hàng thành công!
            </span>
          </div>

          <button
            onClick={dismissToast}
            aria-label="Đóng thông báo"
            className="text-[#B9CBB9] hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Details Section */}
        <div className="p-3.5 sm:p-4">
          <div className="flex items-start gap-3">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-[#F2F1EC] shrink-0 border border-[#2B402E]/10">
              <img
                src={getSafeImageUrl(product.image)}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                onError={handleImageError}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#162719] truncate">
                  {product.name}
                </h4>
                <span className="font-mono font-bold text-xs text-[#1D3522] shrink-0 tabular-nums">
                  {formatVND(itemTotal)}
                </span>
              </div>

              <p className="text-[11px] text-[#5A6F5C] truncate mt-0.5">
                {product.vietnameseName}
              </p>

              {selectedPotVariant && (
                <div className="mt-1 flex items-center gap-1 text-[11px] text-[#345939] bg-[#EBF1EC] px-2 py-0.5 rounded inline-flex">
                  <Sprout className="w-3 h-3 shrink-0" />
                  <span className="truncate max-w-[200px]">{selectedPotVariant.name}</span>
                </div>
              )}

              <div className="mt-1 text-[11px] text-[#556958]">
                <span>Số lượng: <strong className="font-mono text-[#182C1C]">{quantity}</strong></span>
                {quantity > 1 && (
                  <span className="text-[#7C907E] ml-1 font-mono">
                    ({formatVND(unitPrice)}/cây)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-3.5 pt-3 border-t border-[#2B402E]/10 flex items-center gap-2">
            <button
              onClick={handleOpenCart}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-[#172D1B] hover:bg-[#234228] text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-98 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Xem giỏ hàng</span>
              <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </button>

            <button
              onClick={dismissToast}
              className="py-2 px-3 text-xs font-medium text-[#445846] hover:text-[#182C1C] hover:bg-[#EEF1EC] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Tiếp tục mua
            </button>
          </div>
        </div>

        {/* Dynamic Countdown Progress Bar */}
        <div className="h-1 bg-[#EEF2EC] w-full overflow-hidden">
          <div
            className="h-full bg-[#397244] transition-all ease-linear duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
