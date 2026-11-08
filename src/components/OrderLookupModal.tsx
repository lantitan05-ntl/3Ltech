import React, { useState } from 'react';
import { X, Search, PackageCheck, Calendar, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatVND, formatDate } from '../utils/format';
import { Order } from '../types';

export const OrderLookupModal: React.FC = () => {
  const { isOrderLookupOpen, closeOrderLookup, orders, setCurrentOrder } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [foundOrders, setFoundOrders] = useState<Order[]>(orders);

  if (!isOrderLookupOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      setFoundOrders(orders);
      return;
    }
    const filtered = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(query) ||
        o.customer.phone.includes(query) ||
        o.customer.fullName.toLowerCase().includes(query)
    );
    setFoundOrders(filtered);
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
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA] flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <PackageCheck className="w-5 h-5 text-[#2C5E35] shrink-0" />
            <h2 className="text-sm sm:text-base font-serif font-bold text-[#182C1C] truncate">
              Tra Cứu Đơn Hàng Cây Cảnh
            </h2>
          </div>
          <button
            onClick={closeOrderLookup}
            aria-label="Đóng tra cứu"
            className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 sm:space-y-5">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#607764] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Nhập mã đơn (MN-...) hoặc số điện thoại"
                className="w-full pl-9 pr-3 py-2 bg-[#F7F9F6] border border-[#2B402E]/20 rounded-lg text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2B5A33]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-[#1B321F] hover:bg-[#28482E] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Tìm Kiếm
            </button>
          </form>

          {/* Results List */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#526855] mb-2.5">
              Danh Sách Đơn Hàng ({foundOrders.length})
            </h3>

            {foundOrders.length === 0 ? (
              <div className="p-8 text-center bg-[#F8F9F7] rounded-xl border border-[#2B402E]/10">
                <PackageCheck className="w-8 h-8 text-[#668069] mx-auto mb-2 opacity-60" />
                <p className="text-xs text-[#485D4B]">
                  Không tìm thấy đơn hàng nào phù hợp với từ khóa trên.
                </p>
                <p className="text-[11px] text-[#697E6D] mt-1">
                  Đơn hàng của bạn sẽ được lưu tự động sau khi hoàn tất thanh toán.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {foundOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => handleSelectOrder(order)}
                    className="p-3.5 bg-white rounded-xl border border-[#2B402E]/15 hover:border-[#2B402E]/35 hover:shadow-sm transition-all cursor-pointer text-xs"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-[#2B402E]/10">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#182C1C] text-sm">
                          {order.id}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EAF0EB] text-[#244E2B]">
                          {order.paymentStatus === 'paid' ? 'Đã Thanh Toán' : 'Chờ Thanh Toán COD'}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-[#182C1C] text-sm tabular-nums">
                        {formatVND(order.total)}
                      </span>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[#536856]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatDate(order.createdAt)}</span>
                      </div>
                      <span className="text-[#2C6236] font-semibold flex items-center gap-1">
                        <span>Xem chi tiết</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="mt-2 text-[11px] text-[#3D5240] truncate">
                      {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
