import React, { useState } from 'react';
import { Search, PackageCheck, Clock, MapPin, CheckCircle2, AlertCircle, ArrowRight, X, Printer, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Order } from '../types';
import { formatVND, formatDate } from '../utils/format';
import { getSafeImageUrl, handleImageError } from '../utils/imageFallback';

interface HomeOrderTrackerProps {
  onClose?: () => void;
}

export const HomeOrderTracker: React.FC<HomeOrderTrackerProps> = ({ onClose }) => {
  const { orders, setCurrentOrder } = useCart();
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);

  // Sample order for immediate demonstration if user has no placed order yet
  const sampleOrder: Order = {
    id: '3L-88294',
    createdAt: new Date().toISOString(),
    items: [
      {
        id: 'sample-1',
        product: {
          id: 'bonsai-tung-la-han',
          name: 'Bonsai Tùng La Hán Dáng Trực',
          vietnameseName: 'Tùng La Hán (Vạn Niên Tùng)',
          scientificName: 'Podocarpus macrophyllus',
          category: 'bonsai',
          categoryLabel: 'Bonsai Nghệ Thuật',
          price: 3850000,
          rating: 4.9,
          reviewCount: 38,
          image: '/src/assets/images/plant_bonsai_pine_1792897860886.jpg',
          shortDescription: '',
          fullDescription: '',
          careLevel: 'Trung bình',
          lightRequirement: 'Ánh sáng khuếch tán',
          watering: '',
          height: '48cm - 55cm',
          potMaterial: 'Chậu sa sành Bát Tràng',
          fengShuiElement: 'Thủy',
          benefits: [],
          careGuide: { light: '', water: '', soil: '', fertilizer: '', proTip: '' },
          inStock: true
        },
        quantity: 1,
        selectedPotVariant: { id: 'pot-standard', name: 'Chậu Gốm Sa Sành Mộc', extraPrice: 0 }
      }
    ],
    customer: {
      fullName: 'Trần Văn Hoàng',
      phone: '0988 776 554',
      email: 'hoang.tran@gmail.com',
      city: 'TP. Hải Phòng',
      district: 'Thủy Nguyên (Lưu Kiếm)',
      address: 'Số 11 đường số 10, Phường Lưu Kiếm',
      note: 'Giao giờ hành chính, gọi trước khi giao'
    },
    paymentMethod: 'vietqr',
    paymentStatus: 'paid',
    subtotal: 3850000,
    discount: 577500,
    shippingFee: 0,
    total: 3272500,
    appliedCoupon: '3LGARDEN',
    deliveryStatus: 'shipping'
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return;

    setSearched(true);
    // Search in actual saved orders first
    const matched = orders.find(
      (o) =>
        o.id.toLowerCase().includes(cleanQuery) ||
        o.customer.phone.includes(cleanQuery) ||
        o.customer.fullName.toLowerCase().includes(cleanQuery)
    );

    if (matched) {
      setFoundOrder(matched);
    } else if (cleanQuery.includes('88294') || cleanQuery.includes('3l')) {
      setFoundOrder(sampleOrder);
    } else {
      setFoundOrder(null);
    }
  };

  const handleDemoClick = () => {
    setQuery('3L-88294');
    setSearched(true);
    setFoundOrder(sampleOrder);
  };

  const displayOrder = foundOrder;

  return (
    <section id="tra-cuu" className="py-12 sm:py-16 bg-white border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row with Exit Button */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#2B402E]/10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Chức Năng Quản Trị Viên (Admin Only)
            </span>
            <span className="text-xs text-[#526B56] hidden sm:inline">
              Kiểm tra lộ trình, xuất bìa in biên nhận & điều phối đơn hàng
            </span>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Thoát tra cứu đơn"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#18361E] bg-[#EEF2EC] hover:bg-[#DEE6DC] border border-[#2B402E]/15 rounded-xl transition-all cursor-pointer shadow-2xs"
              title="Thoát về trang chính"
            >
              <X className="w-4 h-4 text-[#2C5E35]" />
              <span>Thoát Tra Cứu</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Search input & description */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
              Bộ Phận Điều Phối Vận Đơn
            </span>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#162719] mb-2">
              Tra Cứu Lộ Trình & In Biên Nhận
            </h2>
            <p className="text-xs sm:text-sm text-[#526655] leading-relaxed mb-6">
              Tra cứu nhanh chóng tình trạng các đơn cây cảnh trong hệ thống, kiểm tra chi tiết người nhận, gói bảo hiểm rễ và mở bìa in biên nhận phục vụ giao hàng.
            </p>

            <form onSubmit={handleSearch} className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#607764] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Nhập mã đơn (vd: 3L-88294) hoặc số điện thoại"
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs sm:text-sm text-[#182C1C] placeholder-[#768C79] focus:outline-none focus:ring-1 focus:ring-[#2B5A33]"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-[#1B321F] hover:bg-[#28482E] text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  Kiểm Tra Tiến Độ
                </button>
                <button
                  type="button"
                  onClick={handleDemoClick}
                  className="py-3 px-3.5 bg-[#EEF2EC] hover:bg-[#DEE6DC] text-[#244E2B] text-xs font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  Xem Đơn Mẫu
                </button>
              </div>
            </form>

            <div className="mt-4 text-[11px] text-[#697E6D]">
              💡 <em>Chức năng này lưu trữ toàn bộ các đơn hàng đã đặt để Quản trị viên theo dõi và in ấn biên lai.</em>
            </div>
          </div>

          {/* Right: Live Result Viewer */}
          <div className="lg:col-span-7">
            {displayOrder ? (
              <div className="bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-5 sm:p-6 shadow-xs animate-in fade-in duration-300">
                {/* Order Top Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#2B402E]/10">
                  <div>
                    <span className="text-[11px] text-[#556D58] block">Mã vận đơn cây cảnh:</span>
                    <span className="text-base sm:text-lg font-mono font-bold text-[#182C1C]">
                      {displayOrder.id}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#E2ECE3] text-[#224A29]">
                      {displayOrder.paymentMethod === 'cod' ? 'Chờ thanh toán COD' : 'Đã thanh toán VietQR'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentOrder(displayOrder)}
                      className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-[#18361E] bg-white border border-[#2B402E]/20 rounded-lg hover:bg-[#E8EFE9] transition-colors shadow-2xs cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#2C5E35]" />
                      <span>In Bìa Biên Nhận</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFoundOrder(null)}
                      className="p-1 rounded-lg text-[#5A735E] hover:text-[#182C1C] hover:bg-[#E4ECE5] transition-colors cursor-pointer"
                      title="Đóng kết quả đơn hàng"
                      aria-label="Đóng kết quả"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 4-Step Visual Tracker Bar */}
                <div className="py-6 border-b border-[#2B402E]/10">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#1C3320] text-white flex items-center justify-center font-bold mb-1 shadow-xs">
                        ✓
                      </div>
                      <span className="font-semibold text-[11px] text-[#182C1C]">Đã Xác Nhận</span>
                      <span className="text-[10px] text-[#5A705E]">Khớp đơn hàng</span>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#1C3320] text-white flex items-center justify-center font-bold mb-1 shadow-xs">
                        ✓
                      </div>
                      <span className="font-semibold text-[11px] text-[#182C1C]">Dưỡng Ẩm Rễ</span>
                      <span className="text-[10px] text-[#5A705E]">Kỹ sư vườn duyệt</span>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#2E5E35] text-white flex items-center justify-center font-bold mb-1 animate-pulse shadow-xs">
                        3
                      </div>
                      <span className="font-semibold text-[11px] text-[#2E5E35]">Bọc Khung Gỗ</span>
                      <span className="text-[10px] text-[#2E5E35] font-medium">Đang đóng gói</span>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#E5E9E4] text-[#697E6D] flex items-center justify-center font-bold mb-1">
                        4
                      </div>
                      <span className="text-[11px] text-[#5A705E]">Giao Tận Nhà</span>
                      <span className="text-[10px] text-[#869A89]">Xe chuyên dụng</span>
                    </div>
                  </div>
                </div>

                {/* Items & Recipient Grid */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="font-semibold text-[#182C1C] block mb-2">Tác Phẩm Đã Chọn:</span>
                    <div className="space-y-2">
                      {displayOrder.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-2.5">
                          <img
                            src={getSafeImageUrl(item.product.image)}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover border border-[#2B402E]/10 shrink-0"
                            referrerPolicy="no-referrer"
                            onError={handleImageError}
                          />
                          <div className="min-w-0">
                            <span className="font-medium text-[#182C1C] truncate block">
                              {item.product.name}
                            </span>
                            <span className="text-[11px] text-[#5A725E]">
                              SL: {item.quantity} · {formatVND(item.product.price)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#2B402E]/10 space-y-1">
                    <span className="font-semibold text-[#182C1C] block mb-1">Nơi Nhận Cây:</span>
                    <div className="font-medium text-[#182C1C]">{displayOrder.customer.fullName}</div>
                    <div className="text-[11px] text-[#586E5B]">{displayOrder.customer.phone}</div>
                    <div className="text-[11px] text-[#586E5B] flex items-start gap-1 pt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#306037] shrink-0 mt-0.5" />
                      <span>{displayOrder.customer.address}, {displayOrder.customer.city}</span>
                    </div>
                    <div className="pt-2 border-t border-[#2B402E]/10 flex justify-between font-bold text-xs text-[#182C1C]">
                      <span>Tổng tiền:</span>
                      <span className="font-mono text-[#2B5C33]">{formatVND(displayOrder.total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : searched ? (
              <div className="h-full min-h-[260px] bg-[#F8F9F7] rounded-2xl border border-dashed border-[#2B402E]/20 p-8 flex flex-col items-center justify-center text-center">
                <AlertCircle className="w-10 h-10 text-[#A83226] mb-2 opacity-80" />
                <h4 className="text-sm font-semibold text-[#182C1C]">Không tìm thấy đơn hàng</h4>
                <p className="text-xs text-[#5E7261] mt-1 max-w-sm">
                  Vui lòng kiểm tra lại số điện thoại hoặc mã đơn hàng đã nhập. Bạn cũng có thể bấm "Xem Đơn Mẫu" để trải nghiệm chức năng theo dõi.
                </p>
              </div>
            ) : (
              <div className="h-full min-h-[260px] bg-[#F8F9F7] rounded-2xl border border-[#2B402E]/15 p-8 flex flex-col items-center justify-center text-center">
                <PackageCheck className="w-12 h-12 text-[#3D6944] mb-3 opacity-70" />
                <h4 className="text-sm font-semibold text-[#182C1C]">Chưa nhập mã tra cứu</h4>
                <p className="text-xs text-[#5E7261] mt-1 max-w-sm">
                  Nhập mã đơn hàng hoặc số điện thoại bên trái để xem trực tiếp lộ trình đóng gói và giao nhận cây cảnh của bạn.
                </p>
                <button
                  type="button"
                  onClick={handleDemoClick}
                  className="mt-4 px-4 py-2 bg-white text-[#2B5C33] border border-[#2B402E]/20 rounded-lg text-xs font-semibold hover:bg-[#EEF2EC] transition-colors cursor-pointer"
                >
                  Bấm Thử Nghiệm Với Đơn Mẫu
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
