'use client';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  details?: string[];
}

export default function ServiceCard({
  icon,
  title,
  description,
  details = [],
}: ServiceCardProps) {
  return (
    <div className="service-card" data-aos="fade-up">
      <div className="service-icon">
        <i className={icon}></i>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>

      {details.length > 0 && (
        <div className="service-hover">
          <div className="service-hover-content">
            <h4>{title}</h4>
            <ul>
              {details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
