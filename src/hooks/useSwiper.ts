import { useEffect } from 'react';

interface SwiperOptions {
  slidesPerView?: number;
  spaceBetween?: number;
  loop?: boolean;
  autoplay?: boolean | { delay: number; disableOnInteraction: boolean };
  pagination?: boolean | { el: string; clickable: boolean };
  navigation?: boolean | { nextEl: string; prevEl: string };
}

export function useSwiper(selector: string, options: SwiperOptions = {}) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Carregar script Swiper
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/swiper/swiper-bundle.min.js';
      script.onload = () => {
        const w = window as any;
        if (w.Swiper && document.querySelector(selector)) {
          const defaultOptions = {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: { delay: 5000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            ...options,
          };
          new w.Swiper(selector, defaultOptions);
        }
      };
      document.body.appendChild(script);

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, [selector, options]);
}
