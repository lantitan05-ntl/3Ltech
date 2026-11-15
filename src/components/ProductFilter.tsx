import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { PlantCategory } from '../types';

interface ProductFilterProps {
  currentCategory: PlantCategory;
  onSelectCategory: (cat: PlantCategory) => void;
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
  currentCategory,
  onSelectCategory,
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

  const categories: { id: PlantCategory; label: string }[] = [
    { id: 'all', label: 'Tất Cả' },
    { id: 'indoor', label: 'Cây Trong Nhà' },
    { id: 'bonsai', label: 'Bonsai Nghệ Thuật' },
    { id: 'fengshui', label: 'Cây Phong Thủy' },
    { id: 'desktop', label: 'Cây Để Bàn & Văn Phòng' },
    { id: 'planters', label: 'Chậu & Phụ Kiện' }
  ];

  const lightOptions = [
    { value: 'all', label: 'Mọi ánh sáng' },
    { value: 'Ưa bóng râm', label: 'Ưa bóng râm' },
    { value: 'Ánh sáng khuếch tán', label: 'Ánh sáng khuếch tán' }
  ];

  const fengShuiOptions = [
    { value: 'all', label: 'Mọi bản mệnh' },
    { value: 'Kim', label: 'Mệnh Kim' },
    { value: 'Mộc', label: 'Mệnh Mộc' },
    { value: 'Thủy', label: 'Mệnh Thủy' },
    { value: 'Thổ', label: 'Mệnh Thổ' }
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
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D7361]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm theo tên cây (Kim Tiền, Lan Ý, Thạch Bích, Lưỡi Hổ...)"
              className="w-full pl-10 pr-9 py-3 bg-white border border-[#2B402E]/15 rounded-xl text-sm sm:text-base text-[#182C1C] placeholder-[#758B79] focus:outline-none focus:ring-1 focus:ring-[#2C5A34] focus:border-[#2C5A34] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#758B79] hover:text-[#182C1C]"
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
                  ? 'bg-[#1D3521] text-white border-[#1D3521]'
                  : 'bg-white text-[#3C5140] border-[#2B402E]/15 hover:bg-[#F2F4F0]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Bộ Lọc</span>
              {hasActiveFilters && (
                <span className="w-1.5 h-1.5 rounded-full bg-white ml-0.5" />
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => onSelectSort(e.target.value)}
              className="px-3.5 py-2.5 bg-white border border-[#2B402E]/15 rounded-xl text-xs sm:text-sm font-medium text-[#293E2D] focus:outline-none focus:ring-1 focus:ring-[#2C5A34] cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Segmented Controls (Section 1.A: Functional buttons with click handlers) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full max-w-full min-w-0">
          {categories.map((cat) => {
            const isActive = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#1C3220] text-white shadow-sm'
                    : 'bg-white hover:bg-[#EEF1EB] text-[#425745] border border-[#2B402E]/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Collapsible Advanced Filters (Light, Feng Shui) */}
        {showAdvanced && (
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-[#2B402E]/15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs sm:text-sm animate-in fade-in duration-200">
            <div>
              <label className="block font-semibold text-[#182C1C] mb-2">Ánh Sáng Yêu Cầu</label>
              <div className="flex flex-wrap gap-2">
                {lightOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onSelectLight(opt.value)}
                    className={`px-3 py-2 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      selectedLight === opt.value
                        ? 'bg-[#295631] text-white border-[#295631]'
                        : 'bg-[#F9F9F7] text-[#425745] border-[#E1E4DF] hover:bg-[#EFEFEA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#182C1C] mb-2">Phong Thủy Ngũ Hành</label>
              <div className="flex flex-wrap gap-2">
                {fengShuiOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onSelectFengShui(opt.value)}
                    className={`px-3 py-2 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      selectedFengShui === opt.value
                        ? 'bg-[#295631] text-white border-[#295631]'
                        : 'bg-[#F9F9F7] text-[#425745] border-[#E1E4DF] hover:bg-[#EFEFEA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between sm:col-span-2 md:col-span-1 pt-2 sm:pt-0">
              <span className="text-[#647C68]">
                Tìm thấy <strong className="text-[#182C1C] font-mono">{totalFilteredCount}</strong> tác phẩm
              </span>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs sm:text-sm text-[#9B3728] hover:underline font-medium cursor-pointer"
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
