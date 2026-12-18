import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedLight: string;
  onSelectLight: (light: string) => void;
  selectedFengShui: string;
  onSelectFengShui: (fs: string) => void;
  sortBy: string;
  onSelectSort: (sort: string) => void;
  totalFilteredCount: number;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedLight,
  onSelectLight,
  selectedFengShui,
  onSelectFengShui,
  sortBy,
  onSelectSort,
  totalFilteredCount
}) => {
  const [showAdvanced, setShowAdvanced] = React.useState(false);

  const sensorOptions = [
    { value: 'all', label: 'Mọi chuẩn kết nối' },
    { value: 'Wi-Fi 7 / Wi-Fi 6', label: 'Wi-Fi 7 / Wi-Fi 6' },
    { value: 'Wi-Fi Mesh / EasyMesh', label: 'Wi-Fi Mesh / EasyMesh' },
    { value: '4G+ LTE / 5G Di Động', label: '4G+ LTE / 5G Di Động' },
    { value: 'Gigabit PoE+ / Omada', label: 'Gigabit PoE+ / Omada' },
    { value: 'Camera AI / Starlight', label: 'Camera AI / Starlight' },
    { value: 'An Ninh & Smart Home', label: 'An Ninh & Smart Home' },
    { value: 'SmartPhone 5G / AI', label: 'SmartPhone 5G / AI' }
  ];

  const brandOptions = [
    { value: 'all', label: 'Tất cả dòng sản phẩm' },
    { value: 'Dòng Archer Wi-Fi', label: 'Dòng Archer Wi-Fi' },
    { value: 'Dòng Deco Mesh', label: 'Dòng Deco Mesh' },
    { value: 'Dòng 4G / 5G LTE & MiFi', label: 'Dòng 4G / 5G LTE & MiFi' },
    { value: 'Dòng Mở Rộng Sóng RE', label: 'Dòng Mở Rộng Sóng RE' },
    { value: 'Dòng Switch & Omada', label: 'Dòng Switch & Omada' },
    { value: 'Dòng Camera Tapo', label: 'Dòng Camera Tapo' },
    { value: 'Khóa Cửa, Chuông & Cảm Biến', label: 'Khóa Cửa, Chuông & Cảm Biến' },
    { value: 'Chiếu Sáng Thông Minh', label: 'Chiếu Sáng Thông Minh' },
    { value: 'Ổ Cắm, Công Tắc & Robot', label: 'Ổ Cắm, Công Tắc & Robot' },
    { value: 'SmartPhone Chính Hãng', label: 'SmartPhone Chính Hãng' }
  ];

  const sortOptions = [
    { value: 'featured', label: 'Nổi bật nhất' },
    { value: 'price-asc', label: 'Giá: Thấp đến cao' },
    { value: 'price-desc', label: 'Giá: Cao đến thấp' },
    { value: 'rating', label: 'Đánh giá cao nhất' }
  ];

  const hasActiveFilters = selectedLight !== 'all' || selectedFengShui !== 'all' || searchQuery !== '';

  const handleResetFilters = () => {
    onSearchChange('');
    onSelectLight('all');
    onSelectFengShui('all');
  };

  return (
    <div id="san-pham" className="pt-8 pb-4">
      {/* Top Filter Bar: Search + Category Buttons */}
      <div className="flex flex-col gap-4">
        {/* Search bar & Sort dropdown */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm thiết bị (Archer Wi-Fi 7, Deco Mesh, SmartPhone iPhone/Samsung, Camera, Robot...)"
              className="w-full pl-10 pr-9 py-3 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 justify-end">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showAdvanced || hasActiveFilters
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Bộ Lọc</span>
              {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-sky-300 ml-0.5" />}
            </button>

            <select
              value={sortBy}
              onChange={(e) => onSelectSort(e.target.value)}
              className="px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Collapsible Advanced Filters (Connection Standard & Brand) */}
        {showAdvanced && (
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-blue-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs sm:text-sm animate-in fade-in duration-200">
            <div>
              <label className="block font-semibold text-[#0F172A] mb-2">Chuẩn Kết Nối / Công Nghệ</label>
              <div className="flex flex-wrap gap-2">
                {sensorOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onSelectLight(opt.value)}
                    className={`px-3 py-2 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      selectedLight === opt.value
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-[#F4F7FB] text-slate-700 border-slate-200 hover:bg-blue-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#0F172A] mb-2">Dòng Sản Phẩm Chính Hãng</label>
              <div className="flex flex-wrap gap-2">
                {brandOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onSelectFengShui(opt.value)}
                    className={`px-3 py-2 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      selectedFengShui === opt.value
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-[#F4F7FB] text-slate-700 border-slate-200 hover:bg-blue-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between sm:col-span-2 md:col-span-1 pt-2 sm:pt-0">
              <span className="text-slate-600">
                Tìm thấy <strong className="text-blue-700 font-mono">{totalFilteredCount}</strong> sản phẩm
              </span>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs sm:text-sm text-rose-600 hover:underline font-medium cursor-pointer"
                >
                  Xóa lọc
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
