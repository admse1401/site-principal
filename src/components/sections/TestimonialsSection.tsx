'use client';

import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const testimonials = [
    {
      name: 'Carlos Silva',
      company: 'Vale',
      text: 'A Aliança Tur tem sido uma parceira fundamental para nossa logística de pessoal. Pontualidade e segurança impecáveis.',
      image: '/images/testimonial-1.jpg',
      rating: 5
    },
    {
      name: 'Ana Oliveira',
      company: 'Petrobras',
      text: 'Excelente atendimento e frota sempre em perfeitas condições. Recomendo para qualquer empresa que busque seriedade.',
      image: '/images/testimonial-2.jpg',
      rating: 5
    },
    {
      name: 'Roberto Santos',
      company: 'Ambev',
      text: 'O compromisso com a segurança e o treinamento dos motoristas faz toda a diferença no dia a dia da nossa operação.',
      image: '/images/testimonial-3.jpg',
      rating: 5
    }
  ];

  useGSAP(() => {
    gsap.from('.testimonials-slider', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1
    });
  });

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Depoimentos</h2>
          <p>O que nossos clientes dizem sobre nós</p>
        </div>
        <div className="testimonials-slider">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-card">
                  <div className="testimonial-rating">
                    {[...Array(t.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-image">
                      <img src={t.image} alt={t.name} />
                    </div>
                    <div className="author-info">
                      <h4>{t.name}</h4>
                      <p>{t.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
