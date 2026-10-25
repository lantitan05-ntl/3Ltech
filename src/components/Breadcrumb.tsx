import React from 'react';
import { Home, ChevronRight, ArrowLeft } from 'lucide-react';
import { PageId } from '../types';

interface BreadcrumbProps {
  items: { label: string; page?: PageId }[];
  onNavigate: (page: PageId) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  return (
    <div className="bg-[#F4F6F2] border-b border-[#2B402E]/10 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <nav className="flex items-center gap-1.5 text-xs text-[#556E58] overflow-x-auto scrollbar-none py-0.5">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1 hover:text-[#18311C] font-medium transition-colors cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5 text-[#35633C]" />
            <span>Trang chủ</span>
          </button>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <React.Fragment key={index}>
                <ChevronRight className="w-3 h-3 text-[#94A897] shrink-0" />
                {isLast || !item.page ? (
                  <span className="font-semibold text-[#18311C] truncate max-w-[200px] sm:max-w-none">
                    {item.label}
                  </span>
                ) : (
                  <button
                    onClick={() => item.page && onNavigate(item.page)}
                    className="hover:text-[#18311C] transition-colors cursor-pointer truncate max-w-[150px] sm:max-w-none"
                  >
                    {item.label}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <button
          onClick={() => onNavigate('home')}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#2F6139] hover:text-[#193F20] font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Về trang chủ</span>
        </button>
      </div>
    </div>
  );
};
