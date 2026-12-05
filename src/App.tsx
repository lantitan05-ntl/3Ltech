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
import { Router, Sparkles, Quote, PhoneCall, ArrowRight, BookOpen, Heart } from 'lucide-react';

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
      const saved = localStorage.getItem('3l_tech_custom_products_v1');
      if (saved) {
        const parsed: PlantProduct[] = JSON.parse(saved);
        const defaultMap = new Map(PLANT_PRODUCTS.map((p) => [p.id, p]));
        let changed = false;

        const synced = parsed.map((p) => {
          const def = defaultMap.get(p.id);
          if (
            def &&
            (p.image.startsWith('/products/') || p.image.startsWith('/src/assets/images/')) &&
            p.image !== def.image
          ) {
            changed = true;
            return { ...p, image: def.image };
          }
          return p;
        });

        const existingIds = new Set(synced.map((p) => p.id));
        const missingDefaults = PLANT_PRODUCTS.filter((p) => !existingIds.has(p.id));
        if (missingDefaults.length > 0 || changed) {
          const merged = [...synced, ...missingDefaults];
          try {
            localStorage.setItem('3l_tech_custom_products_v1', JSON.stringify(merged));
          } catch {}
          return merged;
        }
        return synced;
      }
      return PLANT_PRODUCTS;
    } catch {
      return PLANT_PRODUCTS;
    }
  });

  const handleUpdateProducts = (updated: PlantProduct[]) => {
    setProducts(updated);
    try {
      localStorage.setItem('3l_tech_custom_products_v1', JSON.stringify(updated));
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

  // Filtered & Sorted Network & Telecom Hardware for Catalog
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (currentCategory !== 'all' && product.category !== currentCategory) {
          return false;
        }
        if (selectedLight !== 'all' && product.lightRequirement !== selectedLight) {
          return false;
        }
        if (selectedFengShui !== 'all' && product.fengShuiElement !== selectedFengShui) {
          return false;
        }
        if (searchQuery.trim() !== '') {
          const query = searchQuery.toLowerCase();
          const matchName = product.name.toLowerCase().includes(query);
          const matchSubName = product.vietnameseName.toLowerCase().includes(query);
          const matchSciName = product.scientificName.toLowerCase().includes(query);
          const matchDesc = product.shortDescription.toLowerCase().includes(query);
          const matchCategory = product.categoryLabel.toLowerCase().includes(query);
          const matchBrand = product.fengShuiElement.toLowerCase().includes(query);
          const matchBenefit = product.benefits.some((b: string) => b.toLowerCase().includes(query));
          if (!matchName && !matchSubName && !matchSciName && !matchDesc && !matchCategory && !matchBrand && !matchBenefit) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, currentCategory, selectedLight, selectedFengShui, searchQuery, sortBy]);

  // Featured 6 products displayed on Homepage
  const featuredHomepageGear = useMemo(() => {
    return products.slice(0, 6);
  }, [products]);

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      {/* Top Header Navigation */}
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
          <FadeIn direction="up">
            <Hero
              onExploreClick={() => navigateTo('products')}
              onOpenCareGuide={() => navigateTo('guide')}
            />
          </FadeIn>

          <FadeIn direction="up" delay={80}>
            <HomeFunctionHub onNavigate={navigateTo} />
          </FadeIn>

          {/* Featured Networking & Telecom Products Preview on Homepage */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase mb-1">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>Hạ Tầng Mạng, Camera & Truyền Thông Tiêu Biểu</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                    Thiết Bị Mạng, Camera & Điện Tử Bán Chạy
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo('products')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-blue-700 bg-white hover:bg-blue-50 px-5 py-3 rounded-xl transition-all cursor-pointer self-start sm:self-auto group border border-slate-200 hover:border-blue-300"
                >
                  <span>Xem tất cả {products.length}+ thiết bị</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* 6 Featured Hardware Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {featuredHomepageGear.map((product) => (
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
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm sm:text-base rounded-xl shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <Router className="w-5 h-5 text-sky-300" />
                  <span>Khám Phá Toàn Bộ Kho {products.length} Thiết Bị 3L Tech</span>
                  <ArrowRight className="w-5 h-5 text-sky-300" />
                </button>
              </div>
            </FadeIn>
          </section>

          {/* Quick Technical Guide Highlight */}
          <section className="bg-white border-y border-slate-200 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block">
                    Cẩm Nang Kỹ Thuật 3L Tech
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] leading-tight">
                    Vận hành hệ thống mạng, camera và viễn thông thông suốt 24/7
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Tại 3L Tech, chúng tôi đồng hành kỹ thuật trọn đời cùng doanh nghiệp và gia đình. Từ thiết kế sơ đồ Wi-Fi 7 Mesh, chia VLAN cho Switch PoE+, lắp đặt Camera an ninh đến cấu hình tổng đài VoIP và nguồn dự phòng UPS đều được hướng dẫn bài bản.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigateTo('guide')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-sky-300" />
                      <span>Xem Cẩm Nang Kỹ Thuật Chi Tiết</span>
                    </button>
                    <button
                      onClick={() => openChat()}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs sm:text-sm font-semibold border border-blue-200 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span>Hỏi Kỹ Sư Mạng AI</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F4F7FB] border border-blue-100">
                    <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] text-sky-300 flex items-center justify-center font-bold text-xs mb-3">
                      01
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A] mb-1">Chuẩn Tủ Rack & Nguồn UPS</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Duy trì nguồn điện sạch qua bộ lưu điện Sine chuẩn và tản nhiệt tủ mạng thông thoáng 20–28°C.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F4F7FB] border border-blue-100">
                    <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] text-sky-300 flex items-center justify-center font-bold text-xs mb-3">
                      02
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A] mb-1">Kiểm Định 25 Bước & ESD</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Mỗi camera, router, switch, NAS xuất kho đều được test tải cổng, kiểm Serial chính hãng và đóng gói chống tĩnh điện ESD.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F4F7FB] border border-blue-100">
                    <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] text-sky-300 flex items-center justify-center font-bold text-xs mb-3">
                      03
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A] mb-1">Hỗ Trợ VLAN · Camera · SIP</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Hỗ trợ nạp firmware, cấu hình VLAN/VPN từ xa và bảo hành trực tiếp tại Showroom Lô CN7, KCN An Dương.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Reviews & Standards */}
          <section className="py-16 bg-[#F4F7FB] border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
                  Đánh Giá Từ Khách Hàng
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                  Tin Dùng Bởi Kỹ Sư Mạng & Doanh Nghiệp
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-blue-600/35 mb-3" />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "Công ty mình ngay trong KCN An Dương ghé trực tiếp Showroom 3L Tech lấy lô Cisco Catalyst 1200-24P-4G và UniFi Pro Max 24 PoE. Hàng chính hãng đầy đủ CO/CQ, kỹ thuật hỗ trợ chia sẵn VLAN rất chuyên nghiệp."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs sm:text-sm">
                    <strong className="block text-[#0F172A]">Hoàng Minh Trí</strong>
                    <span className="text-xs text-slate-500">Trưởng phòng IT nhà máy tại KCN An Dương</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-blue-600/35 mb-3" />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "Đặt Router ASUS ROG Rapture GT-BE98 và hệ thống Camera LIANYUE (Việt Nam) giao hỏa tốc nội thành Hải Phòng nhận chỉ sau 2 giờ. Đóng gói chống tĩnh điện rất kỹ, tốc độ truyền nội bộ 10GbE cực kỳ ổn định."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs sm:text-sm">
                    <strong className="block text-[#0F172A]">Chị Lê Thu Trang</strong>
                    <span className="text-xs text-slate-500">Quản lý vận hành văn phòng tại Hải Phòng</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="w-6 h-6 text-blue-600/35 mb-3" />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "Triển khai Synology DS923+ kèm bộ lưu điện APC Smart-UPS 1500VA và bộ đàm Motorola R7 cho kho vận cảng Hải Phòng. Bảo hành 36 tháng chính hãng và xuất hóa đơn VAT nhanh gọn."
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs sm:text-sm">
                    <strong className="block text-[#0F172A]">Anh Đặng Quốc Cường</strong>
                    <span className="text-xs text-slate-500">Giám đốc hạ tầng Logistics, Hải Phòng</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Hotline & Consultation CTA Banner */}
          <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-[#07162E] via-[#0B234A] to-[#1E3A8A] text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
                <div className="space-y-2 text-center lg:text-left">
                  <h3 className="text-lg sm:text-xl font-serif font-bold">
                    Bạn cần tư vấn thiết kế hệ thống mạng, camera, truyền thông hay điện tử doanh nghiệp?
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100 max-w-xl">
                    Đội ngũ kỹ sư mạng 3L Tech tại Lô CN7, KCN An Dương, P. An Phong luôn sẵn sàng khảo sát mô hình và lên cấu hình tối ưu chi phí miễn phí.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <button
                    onClick={() => openChat()}
                    className="px-5 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 shadow-sm border border-sky-300/30"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Trò Chuyện Với AI 24/7</span>
                  </button>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="px-5 py-3.5 bg-white hover:bg-blue-50 text-[#0B1F3A] font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    Đến Showroom KCN An Dương
                  </button>
                  <a
                    href="tel:19008829"
                    className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm rounded-xl transition-all text-center cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4 text-sky-300" />
                    <span>Hotline: 1900 8829</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          PAGE 2: TRANG SẢN PHẨM (TECH HARDWARE CATALOG)
          ======================================================== */}
      {currentPage === 'products' && (
        <main className="flex-1">
          <Breadcrumb
            items={[
              { label: 'Thiết Bị Mạng, Camera & Điện Tử' },
              ...(currentCategory !== 'all'
                ? [{ label: products.find((p) => p.category === currentCategory)?.categoryLabel || currentCategory }]
                : [])
            ]}
            onNavigate={navigateTo}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-6 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-1">
                    Showroom 3L Tech · Chính Hãng Đầy Đủ CO/CQ
                  </div>
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                    Tất Cả Thiết Bị Mạng, Camera & Điện Tử ({products.length} mẫu)
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                  Mỗi thiết bị đều đi kèm tem bảo hành chính hãng 24–36 tháng, kiểm định tải cổng 25 bước và đóng gói chống tĩnh điện ESD an toàn tuyệt đối.
                </p>
              </div>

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
                <div className="my-16 p-12 bg-white rounded-2xl border border-slate-200 text-center max-w-md mx-auto shadow-xs">
                  <Router className="w-12 h-12 text-blue-600 mx-auto mb-3 opacity-60" />
                  <h3 className="text-base font-semibold text-[#0F172A]">Không tìm thấy thiết bị phù hợp</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Hãy thử xóa từ khóa tìm kiếm hoặc chọn danh mục "Tất Cả" để xem toàn bộ thiết bị mạng, camera, viễn thông và điện tử tại 3L Tech.
                  </p>
                  <button
                    onClick={() => {
                      setCurrentCategory('all');
                      setSearchQuery('');
                      setSelectedLight('all');
                      setSelectedFengShui('all');
                    }}
                    className="mt-5 px-5 py-2.5 bg-blue-700 text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Xem tất cả {products.length}+ thiết bị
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
            items={[{ label: 'Giới Thiệu 3L Tech' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <AboutSection />
          </FadeIn>

          <section className="bg-[#F4F7FB] py-12 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl mx-auto">
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#0F172A] mb-2">
                Bạn muốn trực tiếp trải nghiệm thiết bị mạng, camera, tổng đài VoIP & tủ NAS?
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Mời bạn ghé thăm Showroom trải nghiệm thực tế tại Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng để test tốc độ 10GbE và tư vấn giải pháp miễn phí cùng kỹ sư.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => navigateTo('products')}
                  className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Xem Danh Mục Thiết Bị
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3 bg-white hover:bg-blue-50 text-[#0F172A] text-xs font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
                >
                  Chỉ Đường Đến Showroom
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          PAGE 4: TRANG CẨM NANG KỸ THUẬT (TECH GUIDE)
          ======================================================== */}
      {currentPage === 'guide' && (
        <main className="flex-1">
          <Breadcrumb
            items={[{ label: 'Cẩm Nang Mạng & Thiết Bị Điện Tử' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <HomeCareGuideSection />
          </FadeIn>

          <section className="bg-[#F4F7FB] py-10 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Bạn phân vân giữa ASUS Wi-Fi 7 Mesh, Camera LIANYUE, Switch Cisco PoE+ hay NAS Synology cho doanh nghiệp?
                </h4>
                <p className="text-xs text-slate-600">
                  Trò chuyện với Trợ lý AI 3L Tech để được gợi ý cấu hình hạ tầng chuẩn ngân sách trong 30 giây.
                </p>
              </div>
              <button
                onClick={() => openChat()}
                className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                <span>Bắt Đầu Tư Vấn AI</span>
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
            items={[{ label: 'Thiết Bị Yêu Thích' }]}
            onNavigate={navigateTo}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-6 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-1">
                    Bộ Sưu Tập Của Bạn
                  </div>
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                    Danh Sách Thiết Bị Yêu Thích ({favoriteProducts.length})
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                  Những mẫu camera, router Wi-Fi 7, switch PoE+, tổng đài VoIP hay tủ lưu trữ NAS bạn đã lưu lại để so sánh thông số hoặc đặt mua sau.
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
                <div className="my-16 p-12 bg-white rounded-2xl border border-slate-200 text-center max-w-md mx-auto shadow-xs">
                  <Heart className="w-12 h-12 text-rose-400 mx-auto mb-3 opacity-60" />
                  <h3 className="text-base font-semibold text-[#0F172A]">Chưa có thiết bị yêu thích</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Hãy bấm vào biểu tượng trái tim ở từng camera, router, switch hoặc thiết bị điện tử để lưu lại danh sách yêu thích của bạn.
                  </p>
                  <button
                    onClick={() => navigateTo('products')}
                    className="mt-5 px-5 py-2.5 bg-blue-700 text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Khám phá kho thiết bị 3L Tech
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

      {/* AI Tech Consultant Chat Widget */}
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
