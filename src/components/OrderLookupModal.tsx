import React, { useState, useMemo } from 'react';
import { X, Search, PackageCheck, Calendar, ArrowRight, LogIn, UserPlus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatVND, formatDate } from '../utils/format';
import { Order } from '../types';

const getStatusLabel = (status: Order['deliveryStatus']) => {
  switch (status) {
    case 'confirmed':
      return 'Đã xác nhận';
    case 'packing':
      return 'Đang bọc khung';
    case 'shipping':
      return 'Đang vận chuyển';
    case 'delivered':
      return 'Đã giao thành công';
    default:
      return 'Đang xử lý';
  }
};

export const OrderLookupModal: React.FC = () => {
  const { isOrderLookupOpen, closeOrderLookup, orders, myOrders, setCurrentOrder } = useCart();
  const { currentUser, isAdmin, openAuth } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const displayedOrders = useMemo(() => {
    if (!isAdmin) {
      return myOrders;
    }
    const query = searchTerm.trim().toLowerCase();
    if (!query) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(query) ||
        o.customer.phone.includes(query) ||
        o.customer.fullName.toLowerCase().includes(query)
    );
  }, [isAdmin, orders, myOrders, searchTerm]);

  if (!isOrderLookupOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleSelectOrder = (order: Order) => {
    setCurrentOrder(order);
    closeOrderLookup();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA] flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <PackageCheck className="w-5 h-5 text-[#2C5E35] shrink-0" />
            <h2 className="text-base sm:text-lg font-serif font-bold text-[#182C1C] truncate">
              {isAdmin ? 'Tra Cứu Đơn Hàng Cây Cảnh (Admin)' : 'Theo Dõi Đơn Hàng Của Tôi'}
            </h2>
          </div>
          <button
            onClick={closeOrderLookup}
            aria-label="Đóng cửa sổ"
            className="p-2 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 sm:space-y-5">
          {/* Admin-only Search Bar */}
          {isAdmin && (
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#607764] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nhập mã đơn (3L-...), SĐT hoặc tên khách hàng"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F7F9F6] border border-[#2B402E]/20 rounded-lg text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2B5A33]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#1B321F] hover:bg-[#28482E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Tìm Kiếm
              </button>
            </form>
          )}

          {/* Non-admin unauthenticated prompt */}
          {!isAdmin && !currentUser ? (
            <div className="p-6 sm:p-8 text-center bg-[#F8F9F7] rounded-xl border border-[#2B402E]/10 space-y-4">
              <PackageCheck className="w-10 h-10 text-[#3D6944] mx-auto opacity-80" />
              <div>
                <h3 className="text-base font-serif font-bold text-[#182C1C]">
                  Vui lòng đăng nhập để theo dõi đơn hàng
                </h3>
                <p className="text-xs sm:text-sm text-[#485D4B] mt-1.5">
                  Chỉ chủ tài khoản mới có thể xem tiến độ và chi tiết các đơn hàng của mình.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    closeOrderLookup();
                    openAuth('login');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#1B321F] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng Nhập</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeOrderLookup();
                    openAuth('register');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-white hover:bg-[#EEF2EC] text-[#18361E] text-sm font-semibold rounded-xl border border-[#2B402E]/20 transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Đăng Ký</span>
                </button>
              </div>
            </div>
          ) : (
            /* Results List */
            <div>
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#526855] mb-3">
                {isAdmin
                  ? `Danh Sách Đơn Hàng (${displayedOrders.length})`
                  : `Đơn Hàng Của Tài Khoản (${displayedOrders.length})`}
              </h3>

              {displayedOrders.length === 0 ? (
                <div className="p-8 text-center bg-[#F8F9F7] rounded-xl border border-[#2B402E]/10">
                  <PackageCheck className="w-9 h-9 text-[#668069] mx-auto mb-2 opacity-60" />
                  <p className="text-sm text-[#485D4B] font-medium">
                    {isAdmin
                      ? 'Không tìm thấy đơn hàng nào phù hợp với từ khóa trên.'
                      : 'Tài khoản của bạn chưa có đơn hàng nào.'}
                  </p>
                  <p className="text-xs text-[#697E6D] mt-1">
                    Đơn hàng của bạn sẽ được lưu tự động theo tài khoản sau khi hoàn tất đặt hàng.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {displayedOrders.map((order) => (
                    <div
                      key={order.id}
                      onClick={() => handleSelectOrder(order)}
                      className="p-4 bg-white rounded-xl border border-[#2B402E]/15 hover:border-[#2B402E]/35 hover:shadow-sm transition-all cursor-pointer text-xs sm:text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#2B402E]/10">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-[#182C1C] text-sm sm:text-base">
                            {order.id}
                          </span>
                          <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-[#EAF0EB] text-[#244E2B]">
                            {getStatusLabel(order.deliveryStatus)}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-[#182C1C] text-sm sm:text-base tabular-nums">
                          {formatVND(order.total)}
                        </span>
                      </div>

                      <div className="pt-2.5 flex items-center justify-between text-[#536856]">
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(order.createdAt)}</span>
                        </div>
                        <span className="text-[#2C6236] font-semibold flex items-center gap-1 text-xs sm:text-sm">
                          <span>Xem chi tiết</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>

                      <div className="mt-2 text-xs text-[#3D5240] truncate">
                        {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
