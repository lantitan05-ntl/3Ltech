import React, { useEffect, useRef, useState } from 'react';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'none';
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const currentEl = domRef.current;
    if (currentEl) {
      const rect = currentEl.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200 && rect.bottom > -100) {
        setIsVisible(true);
        return;
      }
    }

    // Failsafe: never leave long multi-section pages invisible
    const failsafeTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 300);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            window.clearTimeout(failsafeTimer);
            if (domRef.current) {
              observer.unobserve(domRef.current);
            }
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '250px 0px'
      }
    );

    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      window.clearTimeout(failsafeTimer);
      if (currentEl) observer.unobserve(currentEl);
    };
  }, []);

  const transformStyle =
    direction === 'up'
      ? isVisible
        ? 'translate-y-0'
        : 'translate-y-4'
      : '';

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out will-change-[opacity,transform] ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${transformStyle} ${className}`}
    >
      {children}
    </div>
  );
};
