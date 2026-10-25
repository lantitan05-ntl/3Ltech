import React, { useState } from 'react';
import {
  ShieldCheck,
  Package,
  ShoppingBag,
  Tag,
  DollarSign,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  CheckCheck,
  ExternalLink,
  Search,
  Filter,
  Eye,
  LogOut,
  RefreshCw,
  Sparkles,
  KeyRound
} from 'lucide-react';
import { useAuth, ADMIN_CREDENTIALS } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PLANT_PRODUCTS } from '../data/plants';
import { PlantProduct, Order, PageId } from '../types';

interface AdminDashboardProps {
  onNavigate: (page: PageId) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { currentUser, isAdmin, login, logout } = useAuth();
  const { orders } = useCart();

  const [adminUserInput, setAdminUserInput] = useState('Admin');
  const [adminPassInput, setAdminPassInput] = useState('admin1235');
  const [adminLoginError, setAdminLoginError] = useState<string | null>(null);

  const handleAdminGateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError(null);
    const res = login(adminUserInput, adminPassInput);
    if (!res.success) {
      setAdminLoginError(res.message);
    }
  };

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'vouchers' | 'settings'>('products');
  const [productList, setProductList] = useState<PlantProduct[]>(() => {
    try {
      const saved = localStorage.getItem('3l_garden_custom_products');
      return saved ? JSON.parse(saved) : PLANT_PRODUCTS;
    } catch {
      return PLANT_PRODUCTS;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // New product form state
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newVietName, setNewVietName] = useState('');
  const [newPrice, setNewPrice] = useState(1200000);
  const [newCategory, setNewCategory] = useState<'bonsai' | 'indoor' | 'fengshui' | 'desktop'>('bonsai');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  // Toggle in-stock
  const handleToggleStock = (productId: string) => {
    const updated = productList.map((p) => {
      if (p.id === productId) {
        return { ...p, inStock: !p.inStock };
      }
      return p;
    });
    setProductList(updated);
    localStorage.setItem('3l_garden_custom_products', JSON.stringify(updated));
    showToast('Đã cập nhật trạng thái kho của sản phẩm!');
  };

  // Update product price
  const handlePriceChange = (productId: string, newPriceVal: number) => {
    if (isNaN(newPriceVal) || newPriceVal <= 0) return;
    const updated = productList.map((p) => {
      if (p.id === productId) {
        return { ...p, price: newPriceVal };
      }
      return p;
    });
    setProductList(updated);
    localStorage.setItem('3l_garden_custom_products', JSON.stringify(updated));
    showToast('Đã cập nhật giá bán thành công!');
  };

  // Add new product
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newPlant: PlantProduct = {
      id: `custom-plant-${Date.now()}`,
      name: newTitle.trim(),
      vietnameseName: newVietName.trim() || newTitle.trim(),
      scientificName: 'Botanical specimen',
      category: newCategory,
      categoryLabel:
        newCategory === 'bonsai'
          ? 'Bonsai Nghệ Thuật'
          : newCategory === 'indoor'
          ? 'Cây Lọc Không Khí'
          : newCategory === 'fengshui'
          ? 'Cây Phong Thủy'
          : 'Cây Để Bàn Mini',
      price: Number(newPrice),
      rating: 5.0,
      reviewCount: 1,
      image: '/src/assets/images/plant_bonsai_pine_1792897860886.jpg',
      badge: 'Mới Nhập Vườn',
      shortDescription: 'Tác phẩm cây cảnh mới tuyển chọn tại vườn ươm 3L Garden.',
      fullDescription: 'Cây được ươm rễ khỏe mạnh, dáng thế hài hòa, thích hợp trưng bày phòng khách và bàn làm việc.',
      careLevel: 'Dễ chăm sóc',
      lightRequirement: 'Ánh sáng khuếch tán',
      watering: '2-3 ngày/lần',
      height: '40cm - 60cm',
      potMaterial: 'Chậu gốm sa sành Bát Tràng',
      fengShuiElement: 'Mộc',
      benefits: ['Lọc không khí', 'Hút tài lộc'],
      careGuide: {
        light: 'Ánh sáng tán xạ nhẹ',
        water: 'Tưới ẩm khi đất se khô',
        soil: 'Giá thể hữu cơ vi sinh',
        fertilizer: 'Bón tan chậm 2 tháng/lần',
        proTip: 'Tránh để cây sát luồng gió máy lạnh phả trực tiếp'
      },
      inStock: true
    };

    const updated = [newPlant, ...productList];
    setProductList(updated);
    localStorage.setItem('3l_garden_custom_products', JSON.stringify(updated));
    setIsAddingProduct(false);
    setNewTitle('');
    setNewVietName('');
    showToast(`Đã thêm cây cảnh mới "${newPlant.name}" vào vườn!`);
  };

  // Calculate metrics
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const totalItemsSold = orders.reduce(
    (acc, order) => acc + order.items.reduce((sum, item) => sum + item.quantity, 0),
    0
  );

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-[#F5F7F4]">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#2B402E]/20 p-8 shadow-xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-4 border border-emerald-300 shadow-sm">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-serif font-bold text-[#152B19] mb-1">
            Bảng Quản Lý Trang Web 3L Garden
          </h2>
          <p className="text-xs text-[#526B57] mb-6 leading-relaxed">
            Khu vực dành riêng cho Quản trị viên để quản lý danh mục cây cảnh, cập nhật giá bán, kiểm tra đơn hàng và cài đặt voucher.
          </p>

          <form onSubmit={handleAdminGateLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-[#182C1C] mb-1">Tài khoản Admin</label>
              <input
                type="text"
                value={adminUserInput}
                onChange={(e) => setAdminUserInput(e.target.value)}
                placeholder="Admin"
                className="w-full px-3 py-2.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#182C1C] mb-1">Mật khẩu</label>
              <input
                type="password"
                value={adminPassInput}
                onChange={(e) => setAdminPassInput(e.target.value)}
                placeholder="admin1235"
                className="w-full px-3 py-2.5 bg-[#FAFBF9] border border-[#2B402E]/20 rounded-xl text-xs font-mono"
              />
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs flex items-center justify-between">
              <div>
                <span className="font-semibold text-emerald-950 block">Tài khoản: Admin</span>
                <span className="text-[11px] text-emerald-800">Mật khẩu: admin1235</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAdminUserInput('Admin');
                  setAdminPassInput('admin1235');
                  setAdminLoginError(null);
                }}
                className="px-2.5 py-1 bg-emerald-800 text-white rounded-lg text-[11px] font-semibold cursor-pointer hover:bg-emerald-900"
              >
                Điền nhanh
              </button>
            </div>

            {adminLoginError && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs border border-red-200">
                {adminLoginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm active:scale-98"
            >
              Đăng Nhập Vào Bảng Quản Trị
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#2B402E]/10">
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-[#526B57] hover:text-[#182C1C] transition-colors cursor-pointer"
            >
              ← Quay lại Trang Chủ
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F8F5] min-h-[calc(100vh-80px)] pb-16">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-4 z-50 bg-[#172D1B] text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-emerald-400/30 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Admin Banner */}
      <div className="bg-[#142617] text-white border-b border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-800/40 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Bảng Quản Lý Trang Web · 3L Garden
                </h1>
                <span className="px-2 py-0.5 rounded-md bg-emerald-600/30 text-emerald-300 text-[11px] font-semibold border border-emerald-500/30">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-emerald-100/70 mt-0.5">
                Đăng nhập với tài khoản: <strong>{currentUser?.fullName || 'Admin'}</strong> ({ADMIN_CREDENTIALS.email})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Xem Giao Diện Khách Hàng</span>
            </button>
            <button
              onClick={() => {
                logout();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 text-xs font-semibold border border-red-400/20 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng Xuất Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* 4 Stat Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#526856] mb-2">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Tác Phẩm Trong Vườn</span>
              <Package className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-2xl font-serif font-bold text-[#142817]">{productList.length}</div>
            <div className="text-[11px] text-emerald-700 font-medium mt-1">
              {productList.filter((p) => p.inStock).length} sản phẩm sẵn hàng
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#526856] mb-2">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Đơn Hàng Đã Đặt</span>
              <ShoppingBag className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-2xl font-serif font-bold text-[#142817]">{orders.length}</div>
            <div className="text-[11px] text-[#556F58] mt-1">{totalItemsSold} cây cảnh đã bán</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#526856] mb-2">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Doanh Thu Hệ Thống</span>
              <DollarSign className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-2xl font-serif font-bold text-[#142817] truncate">
              {totalRevenue.toLocaleString('vi-VN')}₫
            </div>
            <div className="text-[11px] text-emerald-700 font-medium mt-1">Qua VietQR & COD</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#526856] mb-2">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Mã Ưu Đãi Hoạt Động</span>
              <Tag className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-2xl font-serif font-bold text-[#142817]">4 Mã</div>
            <div className="text-[11px] text-[#556F58] mt-1">Giảm đến 500.000₫</div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="bg-white rounded-2xl border border-[#2B402E]/10 shadow-xs overflow-hidden mb-6">
          <div className="flex border-b border-[#2B402E]/10 bg-[#FAFBF9] overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'products'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Quản Lý Sản Phẩm Cây Cảnh ({productList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Quản Lý Đơn Hàng ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('vouchers')}
              className={`px-6 py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'vouchers'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Khuyến Mãi & Voucher (4)</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-3.5 text-xs font-semibold flex items-center gap-2 border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'border-[#265930] text-[#18351E] bg-white font-bold'
                  : 'border-transparent text-[#556E58] hover:text-[#18351E]'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>Tài Khoản Admin & Hệ Thống</span>
            </button>
          </div>

          {/* TAB 1: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817]">
                    Danh Sách Cây Cảnh & Bonsai Trong Vườn
                  </h3>
                  <p className="text-xs text-[#526856]">
                    Chỉnh sửa giá trực tiếp, bật/tắt trạng thái còn hàng hoặc thêm cây cảnh mới.
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={() => setIsAddingProduct(!isAddingProduct)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B3620] hover:bg-[#284E2F] text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAddingProduct ? 'Đóng Biểu Mẫu' : 'Thêm Cây Mới Vào Vườn'}</span>
                  </button>
                </div>
              </div>

              {/* Add New Product Form */}
              {isAddingProduct && (
                <form
                  onSubmit={handleCreateProduct}
                  className="mb-8 p-5 bg-[#F2F6F2] rounded-2xl border border-[#2B402E]/20 space-y-4 animate-in fade-in"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C3E23]">
                    Nhập Thông Tin Tác Phẩm Mới
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2C4830] mb-1">
                        Tên tác phẩm (vd: Bonsai Tùng Tuyết)
                      </label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Tên cây cảnh..."
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2C4830] mb-1">
                        Tên gọi dân gian
                      </label>
                      <input
                        type="text"
                        value={newVietName}
                        onChange={(e) => setNewVietName(e.target.value)}
                        placeholder="Tùng Tuyết mini..."
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2C4830] mb-1">
                        Giá bán (VNĐ)
                      </label>
                      <input
                        type="number"
                        min="50000"
                        step="10000"
                        value={newPrice}
                        onChange={(e) => setNewPrice(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2C4830] mb-1">
                        Danh mục
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border border-[#2B402E]/20 rounded-xl text-xs"
                      >
                        <option value="bonsai">Bonsai Nghệ Thuật</option>
                        <option value="indoor">Cây Lọc Không Khí</option>
                        <option value="fengshui">Cây Phong Thủy</option>
                        <option value="desktop">Cây Để Bàn Mini</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingProduct(false)}
                      className="px-3 py-1.5 bg-white text-xs text-[#526856] rounded-lg border border-[#2B402E]/15 cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-[#1B3620] hover:bg-[#264D2D] text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Lưu Tác Phẩm
                    </button>
                  </div>
                </form>
              )}

              {/* Products Table */}
              <div className="overflow-x-auto border border-[#2B402E]/10 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAFBF9] border-b border-[#2B402E]/10 text-[#4B634F] font-semibold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">Hình Ảnh</th>
                      <th className="p-3">Tên Cây Cảnh</th>
                      <th className="p-3">Danh Mục</th>
                      <th className="p-3">Giá Bán (VNĐ)</th>
                      <th className="p-3">Kho Hàng</th>
                      <th className="p-3">Đánh Giá</th>
                      <th className="p-3 text-right">Thao Tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2B402E]/10">
                    {productList.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F9FAF8] transition-colors">
                        <td className="p-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-lg border border-[#2B402E]/10"
                          />
                        </td>
                        <td className="p-3 font-semibold text-[#162719]">
                          <div className="truncate max-w-[200px]">{product.name}</div>
                          <span className="text-[11px] font-normal text-[#607764]">
                            {product.vietnameseName}
                          </span>
                        </td>
                        <td className="p-3 text-[#39503D]">
                          <span className="px-2 py-0.5 rounded-md bg-[#EEF2EC] text-[11px] font-medium">
                            {product.categoryLabel}
                          </span>
                        </td>
                        <td className="p-3 font-mono font-bold text-[#1E3E24]">
                          <input
                            type="number"
                            defaultValue={product.price}
                            onBlur={(e) => handlePriceChange(product.id, Number(e.target.value))}
                            className="w-28 px-2 py-1 bg-white border border-[#2B402E]/15 rounded-lg text-xs font-mono font-semibold"
                          />
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={() => handleToggleStock(product.id)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                              product.inStock
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-red-100 text-red-800 hover:bg-red-200'
                            }`}
                          >
                            {product.inStock ? '✓ Còn Hàng' : '✕ Hết Hàng'}
                          </button>
                        </td>
                        <td className="p-3 text-[#526856]">
                          ★ {product.rating} ({product.reviewCount})
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => onNavigate('products')}
                            className="text-[#2B6336] hover:underline font-semibold cursor-pointer"
                          >
                            Xem trên web
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ORDER MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="p-6">
              <div className="flex items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#142817]">
                    Quản Lý Đơn Hàng Khách Hàng
                  </h3>
                  <p className="text-xs text-[#526856]">
                    Theo dõi các đơn hàng được gửi từ giỏ hàng và thanh toán trực tuyến.
                  </p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="py-16 text-center bg-[#FAFBF9] rounded-2xl border border-dashed border-[#2B402E]/20">
                  <ShoppingBag className="w-12 h-12 text-[#648469] mx-auto mb-3 opacity-50" />
                  <h4 className="text-sm font-semibold text-[#182C1C]">Chưa có đơn hàng nào</h4>
                  <p className="text-xs text-[#586D5B] mt-1 max-w-sm mx-auto">
                    Khi khách hàng đặt mua cây cảnh hoặc chậu gốm, thông tin đơn hàng và mã vận đơn sẽ hiển thị đầy đủ tại đây.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2B402E]/10 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-sm text-[#18361E]">
                            Mã: {order.id}
                          </span>
                          <span className="text-xs text-[#5E7562]">
                            {new Date(order.createdAt).toLocaleString('vi-VN')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EAF2EB] text-[#24522B] border border-[#2B402E]/15">
                            {order.deliveryStatus === 'confirmed'
                              ? 'Đã xác nhận'
                              : order.deliveryStatus === 'packing'
                              ? 'Đang đóng khung gỗ'
                              : order.deliveryStatus === 'shipping'
                              ? 'Đang giao hàng'
                              : 'Đã giao thành công'}
                          </span>
                          <span className="font-mono font-bold text-sm text-[#193A20]">
                            {order.total.toLocaleString('vi-VN')}₫
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <strong className="block text-[#182C1C] mb-1">Thông tin khách hàng:</strong>
                          <p className="text-[#4E6652]">Họ tên: {order.customer.fullName}</p>
                          <p className="text-[#4E6652]">Số điện thoại: {order.customer.phone}</p>
                          <p className="text-[#4E6652]">
                            Địa chỉ: {order.customer.address}, {order.customer.district},{' '}
                            {order.customer.city}
                          </p>
                          <p className="text-[#4E6652] mt-1">
                            Hình thức: <strong>{order.paymentMethod.toUpperCase()}</strong> ({order.paymentStatus === 'paid' ? 'Đã thanh toán' : 'Chờ thu COD'})
                          </p>
                        </div>
                        <div>
                          <strong className="block text-[#182C1C] mb-1">Cây cảnh đã đặt:</strong>
                          <ul className="space-y-1">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex items-center justify-between text-[#3F5743]">
                                <span>
                                  {item.product.name} (x{item.quantity})
                                </span>
                                <span className="font-mono font-semibold">
                                  {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: VOUCHERS MANAGEMENT */}
          {activeTab === 'vouchers' && (
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-base font-serif font-bold text-[#142817]">
                  Kho Mã Ưu Đãi & Khuyến Mãi 3L Garden
                </h3>
                <p className="text-xs text-[#526856]">
                  Các mã giảm giá áp dụng khi khách hàng mua cây tại vườn hoặc đặt giao tận nhà.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2 py-1 rounded border border-[#2B402E]/15">
                        VUONXANH10
                      </span>
                      <span className="text-xs font-semibold text-emerald-800">Giảm 10%</span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Giảm ngay 10% giá trị đơn hàng cho khách mua cây cảnh nội thất.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold">
                    Đang hoạt động trên toàn hệ thống
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2 py-1 rounded border border-[#2B402E]/15">
                        CHAOBAN15
                      </span>
                      <span className="text-xs font-semibold text-emerald-800">Giảm 15%</span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Ưu đãi 15% dành riêng cho khách hàng đăng ký thành viên mới lần đầu.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold">
                    Áp dụng cho thành viên mới
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2 py-1 rounded border border-[#2B402E]/15">
                        FREESHIP1TR
                      </span>
                      <span className="text-xs font-semibold text-emerald-800">Miễn Phí Ship</span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Miễn phí vận chuyển tận nhà kèm đóng khung gỗ cho đơn từ 1.000.000₫.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold">
                    Tự động gợi ý trong giỏ hàng
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAFBF9] border border-[#2B402E]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-sm text-[#1B3A21] bg-white px-2 py-1 rounded border border-[#2B402E]/15">
                        BONSAIVIP
                      </span>
                      <span className="text-xs font-semibold text-emerald-800">Giảm 500.000₫</span>
                    </div>
                    <p className="text-xs text-[#526856]">
                      Khuyến mãi đặc biệt cho các tác phẩm Bonsai Tùng La Hán và cây nghệ thuật cao cấp.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-[11px] text-[#2C6236] font-semibold">
                    Dành cho đơn từ 3.000.000₫
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ADMIN SETTINGS & CREDENTIALS */}
          {activeTab === 'settings' && (
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-base font-serif font-bold text-[#142817]">
                  Thông Tin Tài Khoản Quản Trị & Cửa Hàng
                </h3>
                <p className="text-xs text-[#526856]">
                  Chi tiết cấu hình tài khoản quyền admin quản trị website 3L Garden.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Admin credentials box */}
                <div className="p-5 rounded-2xl bg-[#F0F5F1] border border-[#2B402E]/20 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#16351B] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Tài Khoản Quản Trị Hệ Thống</span>
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Tên tài khoản admin:</span>
                      <strong className="text-[#152F1A] font-mono">{ADMIN_CREDENTIALS.username}</strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Mật khẩu quản trị:</span>
                      <strong className="text-[#152F1A] font-mono bg-white px-2 py-0.5 rounded border border-[#2B402E]/15">
                        {ADMIN_CREDENTIALS.password}
                      </strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Email quản trị:</span>
                      <strong className="text-[#152F1A]">{ADMIN_CREDENTIALS.email}</strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Cấp độ quyền:</span>
                      <strong className="text-emerald-800">Toàn quyền Super Administrator</strong>
                    </div>
                  </div>
                </div>

                {/* Showroom & Nursery details */}
                <div className="p-5 rounded-2xl bg-white border border-[#2B402E]/15 space-y-3 shadow-xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#16351B]">
                    Thông Tin Showroom & Hotline Vườn
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Tên thương hiệu:</span>
                      <strong className="text-[#152F1A]">3L Garden (Lành · Lộc · Lâu)</strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Địa chỉ showroom:</span>
                      <strong className="text-[#152F1A]">Số 11 đường số 10, P. Lưu Kiếm, TP. Hải Phòng</strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Hotline tư vấn:</span>
                      <strong className="text-[#152F1A] font-mono">1900 8829</strong>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#2B402E]/10">
                      <span className="text-[#556F58]">Giờ mở cửa:</span>
                      <strong className="text-[#152F1A]">8:00 - 20:00 hàng ngày</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
