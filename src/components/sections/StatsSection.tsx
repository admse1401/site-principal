'use client';

import StatItem from '@/components/StatItem';
import { useStatsCounter, type StatItem as StatItemType } from '@/hooks';

export default function StatsSection() {
  const stats: StatItemType[] = [
    { icon: 'fa-calendar-check', value: 0, label: 'Anos de Experiência', target: 25 },
    { icon: 'fa-bus-alt', value: 0, label: 'Veículos Modernos', target: 330 },
    { icon: 'fa-map-marked-alt', value: 0, label: 'Estados de Atuação', target: 5 },
  ];

  const { displayStats, statsRef } = useStatsCounter(stats);

  return (
    <div ref={statsRef} className="stats">
      <div className="container">
        <div className="stats-grid">
          {displayStats.map((stat, idx) => (
            <StatItem key={idx} icon={stat.icon} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </div>
  );
}
