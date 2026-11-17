/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AiChatProvider, useAiChat } from './context/AiChatContext';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeFunctionHub } from './components/HomeFunctionHub';
import { AboutSection } from './components/AboutSection';
import { ProductFilter } from './components/ProductFilter';
import { ProductCard } from './components/ProductCard';
import { ContactSection } from './components/ContactSection';
import { HomeVoucherSection } from './components/HomeVoucherSection';
import { HomeOrderTracker } from './components/HomeOrderTracker';
import { HomeCareGuideSection } from './components/HomeCareGuideSection';
import { AdminDashboard } from './components/AdminDashboard';
import { Breadcrumb } from './components/Breadcrumb';
import { AiChatWidget } from './components/AiChatWidget';
import { MenuDrawer } from './components/MenuDrawer';
import { AuthModal } from './components/AuthModal';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CartToast } from './components/CartToast';
import { FavoritesToast } from './components/FavoritesToast';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderLookupModal } from './components/OrderLookupModal';
import { CareGuideDrawer } from './components/CareGuideDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { FadeIn } from './components/FadeIn';
import { PLANT_PRODUCTS } from './data/plants';
import { PlantCategory, PageId, PlantProduct } from './types';
import { Sprout, Sparkles, Quote, PhoneCall, ArrowRight, BookOpen, Compass, ShieldCheck, Heart } from 'lucide-react';

