'use client';

interface FleetCardProps {
  title: string;
  image: string;
  features: string[];
}

export default function FleetCard({ title, image, features }: FleetCardProps) {
  return (
    <div className="fleet-item" data-aos="fade-up">
      <div className="fleet-item-image">
        <img src={image} alt={title} />
        <div className="fleet-item-overlay">
          <div className="fleet-item-view">
            <i className="fas fa-eye"></i>
          </div>
        </div>
      </div>
      <div className="fleet-item-info">
        <h4>{title}</h4>
        <ul>
          {features.map((feature, idx) => (
            <li key={idx}>
              <i className="fas fa-check"></i>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
