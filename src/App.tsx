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
import { CartPage } from './components/CartPage';
import { CartToast } from './components/CartToast';
import { AddressAlertToast } from './components/AddressAlertToast';
import { FavoritesToast } from './components/FavoritesToast';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderLookupModal } from './components/OrderLookupModal';
import { CareGuideDrawer } from './components/CareGuideDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { FadeIn } from './components/FadeIn';
import { PLANT_PRODUCTS } from './data/plants';
import { getStoredReviews, recalculateSingleProductRating, REVIEWS_STORAGE_KEY } from './data/reviews';
import { PlantCategory, PageId, PlantProduct } from './types';
import { Router, Sparkles, Quote, PhoneCall, ArrowRight, BookOpen, Heart, Wifi, Radio, Network, Video, Layers, KeyRound, Lightbulb, Cpu, Smartphone } from 'lucide-react';

const TPLINK_CATEGORY_SECTIONS: {
  id: Exclude<PlantCategory, 'all'>;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
}[] = [
  {
    id: 'router_wifi',
    number: '01',
    title: 'Router Wi-Fi (Dòng Archer)',
    shortTitle: 'Router Wi-Fi',
    subtitle: 'Wi-Fi 7 BE24000 / BE19000 · Wi-Fi 6E · Wi-Fi 6 AX',
    tagline: 'Bộ định tuyến băng tần kép, ba/bốn băng tần Archer BE & AX chuẩn tp-link.com/vn cho gia đình, gaming và doanh nghiệp.'
  },
  {
    id: 'wifi_mesh',
    number: '02',
    title: 'Hệ Thống Wi-Fi Mesh Deco',
    shortTitle: 'Wi-Fi Mesh Deco',
    subtitle: 'Deco BE95 / BE65 / BE25 · Deco X50 / X20 / M4 / Outdoor',
    tagline: 'Phủ sóng Wi-Fi liền mạch toàn bộ ngôi nhà, biệt thự và văn phòng nhiều tầng với một tên mạng duy nhất.'
  },
  {
    id: 'router_4g',
    number: '03',
    title: 'Thiết Bị Phát Wi-Fi 4G / 5G & MiFi',
    shortTitle: 'Phát Wi-Fi 4G / 5G',
    subtitle: 'Archer NX200 5G / MR600 / MR400 / TL-MR100 · MiFi M8550 / M7350',
    tagline: 'Router cắm SIM 5G / 4G+ Cat6 tốc độ cao và cục phát di động bỏ túi cho công trường, kho bãi, xe khách và du lịch.'
  },
  {
    id: 'range_extender',
    number: '04',
    title: 'Bộ Mở Rộng Sóng Wi-Fi (Range Extender)',
    shortTitle: 'Mở Rộng Sóng Wi-Fi',
    subtitle: 'RE655BE / RE705X / RE505X / RE315 / TL-WA850RE',
    tagline: 'Thiết bị cắm ổ điện khuếch đại sóng Wi-Fi chuẩn Wi-Fi 7 / EasyMesh loại bỏ điểm chết ở góc khuất.'
  },
  {
    id: 'switch_tplink',
    number: '05',
    title: 'Thiết Bị Chia Mạng Switch & Omada',
    shortTitle: 'Switch Mạng & PoE+',
    subtitle: 'Omada Managed L2+ PoE+ 10G SFP+ · Easy Smart · Gigabit Fanless',
    tagline: 'Switch để bàn vỏ thép 5/8/16 cổng và Switch tủ Rack 24/48 cổng PoE+ chuẩn tp-link.com/vn cho hạ tầng mạng & camera.'
  },
  {
    id: 'camera_tapo',
    number: '06',
    title: 'Camera An Ninh Thông Minh Tapo',
    shortTitle: 'Camera An Ninh Tapo',
    subtitle: 'Tapo C660 / C560WS 4K / C520WS / C425 Solar / C325WB / C225',
    tagline: 'Camera Wi-Fi trong nhà quay quét 360°, camera ngoài trời IP66 có màu ban đêm ColorPro và camera pin năng lượng mặt trời.'
  },
  {
    id: 'door_security',
    number: '07',
    title: 'An Ninh & Kiểm Soát Cửa',
    shortTitle: 'An Ninh & Kiểm Soát Cửa',
    subtitle: 'Khóa Thông Minh DL130/DL210 · Chuông Cửa D235 · Hub H500 · Cảm Biến Tapo T',
    tagline: 'Khóa cửa thông minh Matter/Wi-Fi, chuông cửa video 2K có AI, trung tâm điều khiển Hub & cảm biến an ninh cửa/nước/chuyển động.'
  },
  {
    id: 'smart_lighting',
    number: '08',
    title: 'Đèn Thông Minh',
    shortTitle: 'Đèn Thông Minh',
    subtitle: 'Đèn Gắn Trần L730 · Bóng LED Matter L535E / L530E · Dây LED RGBIC L930-5',
    tagline: 'Hệ thống chiếu sáng thông minh 16 triệu màu tương thích Matter, Apple HomeKit, Alexa & Google Home từ tp-link.com/vn.'
  },
  {
    id: 'smart_devices',
    number: '09',
    title: 'Thiết Bị Thông Minh Khác',
    shortTitle: 'Thiết Bị Thông Minh Khác',
    subtitle: 'Ổ Cắm Matter P110M / P400M · Công Tắc S112/S340 · Robot Hút Bụi RV70/RV50',
    tagline: 'Ổ cắm đo điện năng Matter, ổ cắm kéo dài chống sét ngoài trời, công tắc cảm ứng & robot hút bụi lau nhà tự giặt giẻ AI.'
  },
  {
    id: 'smartphone',
    number: '10',
    title: 'SmartPhone Chính Hãng',
    shortTitle: 'SmartPhone',
    subtitle: 'iPhone 16 Series · Samsung Galaxy S25 / Z Flip6 / A56 · Xiaomi 15 · OPPO · Pixel 9 Pro',
    tagline: 'Điện thoại thông minh 5G & AI chính hãng nguyên seal VN/A (Apple, Samsung, Xiaomi, OPPO, Google Pixel) đầy đủ VAT và bảo hành 12–24 tháng.'
  }
];

