import { useEffect } from 'react';

export function useAOS() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/aos@next/dist/aos.js';
      script.onload = () => {
        const w = window as any;
        if (w.AOS) {
          w.AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
          });
        }
      };
      document.body.appendChild(script);

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, []);
}
