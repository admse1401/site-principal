'use client';

interface StatItemProps {
  icon: string;
  value: number;
  label: string;
}

export default function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <div className="stat-item">
      <div className="stat-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="stat-text">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
