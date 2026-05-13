import { useEffect, useState, useRef } from 'react';

export interface StatItem {
  icon: string;
  value: number;
  label: string;
  target: number;
}

export function useStatsCounter(stats: StatItem[]) {
  const [displayStats, setDisplayStats] = useState(stats);
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !statsStarted) {
        setStatsStarted(true);
      }
    });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [statsStarted]);

  useEffect(() => {
    if (!statsStarted) return;

    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setDisplayStats(
          stats.map((stat) => ({
            ...stat,
            value: Math.floor(stat.target * progress),
          }))
        );

        if (currentStep >= steps) {
          clearInterval(interval);
          setDisplayStats(stats);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    animateStats();
  }, [statsStarted, stats]);

  return { displayStats, statsRef };
}
