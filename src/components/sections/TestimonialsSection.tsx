'use client';

import TestimonialCard from '@/components/TestimonialCard';
import { useSwiper } from '@/hooks';

export default function TestimonialsSection() {
  useSwiper('.swiper-container', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  });

  const testimonials = [
    {
      text: 'A Aliança Tur superou nossas expectativas. Profissionalismo e pontualidade em cada viagem.',
      author: 'Carlos Silva',
      role: 'Gerente de Logística',
      rating: 5,
    },
    {
      text: 'Excelente atendimento e frota impecável. Recomendamos para todas as nossas necessidades de transporte.',
      author: 'Maria Santos',
      role: 'Coordenadora de Eventos',
      rating: 5,
    },
    {
      text: 'Confiável e segura. A Aliança Tur é nossa parceira de confiança há anos.',
      author: 'João Oliveira',
      role: 'Diretor Executivo',
      rating: 5,
    },
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 data-text="Depoimentos">O que nossos clientes dizem</h2>
          <p>Satisfação e confiança refletem na qualidade de nosso serviço</p>
        </div>

        <div className="testimonials-slider" data-aos="fade-up">
          <div className="swiper-container">
            <div className="swiper-wrapper">
              {testimonials.map((testimonial, idx) => (
                <TestimonialCard key={idx} {...testimonial} />
              ))}
            </div>
            <div className="swiper-pagination"></div>
            <div className="swiper-button-next"></div>
            <div className="swiper-button-prev"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
