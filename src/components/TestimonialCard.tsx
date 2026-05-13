'use client';

interface TestimonialCardProps {
  text: string;
  author: string;
  role: string;
  rating: number;
}

export default function TestimonialCard({
  text,
  author,
  role,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="swiper-slide">
      <div className="testimonial-card">
        <div className="testimonial-rating">
          {[...Array(rating)].map((_, i) => (
            <i key={i} className="fas fa-star"></i>
          ))}
        </div>
        <div className="testimonial-text">"{text}"</div>
        <div className="testimonial-author">
          <div className="author-info">
            <h4>{author}</h4>
            <p>{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
