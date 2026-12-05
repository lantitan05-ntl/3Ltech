import React from 'react';

export const TECH_SVG_FALLBACK = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" fill="%230B1F3A"><rect width="100%25" height="100%25" fill="%2307162E"/><g stroke="%232563EB" stroke-width="3" fill="none" opacity="0.65"><rect x="190" y="230" width="220" height="58" rx="10"/><path d="M235 190a90 90 0 0 1 130 0M262 212a54 54 0 0 1 76 0"/></g><text x="50%25" y="45%25" dominant-baseline="middle" text-anchor="middle" fill="%23F8FAFC" font-family="serif" font-size="28" font-weight="bold">3L Tech</text><text x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" fill="%2393C5FD" font-family="sans-serif" font-size="14">Thiết Bị Mạng · Camera LIANYUE %26 Điện Tử</text></svg>`;

export const CAMERA_SVG_FALLBACK = TECH_SVG_FALLBACK;
export const BOTANICAL_SVG_FALLBACK = TECH_SVG_FALLBACK;

export const PRIMARY_FALLBACK_IMAGE = '/src/assets/images/net_wifi7_router_1796397186199.jpg';

export const getSafeImageUrl = (url?: string): string => {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return PRIMARY_FALLBACK_IMAGE;
  }
  const clean = url.trim();
  if (
    clean.startsWith('http://') ||
    clean.startsWith('https://') ||
    clean.startsWith('data:') ||
    clean.startsWith('blob:')
  ) {
    return clean;
  }
  if (!clean.startsWith('/')) {
    return '/' + clean;
  }
  return clean;
};

export const handleImageError = (
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  customFallback?: string
) => {
  const target = e.currentTarget;
  if (target.dataset.fallbackLevel === '2') {
    target.src = TECH_SVG_FALLBACK;
    return;
  }
  if (target.dataset.fallbackLevel === '1') {
    target.dataset.fallbackLevel = '2';
    target.src = TECH_SVG_FALLBACK;
    return;
  }
  target.dataset.fallbackLevel = '1';
  target.src = customFallback || PRIMARY_FALLBACK_IMAGE;
};