const VALID_PRODUCT_CATEGORIES: Exclude<PlantCategory, 'all'>[] = [
  'router_wifi',
  'wifi_mesh',
  'router_4g',
  'range_extender',
  'switch_tplink',
  'camera_tapo',
  'door_security',
  'smart_lighting',
  'smart_devices',
  'smartphone'
];

function parseHashRoute(): { page: PageId; category: PlantCategory } {
  const rawHash = window.location.hash.replace('#', '');
  if (rawHash.startsWith('products/')) {
    const subCat = rawHash.slice('products/'.length) as Exclude<PlantCategory, 'all'>;
    if (VALID_PRODUCT_CATEGORIES.includes(subCat)) {
      return { page: 'products', category: subCat };
    }
    return { page: 'products', category: 'all' };
  }
  const validPages: PageId[] = ['home', 'products', 'about', 'guide', 'tracking', 'vouchers', 'contact', 'admin', 'favorites', 'cart'];
  if (validPages.includes(rawHash as PageId)) {
    return { page: rawHash as PageId, category: 'all' };
  }
  if (rawHash === 'san-pham') return { page: 'products', category: 'all' };
  if (rawHash === 'gioi-thieu') return { page: 'about', category: 'all' };
  if (rawHash === 'cam-nang') return { page: 'guide', category: 'all' };
  if (rawHash === 'tra-cuu' || rawHash === 'theo-doi') return { page: 'tracking', category: 'all' };
  if (rawHash === 'uu-dai') return { page: 'vouchers', category: 'all' };
  if (rawHash === 'lien-he') return { page: 'contact', category: 'all' };
  if (rawHash === 'quan-tri' || rawHash === 'admin') return { page: 'admin', category: 'all' };
  if (rawHash === 'yeu-thich' || rawHash === 'favorites') return { page: 'favorites', category: 'all' };
  if (rawHash === 'gio-hang' || rawHash === 'cart') return { page: 'cart', category: 'all' };
  return { page: 'home', category: 'all' };
}

