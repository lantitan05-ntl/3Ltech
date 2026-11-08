import React from 'react';

export const BOTANICAL_SVG_FALLBACK = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" fill="%231a3320"><rect width="100%25" height="100%25" fill="%23142719"/><g fill="%23386940" opacity="0.35"><circle cx="300" cy="225" r="140"/><path d="M300 120 C350 180 350 270 300 330 C250 270 250 180 300 120 Z"/></g><text x="50%25" y="48%25" dominant-baseline="middle" text-anchor="middle" fill="%23E2EBE3" font-family="serif" font-size="28" font-weight="bold">3L Garden</text><text x="50%25" y="58%25" dominant-baseline="middle" text-anchor="middle" fill="%239AB69E" font-family="sans-serif" font-size="14">Cây Cảnh Thuần Dưỡng</text></svg>`;

export const PRIMARY_FALLBACK_IMAGE = '/src/assets/images/plant_bonsai_pine_1792897860886.jpg';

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
    target.src = BOTANICAL_SVG_FALLBACK;
    return;
  }
  if (target.dataset.fallbackLevel === '1') {
    target.dataset.fallbackLevel = '2';
    target.src = BOTANICAL_SVG_FALLBACK;
    return;
  }
  target.dataset.fallbackLevel = '1';
  target.src = customFallback || PRIMARY_FALLBACK_IMAGE;
};