function ShopContent() {
  const { selectedProduct, setSelectedProduct } = useCart();
  const { isAdmin } = useAuth();
  const { openChat } = useAiChat();
  const { favoriteProducts } = useFavorites();

  // Active page state with URL hash synchronization
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const rawHash = window.location.hash.replace('#', '');
    const validPages: PageId[] = ['home', 'products', 'about', 'guide', 'tracking', 'vouchers', 'contact', 'admin', 'favorites'];
    if (validPages.includes(rawHash as PageId)) {
      return rawHash as PageId;
    }
    if (rawHash === 'san-pham') return 'products';
    if (rawHash === 'gioi-thieu') return 'about';
    if (rawHash === 'cam-nang') return 'guide';
    if (rawHash === 'tra-cuu' || rawHash === 'theo-doi') return 'tracking';
    if (rawHash === 'uu-dai') return 'vouchers';
    if (rawHash === 'lien-he') return 'contact';
    if (rawHash === 'quan-tri' || rawHash === 'admin') return 'admin';
    if (rawHash === 'yeu-thich' || rawHash === 'favorites') return 'favorites';
    return 'home';
  });

  const [currentCategory, setCurrentCategory] = useState<PlantCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLight, setSelectedLight] = useState('all');
  const [selectedFengShui, setSelectedFengShui] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Persistent Custom Products state managed by Admin (CRUD)
  const [products, setProducts] = useState<PlantProduct[]>(() => {
    try {
      const saved = localStorage.getItem('3l_garden_custom_products');
      if (saved) {
        const parsed: PlantProduct[] = JSON.parse(saved);
        const existingIds = new Set(parsed.map((p) => p.id));
        const missingDefaults = PLANT_PRODUCTS.filter((p) => !existingIds.has(p.id));
        if (missingDefaults.length > 0) {
          const merged = [...parsed, ...missingDefaults];
          try {
            localStorage.setItem('3l_garden_custom_products', JSON.stringify(merged));
          } catch {}
          return merged;
        }
        return parsed;
      }
      return PLANT_PRODUCTS;
    } catch {
      return PLANT_PRODUCTS;
    }
  });

  const handleUpdateProducts = (updated: PlantProduct[]) => {
    setProducts(updated);
    try {
      localStorage.setItem('3l_garden_custom_products', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  };

  // Handle browser Back / Forward buttons & URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '');
      const validPages: PageId[] = ['home', 'products', 'about', 'guide', 'tracking', 'vouchers', 'contact', 'admin', 'favorites'];
      if (validPages.includes(rawHash as PageId)) {
        setCurrentPage(rawHash as PageId);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'san-pham') {
        setCurrentPage('products');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'gioi-thieu') {
        setCurrentPage('about');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'cam-nang') {
        setCurrentPage('guide');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'tra-cuu' || rawHash === 'theo-doi') {
        setCurrentPage('tracking');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'uu-dai') {
        setCurrentPage('vouchers');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'lien-he') {
        setCurrentPage('contact');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'quan-tri' || rawHash === 'admin') {
        setCurrentPage('admin');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (rawHash === 'yeu-thich' || rawHash === 'favorites') {
        setCurrentPage('favorites');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (!rawHash) {
        setCurrentPage('home');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, catId?: string) => {
    if (catId) {
      setCurrentCategory(catId as PlantCategory);
    }
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSearchFromHeader = () => {
    navigateTo('products');
    setTimeout(() => {
      const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (searchInput) searchInput.focus();
    }, 120);
  };

  // Filtered & Sorted Plants for Product Catalog
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (currentCategory !== 'all' && product.category !== currentCategory) {
        return false;
      }
      if (selectedLight !== 'all' && product.lightRequirement !== selectedLight) {
        return false;
      }
      if (
        selectedFengShui !== 'all' &&
        product.fengShuiElement !== 'Đa năng' &&
        product.fengShuiElement !== selectedFengShui
      ) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(query);
        const matchVietName = product.vietnameseName.toLowerCase().includes(query);
        const matchCategory = product.categoryLabel.toLowerCase().includes(query);
        const matchBenefit = product.benefits.some((b: string) => b.toLowerCase().includes(query));
        if (!matchName && !matchVietName && !matchCategory && !matchBenefit) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, currentCategory, selectedLight, selectedFengShui, searchQuery, sortBy]);

  // Featured 6 plants displayed on Homepage
  const featuredHomepagePlants = useMemo(() => {
    return products.slice(0, 6);
  }, [products]);

  return (
    <div className="min-h-screen bg-[#FBFBFA] flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      {/* Top Header Navigation (Cố định ở đầu trang với các mục điều hướng chuyển trang) */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenSearch={handleOpenSearchFromHeader}
      />

      {/* ========================================================
          PAGE 1: TRANG CHỦ (HOME DASHBOARD & HIGHLIGHTS)
          ======================================================== */}
      {currentPage === 'home' && (
        <main className="flex-1">
          {/* Grand Hero with Full-Bleed Courtyard Background Image */}
          <FadeIn direction="up">
            <Hero
              onExploreClick={() => navigateTo('products')}
              onOpenCareGuide={() => navigateTo('guide')}
            />
          </FadeIn>

          {/* Các Mục Điều Hướng Ra Trang Chính (Homepage Navigation Portal Hub) */}
          <FadeIn direction="up" delay={80}>
            <HomeFunctionHub onNavigate={navigateTo} />
          </FadeIn>

          {/* Featured Plants Preview on Homepage */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase mb-1">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Bộ Sưu Tập Tiêu Biểu</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#142918]">
                    Tác Phẩm Cây Cảnh & Bonsai Bán Chạy Nhất
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo('products')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1F4C27] hover:text-[#123118] bg-[#EAEFEA] hover:bg-[#DEE7DE] px-5 py-3 rounded-xl transition-all cursor-pointer self-start sm:self-auto group border border-[#2B402E]/10"
                >
                  <span>Xem tất cả {products.length}+ tác phẩm</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* 6 Featured Plants Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {featuredHomepagePlants.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>

              {/* View All Products CTA */}
              <div className="mt-12 text-center">
                <button
                  onClick={() => navigateTo('products')}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1B3520] hover:bg-[#284E2F] text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <Sprout className="w-5 h-5 text-emerald-400" />
                  <span>Khám Phá Toàn Bộ Cửa Hàng Cây Cảnh</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </FadeIn>
          </section>

          {/* Quick Care Guide Highlight */}
          <section className="bg-white border-y border-[#2A3B2C]/10 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block">
                    Cẩm Nang Dưỡng Cây
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#142817] leading-tight">
                    Nuôi cây không khó khi bạn hiểu nhịp thở của tự nhiên
                  </h2>
                  <p className="text-sm sm:text-base text-[#546A57] leading-relaxed">
                    Tại 3L Garden, chúng tôi không chỉ bán cây mà còn đồng hành chăm sóc trọn đời. Từ kỹ thuật tưới nước "bất can bất tưới" đến cách đo ánh sáng phòng máy lạnh đều được nghệ nhân ghi chú tỉ mỉ.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigateTo('guide')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#265730] hover:bg-[#316E3E] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Xem Sổ Tay Chăm Sóc Chi Tiết</span>
                    </button>
                    <button
                      onClick={() => openChat()}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F0F4EF] hover:bg-[#E3EBE1] text-[#1E3E24] text-xs sm:text-sm font-semibold border border-[#2B402E]/15 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span>Hỏi Bác Sĩ Cây AI</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#FBFBFA] border border-[#2B402E]/10">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#295632] flex items-center justify-center font-bold text-xs mb-3">
                      01
                    </div>
                    <h3 className="text-sm font-semibold text-[#182C1C] mb-1">Tưới Đúng Thời Điểm</h3>
                    <p className="text-xs text-[#556D59] leading-relaxed">
                      Chỉ tưới khi 2-3cm đất mặt đã khô ráo hoàn toàn. Thà để cây hơi khát còn hơn để úng nước.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FBFBFA] border border-[#2B402E]/10">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#295632] flex items-center justify-center font-bold text-xs mb-3">
                      02
                    </div>
                    <h3 className="text-sm font-semibold text-[#182C1C] mb-1">Ánh Sáng Khuếch Tán</h3>
                    <p className="text-xs text-[#556D59] leading-relaxed">
                      Đặt cây cách cửa sổ kính từ 1 - 2 mét, tránh nắng gắt buổi trưa làm cháy viền lá non.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FBFBFA] border border-[#2B402E]/10">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF0EA] text-[#295632] flex items-center justify-center font-bold text-xs mb-3">
                      03
                    </div>
                    <h3 className="text-sm font-semibold text-[#182C1C] mb-1">Giá Thể Vi Sinh</h3>
                    <p className="text-xs text-[#556D59] leading-relaxed">
                      Đất trộn sẵn xơ dừa lên men, đá perlite và trùn quế giúp rễ thở khỏe, không mùi khó chịu.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Reviews & Standards */}
          <section className="py-16 bg-[#F8F9F7] border-b border-[#2A3B2C]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
                  Đánh Giá Từ Khách Hàng
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719]">
                  Cảm Nhận Từ Những Gia Chủ Yêu Thiên Nhiên
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#2B402E]/10 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-[#2E5E36]/30 mb-3" />
                    <p className="text-xs sm:text-sm text-[#3E5242] leading-relaxed italic">
                      "Mình đặt cây Bonsai Tùng La Hán về Hải Phòng. Cây đóng thùng gỗ chắc chắn, mở ra lá xanh bóng mướt không rụng 1 cành. Rất thích phong cách gốm sa sành wabi-sabi của 3L Garden."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs sm:text-sm">
                    <strong className="block text-[#182C1C]">KTS. Hoàng Minh Trí</strong>
                    <span className="text-xs text-[#697E6E]">Kiến trúc sư nội thất Hải Phòng</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#2B402E]/10 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-[#2E5E36]/30 mb-3" />
                    <p className="text-xs sm:text-sm text-[#3E5242] leading-relaxed italic">
                      "Cây Kim Ngân củ to và dáng vững chãi. Sau 3 tuần cây ra thêm 2 đọt non mập mạp. Rất hài lòng về chất lượng đất vi sinh và tư vấn nhiệt tình của kỹ sư nông nghiệp."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs sm:text-sm">
                    <strong className="block text-[#182C1C]">Chị Lê Thu Trang</strong>
                    <span className="text-xs text-[#697E6E]">Gia chủ tại Thủy Nguyên, Hải Phòng</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#2B402E]/10 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-[#2E5E36]/30 mb-3" />
                    <p className="text-xs sm:text-sm text-[#3E5242] leading-relaxed italic">
                      "Cây Bàng Singapore thân thẳng đứng tôn hẳn không gian quán cafe lên. Chính sách bảo hành 30 ngày 1 đổi 1 làm mình cực kỳ yên tâm khi mua sắm tại 3L Garden."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2B402E]/10 text-xs sm:text-sm">
                    <strong className="block text-[#182C1C]">Anh Đặng Quốc Cường</strong>
                    <span className="text-xs text-[#697E6E]">Chủ quán The Coffee Corner, TP. Hải Phòng</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Hotline & Consultation CTA Banner */}
          <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#172D1B] text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
                <div className="space-y-2 text-center lg:text-left">
                  <h3 className="text-lg sm:text-xl font-serif font-bold">
                    Bạn chưa biết chọn loại cây nào hợp với không gian và bản mệnh?
                  </h3>
                  <p className="text-sm sm:text-base text-[#D1E0D4] max-w-xl">
                    Đội ngũ nghệ nhân và kỹ sư vườn 3L Garden luôn sẵn sàng hỗ trợ tư vấn cây hợp phong thủy, lượng nắng phòng khách và phòng làm việc miễn phí.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <button
                    onClick={() => openChat()}
                    className="px-5 py-3.5 bg-[#387642] hover:bg-[#458C51] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                    <span>Trò Chuyện Với AI 24/7</span>
                  </button>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="px-5 py-3.5 bg-[#EBF1EB] hover:bg-[#DEE7DF] text-[#162B1A] font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    Đến Thăm Showroom Hải Phòng
                  </button>
                  <a
                    href="tel:19008829"
                    className="px-5 py-3.5 bg-[#2D5A33] hover:bg-[#387040] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all text-center cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Hotline: 1900 8829</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          PAGE 2: TRANG SẢN PHẨM & BONSAI (CATALOG)
          ======================================================== */}
      {currentPage === 'products' && (
        <main className="flex-1">
          <Breadcrumb
            items={[
              { label: 'Sản Phẩm & Bonsai' },
              ...(currentCategory !== 'all' ? [{ label: products.find(p => p.category === currentCategory)?.categoryLabel || currentCategory }] : [])
            ]}
            onNavigate={navigateTo}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <FadeIn direction="up">
              {/* Page Title & Subtitle */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-6 border-b border-[#2A3B2C]/10">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#3D6944] uppercase mb-1">
                    Cửa Hàng 3L Garden · Tuyển Chọn Thuần Khí Hậu
                  </div>
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    Tất Cả Tác Phẩm Cây Cảnh & Bonsai
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-[#546A57] max-w-md">
                  Mỗi tác phẩm đều được nghệ nhân dưỡng rễ khỏe mạnh từ 6 đến 24 tháng trong chậu gốm sa sành thủ công, sẵn sàng sinh trưởng bền vững trong ngôi nhà bạn.
                </p>
              </div>

              {/* Interactive Search & Multi-criteria Filters */}
              <ProductFilter
                currentCategory={currentCategory}
                onSelectCategory={setCurrentCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedLight={selectedLight}
                onSelectLight={setSelectedLight}
                selectedFengShui={selectedFengShui}
                onSelectFengShui={setSelectedFengShui}
                sortBy={sortBy}
                onSelectSort={setSortBy}
                totalFilteredCount={filteredProducts.length}
              />

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="my-16 p-12 bg-white rounded-2xl border border-[#2B402E]/10 text-center max-w-md mx-auto shadow-xs">
                  <Sprout className="w-12 h-12 text-[#648469] mx-auto mb-3 opacity-60" />
                  <h3 className="text-base font-semibold text-[#182C1C]">Không tìm thấy sản phẩm phù hợp</h3>
                  <p className="text-xs text-[#586D5B] mt-1.5 leading-relaxed">
                    Hãy thử xóa từ khóa tìm kiếm hoặc chọn danh mục "Tất Cả" để xem toàn bộ tác phẩm tại vườn ươm.
                  </p>
                  <button
                    onClick={() => {
                      setCurrentCategory('all');
                      setSearchQuery('');
                      setSelectedLight('all');
                      setSelectedFengShui('all');
                    }}
                    className="mt-5 px-5 py-2.5 bg-[#1C3220] text-white text-xs font-semibold rounded-xl hover:bg-[#28482E] transition-colors cursor-pointer"
                  >
                    Xem tất cả {products.length}+ cây cảnh
                  </button>
                </div>
              )}
            </FadeIn>
          </div>
        </main>
      )}

      {/* ========================================================
          PAGE 3: TRANG GIỚI THIỆU (ABOUT US)
          ======================================================== */}
      {currentPage === 'about' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Giới Thiệu 3L Garden' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <AboutSection />
          </FadeIn>

          {/* Quick CTA to explore catalog or visit showroom */}
          <section className="bg-[#F8F9F7] py-12 border-b border-[#2A3B2C]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl mx-auto">
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#152B19] mb-2">
                Bạn muốn ngắm nhìn các tác phẩm tại vườn?
              </h3>
              <p className="text-xs text-[#556D58] mb-6">
                Mời bạn ghé thăm khu thưởng trà bonsai tại Lưu Kiếm, Hải Phòng hoặc khám phá trực tuyến toàn bộ bộ sưu tập được dưỡng khỏe mạnh tại vườn.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => navigateTo('products')}
                  className="px-6 py-3 bg-[#1C3320] hover:bg-[#27482D] text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Xem Bộ Sưu Tập Cây
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3 bg-white hover:bg-[#EAEFE8] text-[#1B3220] text-xs font-semibold rounded-xl border border-[#2B402E]/20 transition-all cursor-pointer"
                >
                  Chỉ Đường Đến Showroom
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          PAGE 4: TRANG SỔ TAY CHĂM CÂY (CARE GUIDE)
          ======================================================== */}
      {currentPage === 'guide' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Sổ Tay Chăm Sóc Cây' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <HomeCareGuideSection />
          </FadeIn>

          {/* Quick Ask AI Bar */}
          <section className="bg-[#F3F6F2] py-10 border-b border-[#2A3B2C]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-semibold text-[#182C1C]">
                  Cây của bạn đang có biểu hiện vàng lá, rụng nụ hoặc héo mềm?
                </h4>
                <p className="text-xs text-[#546A57]">
                  Trò chuyện với Trợ lý AI 3L Garden để được chẩn đoán nguyên nhân và kê toa phục hồi cây trong 30 giây.
                </p>
              </div>
              <button
                onClick={() => openChat()}
                className="px-5 py-2.5 bg-[#265930] hover:bg-[#326F3E] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>Bắt Đầu Chẩn Đoán AI</span>
              </button>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          PAGE 5: TRANG THEO DÕI / TRA CỨU ĐƠN HÀNG (TRACKING)
          ======================================================== */}
      {currentPage === 'tracking' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: isAdmin ? 'Tra Cứu Đơn Hàng' : 'Theo Dõi Đơn Hàng' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <HomeOrderTracker onNavigate={navigateTo} />
          </FadeIn>
        </main>
      )}

      {/* ========================================================
          PAGE 6: TRANG KHO ƯU ĐÃI VOUCHER (VOUCHERS)
          ======================================================== */}
      {currentPage === 'vouchers' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Kho Mã Giảm Giá & Voucher' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <HomeVoucherSection />
          </FadeIn>
        </main>
      )}

      {/* ========================================================
          PAGE 7: TRANG LIÊN HỆ & SHOWROOM (CONTACT)
          ======================================================== */}
      {currentPage === 'contact' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Liên Hệ & Showroom' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <ContactSection />
          </FadeIn>
        </main>
      )}

      {/* ========================================================
          PAGE 8: BẢNG QUẢN LÝ QUẢN TRỊ VIÊN ADMIN (ADMIN DASHBOARD)
          ======================================================== */}
      {currentPage === 'admin' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Bảng Quản Lý Trang Web (Admin)' }]}
            onNavigate={navigateTo}
          />
          <AdminDashboard
            onNavigate={navigateTo}
            products={products}
            onUpdateProducts={handleUpdateProducts}
          />
        </main>
      )}

      {/* ========================================================
          PAGE 9: DANH SÁCH YÊU THÍCH (FAVORITES)
          ======================================================== */}
      {currentPage === 'favorites' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Cây Cảnh Yêu Thích' }]}
            onNavigate={navigateTo}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-6 border-b border-[#2A3B2C]/10">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#3D6944] uppercase mb-1">
                    Bộ Sưu Tập Của Bạn
                  </div>
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#142817]">
                    Danh Sách Cây Cảnh Yêu Thích ({favoriteProducts.length})
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-[#546A57] max-w-md">
                  Những tác phẩm bạn đã lưu lại để tham khảo, nhận tư vấn phong thủy hoặc đặt mua sau.
                </p>
              </div>

              {favoriteProducts.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {favoriteProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="my-16 p-12 bg-white rounded-2xl border border-[#2B402E]/10 text-center max-w-md mx-auto shadow-xs">
                  <Heart className="w-12 h-12 text-rose-400 mx-auto mb-3 opacity-60" />
                  <h3 className="text-base font-semibold text-[#182C1C]">Chưa có cây cảnh yêu thích</h3>
                  <p className="text-xs text-[#586D5B] mt-1.5 leading-relaxed">
                    Hãy bấm vào biểu tượng trái tim ở từng cây cảnh để lưu lại tác phẩm yêu thích của bạn.
                  </p>
                  <button
                    onClick={() => navigateTo('products')}
                    className="mt-5 px-5 py-2.5 bg-[#1C3220] text-white text-xs font-semibold rounded-xl hover:bg-[#28482E] transition-colors cursor-pointer"
                  >
                    Khám phá bộ sưu tập cây
                  </button>
                </div>
              )}
            </FadeIn>
          </div>
        </main>
      )}

      {/* ========================================================
          MODALS, DRAWERS & UTILITIES
          ======================================================== */}
      <MenuDrawer currentPage={currentPage} onNavigate={navigateTo} />

      <AuthModal />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer />

      {/* Added to Cart Toast Notification */}
      <CartToast />

      {/* Favorites Toast Notification */}
      <FavoritesToast onNavigate={navigateTo} />

      <CheckoutModal />

      <OrderSuccessModal onOpenTracking={() => navigateTo('tracking')} />

      <OrderLookupModal />

      <CareGuideDrawer />

      {/* AI Botanical Consultant Chat Widget */}
      <AiChatWidget />

      {/* Mobile Bottom Thumb Navigation */}
      <MobileBottomNav
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {/* Footer with multi-page navigation links */}
      <Footer
        onNavigate={navigateTo}
        onOpenCareGuide={() => navigateTo('guide')}
        onOpenOrderLookup={() => navigateTo('tracking')}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <AiChatProvider>
            <ShopContent />
          </AiChatProvider>
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
