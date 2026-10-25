import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PlantProduct } from '../types';
import { PLANT_PRODUCTS } from '../data/plants';

interface FavoritesContextType {
  favorites: string[];
  favoriteProducts: PlantProduct[];
  favoriteCount: number;
  toggleFavorite: (productOrId: PlantProduct | string) => void;
  isFavorite: (productId: string) => boolean;
  clearFavorites: () => void;
  recentNotice: { message: string; type: 'added' | 'removed'; productName?: string } | null;
  clearNotice: () => void;
}

const STORAGE_KEY = '3l_garden_favorites_v1';

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse favorites from localStorage', e);
    }
    // Seed with 2 attractive defaults so first-time visitors immediately see the feature in action
    return ['bonsai-tung-la-han', 'kim-ngan-cu-dai'];
  });

  const [recentNotice, setRecentNotice] = useState<{
    message: string;
    type: 'added' | 'removed';
    productName?: string;
  } | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.warn('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (productId: string) => {
      return favorites.includes(productId);
    },
    [favorites]
  );

  const toggleFavorite = useCallback((productOrId: PlantProduct | string) => {
    const id = typeof productOrId === 'string' ? productOrId : productOrId.id;
    const product = typeof productOrId === 'string' ? PLANT_PRODUCTS.find((p) => p.id === id) : productOrId;
    const productName = product?.name || 'Tác phẩm';

    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        setRecentNotice({
          message: `Đã bỏ "${productName}" khỏi danh sách yêu thích`,
          type: 'removed',
          productName
        });
        return prev.filter((item) => item !== id);
      } else {
        setRecentNotice({
          message: `Đã thêm "${productName}" vào danh sách yêu thích ❤️`,
          type: 'added',
          productName
        });
        return [...prev, id];
      }
    });
  }, []);

  const clearNotice = useCallback(() => {
    setRecentNotice(null);
  }, []);

  // Auto clear notice after 3 seconds
  useEffect(() => {
    if (!recentNotice) return;
    const timer = setTimeout(() => {
      setRecentNotice(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, [recentNotice]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    setRecentNotice({
      message: 'Đã xóa tất cả cây khỏi danh sách yêu thích',
      type: 'removed'
    });
  }, []);

  // Compute favorite products in the order they were favorited
  const favoriteProducts = React.useMemo(() => {
    return favorites
      .map((id) => PLANT_PRODUCTS.find((p) => p.id === id))
      .filter((p): p is PlantProduct => Boolean(p));
  }, [favorites]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoriteProducts,
        favoriteCount: favorites.length,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        recentNotice,
        clearNotice
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
