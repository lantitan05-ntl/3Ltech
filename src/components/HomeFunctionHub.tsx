import React from 'react';
import {
  Router,
  Wifi,
  Signal,
  Radio,
  Network,
  Camera,
  Lock,
  Lightbulb,
  Home,
  Smartphone,
  ArrowRight
} from 'lucide-react';
import { PageId, PlantCategory } from '../types';

interface HomeFunctionHubProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const HomeFunctionHub: React.FC<HomeFunctionHubProps> = ({ onNavigate }) => {
  const categories: {
    id: PlantCategory;
    label: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'router_wifi',
      label: 'Router Wi-Fi',
      desc: 'Wi-Fi 6 / Wi-Fi 7',
      icon: <Router className="w-5 h-5" />
    },
    {
      id: 'wifi_mesh',
      label: 'Wi-Fi Mesh Deco',
      desc: 'Phủ sóng toàn nhà',
      icon: <Wifi className="w-5 h-5" />
    },
    {
      id: 'router_4g',
      label: 'Phát 4G / 5G',
      desc: 'Router SIM & MiFi',
      icon: <Signal className="w-5 h-5" />
    },
    {
      id: 'range_extender',
      label: 'Kích Sóng Wi-Fi',
      desc: 'EasyMesh RE',
      icon: <Radio className="w-5 h-5" />
    },
    {
      id: 'switch_tplink',
      label: 'Switch & PoE+',
      desc: 'Gigabit quản lý',
      icon: <Network className="w-5 h-5" />
    },
    {
      id: 'camera_tapo',
      label: 'Camera An Ninh',
      desc: 'AI 2K / 4K Solar',
      icon: <Camera className="w-5 h-5" />
    },
    {
      id: 'door_security',
      label: 'An Ninh & Cửa',
      desc: 'Khóa, chuông cửa',
      icon: <Lock className="w-5 h-5" />
    },
    {
      id: 'smart_lighting',
      label: 'Đèn Thông Minh',
      desc: 'LED đổi màu',
      icon: <Lightbulb className="w-5 h-5" />
    },
    {
      id: 'smart_devices',
      label: 'Smart Home',
      desc: 'Ổ cắm, robot hút bụi',
      icon: <Home className="w-5 h-5" />
    },
    {
      id: 'smartphone',
      label: 'SmartPhone',
      desc: 'iPhone, Samsung, Xiaomi',
      icon: <Smartphone className="w-5 h-5" />
    }
  ];

  return (
    <section className="bg-white border-b border-slate-200/80 py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-blue-700 uppercase mb-1">
              Danh mục sản phẩm
            </p>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
              Hệ sinh thái thiết bị 3L Tech
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors cursor-pointer self-start sm:self-auto group"
          >
            <span>Tất cả sản phẩm</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate('products', cat.id)}
              className="group flex flex-col items-start p-4 rounded-xl bg-[#F8FAFC] hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-300 transition-all text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200/80 text-blue-700 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700 flex items-center justify-center mb-3 transition-colors">
                {cat.icon}
              </div>
              <span className="text-sm font-semibold text-[#0F172A] group-hover:text-blue-800 transition-colors leading-snug">
                {cat.label}
              </span>
              <span className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {cat.desc}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