function ShopContent() {
  const { selectedProduct, setSelectedProduct } = useCart();
  const { isAdmin } = useAuth();
  const { openChat } = useAiChat();
  const { favoriteProducts } = useFavorites();

  // Active page & category state with URL hash synchronization
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [currentCategory, setCurrentCategory] = useState<PlantCategory>(initialRoute.category);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLight, setSelectedLight] = useState('all');
  const [selectedFengShui, setSelectedFengShui] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Persistent Custom Products state managed by Admin (CRUD)
  const [products, setProducts] = useState<PlantProduct[]>(() => {
    try {
      const savedV4 = localStorage.getItem('3l_tech_tplink_products_v4');
      if (savedV4) {
        const parsed: PlantProduct[] = JSON.parse(savedV4);
        const defaultMap = new Map(PLANT_PRODUCTS.map((p) => [p.id, p]));
        let changed = false;

        const synced = parsed.map((p) => {
          const def = defaultMap.get(p.id);
          if (def && !p.image.startsWith('/products/official/')) {
            changed = true;
            return def;
          }
          return p;
        });

        const existingIds = new Set(synced.map((p) => p.id));
        const missingDefaults = PLANT_PRODUCTS.filter((p) => !existingIds.has(p.id));
        if (missingDefaults.length > 0 || changed) {
          const merged = [...synced, ...missingDefaults];
          try {
            localStorage.setItem('3l_tech_tplink_products_v4', JSON.stringify(merged));
          } catch {}
          return merged;
        }
        return synced;
      }

      // Upgrade from v3/v2: preserve custom Admin-added items while refreshing all official catalog entries
      const oldSaved =
        localStorage.getItem('3l_tech_tplink_products_v3') ||
        localStorage.getItem('3l_tech_tplink_products_v2');
      let customAdminItems: PlantProduct[] = [];
      if (oldSaved) {
        const parsedOld: PlantProduct[] = JSON.parse(oldSaved);
        const defaultIds = new Set(PLANT_PRODUCTS.map((p) => p.id));
        customAdminItems = parsedOld.filter((p) => !defaultIds.has(p.id) && p.id.startsWith('net-'));
      }
      const initialCatalog = [...customAdminItems, ...PLANT_PRODUCTS];
      try {
        localStorage.setItem('3l_tech_tplink_products_v4', JSON.stringify(initialCatalog));
      } catch {}
      return initialCatalog;
    } catch {
      return PLANT_PRODUCTS;
    }
  });

  const handleUpdateProducts = (updated: PlantProduct[]) => {
    setProducts(updated);
    try {
      localStorage.setItem('3l_tech_tplink_products_v4', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  };

  // Sync product ratings & review counts live whenever reviews change
  const selectedProductRef = React.useRef(selectedProduct);
  useEffect(() => {
    selectedProductRef.current = selectedProduct;
  }, [selectedProduct]);

  useEffect(() => {
    const baselineMap = new Map(PLANT_PRODUCTS.map((p) => [p.id, p]));
    const syncProductRatingsFromReviews = () => {
      const latestReviews = getStoredReviews();
      setProducts((prev) => {
        const next = prev.map((p) =>
          recalculateSingleProductRating(p, latestReviews, baselineMap.get(p.id))
        );
        try {
          localStorage.setItem('3l_tech_tplink_products_v4', JSON.stringify(next));
        } catch {}
        return next;
      });
      const currentSelected = selectedProductRef.current;
      if (currentSelected) {
        setSelectedProduct(
          recalculateSingleProductRating(
            currentSelected,
            latestReviews,
            baselineMap.get(currentSelected.id)
          )
        );
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === REVIEWS_STORAGE_KEY) {
        syncProductRatingsFromReviews();
      }
    };

    window.addEventListener('3l-tech-reviews-updated', syncProductRatingsFromReviews);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('3l-tech-reviews-updated', syncProductRatingsFromReviews);
      window.removeEventListener('storage', handleStorage);
    };
  }, [setSelectedProduct]);

  // Handle browser Back / Forward buttons & URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setCurrentCategory(next.category);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, catId?: string) => {
    if (page === 'products') {
      const nextCat = (catId as PlantCategory) || 'all';
      setCurrentCategory(nextCat);
      setCurrentPage('products');
      window.location.hash = nextCat !== 'all' ? `products/${nextCat}` : 'products';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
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

          {/* Featured Products */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-blue-700 uppercase mb-1">
                    Sản phẩm nổi bật
                  </p>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                    Thiết bị bán chạy tại 3L Tech
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo('products')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors cursor-pointer self-start sm:self-auto group"
                >
                  <span>Xem tất cả ({products.length})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* 6 Featured Hardware Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredHomepageGear.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </FadeIn>
          </section>

          {/* Service Commitments */}
          <section className="bg-white border-y border-slate-200/80 py-14 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-blue-700 uppercase">
                    Cam kết dịch vụ
                  </p>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] leading-snug text-balance">
                    Giải pháp mạng &amp; nhà thông minh vận hành ổn định
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Phân phối trực tiếp thiết bị chính hãng tại Showroom Lô CN7, KCN An Dương, TP Hải Phòng. Tư vấn sơ đồ lắp đặt, cấu hình sẵn từ xa và xuất hóa đơn VAT đầy đủ.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigateTo('guide')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-sky-200" />
                      <span>Cẩm nang kỹ thuật</span>
                    </button>
                    <button
                      onClick={() => openChat()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-blue-50 text-[#0B1F3A] text-sm font-semibold border border-slate-200 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-blue-700" />
                      <span>Tư vấn nhanh</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-slate-200/80 pt-8 lg:pt-0 lg:pl-10">
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-blue-700">01</span>
                    <h3 className="text-sm font-semibold text-[#0F172A]">Hàng chính hãng 100%</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Nguyên seal, đầy đủ CO/CQ, bảo hành chính hãng 24–36 tháng và 1 đổi 1 trong 15 ngày.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-blue-700">02</span>
                    <h3 className="text-sm font-semibold text-[#0F172A]">Kiểm định ESD kỹ lưỡng</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Mỗi thiết bị đều được kiểm tra trước khi xuất kho, đóng gói túi chống tĩnh điện và xốp EPE.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-blue-700">03</span>
                    <h3 className="text-sm font-semibold text-[#0F172A]">Hỗ trợ cấu hình 24/7</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Cài đặt sẵn EasyMesh, Deco, VLAN Switch và hướng dẫn kết nối Camera Tapo tận nơi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Reviews & Compact CTA */}
          <section className="py-14 sm:py-16 bg-[#F4F7FB]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div>
                <div className="text-center max-w-xl mx-auto mb-8">
                  <p className="text-xs font-semibold tracking-[0.12em] text-blue-700 uppercase mb-1">
                    Đánh giá khách hàng
                  </p>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                    Được tin dùng tại Hải Phòng &amp; toàn quốc
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <Quote className="w-5 h-5 text-blue-600/30 mb-3" />
                      <p className="text-sm text-slate-600 leading-relaxed">
                        &ldquo;Showroom ngay KCN An Dương, lấy lô Switch TL-SG3428XMP và Archer BE900 đầy đủ CO/CQ, kỹ thuật chia sẵn VLAN rất gọn gàng.&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 text-xs">
                      <strong className="block text-[#0F172A] font-semibold">Hoàng Minh Trí</strong>
                      <span className="text-slate-500">Trưởng phòng IT · KCN An Dương</span>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <Quote className="w-5 h-5 text-blue-600/30 mb-3" />
                      <p className="text-sm text-slate-600 leading-relaxed">
                        &ldquo;Đặt bộ Wi-Fi Mesh Deco X50 kèm Camera Tapo C520WS giao nội thành Hải Phòng sau 2 giờ. Hàng nguyên seal, sóng xuyên 4 tầng ổn định.&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 text-xs">
                      <strong className="block text-[#0F172A] font-semibold">Chị Lê Thu Trang</strong>
                      <span className="text-slate-500">Quản lý vận hành · Hải Phòng</span>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <Quote className="w-5 h-5 text-blue-600/30 mb-3" />
                      <p className="text-sm text-slate-600 leading-relaxed">
                        &ldquo;Triển khai Router 4G Archer MR600 và kích sóng RE705X cho kho bãi cảng. Bảo hành chính hãng rõ ràng, xuất hóa đơn VAT nhanh gọn.&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 text-xs">
                      <strong className="block text-[#0F172A] font-semibold">Anh Đặng Quốc Cường</strong>
                      <span className="text-slate-500">Hạ tầng Logistics · Hải Phòng</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Consultation Banner */}
              <div className="bg-[#0B1F3A] text-white rounded-2xl px-6 py-8 sm:px-10 sm:py-9 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="space-y-1.5 text-center lg:text-left">
                  <h3 className="text-lg sm:text-xl font-serif font-bold">
                    Cần tư vấn thiết bị phù hợp không gian của bạn?
                  </h3>
                  <p className="text-sm text-blue-100/80 max-w-xl">
                    Đội ngũ kỹ sư 3L Tech sẵn sàng hỗ trợ chọn Router, Mesh, Camera Tapo và báo giá dự án miễn phí.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 shrink-0">
                  <button
                    onClick={() => openChat()}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Chat tư vấn</span>
                  </button>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="px-5 py-2.5 bg-white hover:bg-blue-50 text-[#0B1F3A] font-semibold text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Showroom KCN An Dương
                  </button>
                  <a
                    href="tel:19008829"
                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4 text-sky-300" />
                    <span>1900 8829</span>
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
              {
                label: 'Sản Phẩm',
                page: currentCategory !== 'all' ? 'products' : undefined
              },
              ...(currentCategory !== 'all'
                ? [{ label: products.find((p) => p.category === currentCategory)?.categoryLabel || currentCategory }]
                : [])
            ]}
            onNavigate={navigateTo}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div>
              {currentCategory === 'all' && (
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-6 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-1">
                      Hệ Sinh Thái Thiết Bị Chính Hãng (tp-link.com/vn) · Đủ CO/CQ
                    </div>
                    <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                      Tất Cả Sản Phẩm Mạng, Smart Home & SmartPhone ({products.length} mẫu)
                    </h1>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                    Đầy đủ 10 nhóm thiết bị: Router Wi-Fi, Mesh Deco, 4G/5G, Kích sóng RE, Switch PoE+, Camera Tapo, An ninh cửa, Đèn, Smart Home & SmartPhone chính hãng.
                  </p>
                </div>
              )}

              {/* Danh mục 10 nhóm sản phẩm — bấm để chuyển trang riêng */}
              {currentCategory === 'all' && (
                <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TPLINK_CATEGORY_SECTIONS.map((sec) => {
                    const catCount = products.filter((p) => p.category === sec.id).length;
                    const IconComp =
                      sec.id === 'router_wifi'
                        ? Router
                        : sec.id === 'wifi_mesh'
                          ? Wifi
                          : sec.id === 'router_4g'
                            ? Radio
                            : sec.id === 'range_extender'
                              ? Layers
                              : sec.id === 'switch_tplink'
                                ? Network
                                : sec.id === 'camera_tapo'
                                  ? Video
                                  : sec.id === 'door_security'
                                    ? KeyRound
                                    : sec.id === 'smart_lighting'
                                      ? Lightbulb
                                      : sec.id === 'smartphone'
                                        ? Smartphone
                                        : Cpu;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => navigateTo('products', sec.id)}
                        className="group p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 bg-white hover:bg-blue-50/70 text-[#0F172A] border-slate-200 hover:border-blue-400 hover:shadow-sm"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <IconComp className="w-4 h-4 shrink-0 text-blue-700 group-hover:scale-110 transition-transform" />
                          <span className="text-xs font-semibold tabular-nums text-slate-500">
                            {catCount} mẫu
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold leading-snug line-clamp-1 group-hover:text-blue-800 transition-colors">
                            {sec.shortTitle}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Trang riêng của từng mục khi đã chọn từ bố cục 3x3 */}
              {currentCategory !== 'all' && (() => {
                const activeSec = TPLINK_CATEGORY_SECTIONS.find((s) => s.id === currentCategory);
                if (!activeSec) return null;
                return (
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-4 border-b border-slate-200">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                        <span>Mục {activeSec.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeSec.subtitle}</span>
                      </div>
                      <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                        {activeSec.title} ({filteredProducts.length})
                      </h1>
                      <p className="text-sm text-slate-600 mt-1 max-w-3xl">
                        {activeSec.tagline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-blue-50 text-[#0F172A] text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto shadow-2xs"
                    >
                      <span>← Quay lại 10 mục sản phẩm</span>
                    </button>
                  </div>
                );
              })()}

              <ProductFilter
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
                currentCategory === 'all' ? (
                  <div className="space-y-12 mt-4">
                    {TPLINK_CATEGORY_SECTIONS.map((sec) => {
                      const sectionItems = filteredProducts.filter((p) => p.category === sec.id);
                      if (sectionItems.length === 0) return null;
                      return (
                        <section
                          key={sec.id}
                          id={`tplink-section-${sec.id}`}
                          className="scroll-mt-24 pt-2"
                        >
                          <div className="pb-4 mb-6 border-b border-slate-200">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                              <span>Mục {sec.number}</span>
                              <span aria-hidden="true">·</span>
                              <span>{sec.subtitle}</span>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                              {sec.title} ({sectionItems.length})
                            </h2>
                            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
                              {sec.tagline}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                            {sectionItems.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                onOpenDetails={(p) => setSelectedProduct(p)}
                              />
                            ))}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onOpenDetails={(p) => setSelectedProduct(p)}
                        />
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <div className="my-16 p-12 bg-white rounded-2xl border border-slate-200 text-center max-w-md mx-auto shadow-xs">
                  <Router className="w-12 h-12 text-blue-600 mx-auto mb-3 opacity-60" />
                  <h3 className="text-base font-semibold text-[#0F172A]">Không tìm thấy thiết bị phù hợp</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Hãy thử xóa từ khóa tìm kiếm hoặc quay lại xem toàn bộ Router, Mesh, 4G/5G, Kích sóng, Switch, Camera, Khóa cửa, Đèn & Smart Home tại 3L Tech.
                  </p>
                  <button
                    onClick={() => {
                      navigateTo('products');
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
            </div>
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
                Bạn muốn trực tiếp trải nghiệm Router Wi-Fi 7, Deco Mesh, Thiết bị 4G, Switch & Camera Tapo?
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Mời bạn ghé thăm Showroom trải nghiệm thực tế tại Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng để test tốc độ mạng TP-Link và tư vấn giải pháp miễn phí cùng kỹ sư.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => navigateTo('products')}
                  className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Xem Danh Mục Sản Phẩm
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
            items={[{ label: 'Cẩm Nang Mạng TP-Link & Camera Tapo' }]}
            onNavigate={navigateTo}
          />
          <FadeIn direction="up">
            <HomeCareGuideSection />
          </FadeIn>

          <section className="bg-[#F4F7FB] py-10 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Bạn phân vân giữa Router Archer Wi-Fi 7, Deco Mesh, Bộ phát 4G, Kích sóng RE, Switch PoE+ hay Camera Tapo?
                </h4>
                <p className="text-xs text-slate-600">
                  Trò chuyện với Trợ lý AI 3L Tech để được gợi ý cấu hình TP-Link chuẩn ngân sách trong 30 giây.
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
            <div>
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
                  Những mẫu Router Wi-Fi, Deco Mesh, Thiết bị 4G/5G, Mở rộng sóng, Switch, Camera, Khóa cửa, Đèn và Smart Home bạn đã lưu lại để so sánh thông số hoặc đặt mua sau.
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
                    Hãy bấm vào biểu tượng trái tim ở từng sản phẩm để lưu lại danh sách yêu thích của bạn.
                  </p>
                  <button
                    onClick={() => navigateTo('products')}
                    className="mt-5 px-5 py-2.5 bg-blue-700 text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Khám phá kho thiết bị 3L Tech
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ========================================================
          PAGE 10: TRANG GIỎ HÀNG (DEDICATED CART PAGE)
          ======================================================== */}
      {currentPage === 'cart' && <CartPage onNavigate={navigateTo} />}

      {/* ========================================================
          MODALS, DRAWERS & UTILITIES
          ======================================================== */}
      <MenuDrawer currentPage={currentPage} onNavigate={navigateTo} />

      <AuthModal />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Added to Cart Toast Notification */}
      <CartToast />

      {/* Floating Missing Detailed Address Alert Toast */}
      <AddressAlertToast />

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
