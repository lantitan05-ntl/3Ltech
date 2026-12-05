import React, { useEffect, useState } from 'react';
import { AlertTriangle, MapPin, X, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const AddressAlertToast: React.FC = () => {
  const { missingAddressNotice, dismissMissingAddressNotice } = useCart();
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!missingAddressNotice) {
      setProgress(100);
      return;
    }

    setProgress(100);
    const duration = 5500;
    const intervalTime = 35;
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
  }, [missingAddressNotice, isPaused]);

  if (!missingAddressNotice) return null;

  const handleFocusAddressInput = () => {
    const targetId = missingAddressNotice.focusInputId;
    dismissMissingAddressNotice();
    if (!targetId) return;
    setTimeout(() => {
      const el = document.getElementById(targetId) as HTMLInputElement | null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
    }, 60);
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[70] max-w-sm sm:max-w-md w-[calc(100vw-2rem)] animate-toast-enter pointer-events-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-amber-300 overflow-hidden text-left backdrop-blur-md">
        {/* Top Warning Header */}
        <div className="bg-[#0B1F3A] px-4 py-2.5 flex items-center justify-between text-white border-b border-amber-400/30">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 text-[#0B1F3A] stroke-[2.5]" />
            </div>
            <span className="text-xs font-bold tracking-wide text-amber-200 truncate">
              {missingAddressNotice.title}
            </span>
          </div>

          <button
            type="button"
            onClick={dismissMissingAddressNotice}
            aria-label="Đóng thông báo địa chỉ"
            className="text-slate-300 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-3.5 sm:p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {missingAddressNotice.message}
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={dismissMissingAddressNotice}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Đã hiểu
            </button>
            {missingAddressNotice.focusInputId && (
              <button
                type="button"
                onClick={handleFocusAddressInput}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-[#0B1F3A] text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <span>Nhập địa chỉ ngay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Countdown Progress Bar */}
        <div className="h-1 bg-amber-100 w-full overflow-hidden">
          <div
            className="h-full bg-amber-500 transition-all ease-linear duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
