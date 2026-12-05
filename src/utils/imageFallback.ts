import React from 'react';

export const TECH_SVG_FALLBACK = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" fill="%23F8FAFC"><rect width="100%25" height="100%25" fill="%23F8FAFC"/><rect x="190" y="230" width="220" height="58" rx="10" stroke="%232563EB" stroke-width="3" fill="none" opacity="0.5"/><text x="50%25" y="42%25" dominant-baseline="middle" text-anchor="middle" fill="%230F172A" font-family="serif" font-size="28" font-weight="bold">3L Tech</text><text x="50%25" y="54%25" dominant-baseline="middle" text-anchor="middle" fill="%231D4ED8" font-family="serif" font-size="14">Thiết Bị Mạng, An Ninh %26 Smart Home</text></svg>`;

export const CAMERA_SVG_FALLBACK = TECH_SVG_FALLBACK;
export const BOTANICAL_SVG_FALLBACK = TECH_SVG_FALLBACK;

export const PRIMARY_FALLBACK_IMAGE = '/products/official/archer-ax73.png';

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
