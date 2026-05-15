'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="preloader">
      <div className="loader">
        <svg className="logo-svg" width="100" height="100" viewBox="0 0 100 100">
          <path d="M20,50 Q35,20 50,50 T80,50" fill="none" stroke="#003366" stroke-width="5" />
        </svg>
      </div>
    </div>
  );
}
