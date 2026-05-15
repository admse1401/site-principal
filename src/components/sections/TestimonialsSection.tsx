'use client';
import React, { useEffect } from 'react';

export default function TestimonialsSection() {
  useEffect(() => {
    // Inicialização do Swiper (conforme lógica do seu arquivo original)
    const w = window as any;
    if (w.Swiper) {
      new w.Swiper('.swiper-container', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      });
    }
  }, []);

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2>Depoimentos</h2>
          <p>O que nossos clientes dizem sobre nós</p>
        </div>
        <div className="testimonials-slider" data-aos="fade-up" data-aos-delay="200">
          <div className="swiper-container">
            <div className="swiper-wrapper">
              {/* Slide 1 */}
              <div className="swiper-slide">
                <div className="testimonial-card">
                  <div className="testimonial-rating">
                    {[1, 2, 3, 4, 5].map((i) => <i key={i} className="fas fa-star"></i>)}
                  </div>
                  <p className="testimonial-text">"A Aliança Tur tem sido uma parceira fundamental..."</p>
                  <div className="testimonial-author">
                    <div className="author-image"><img src="/images/testimonial-1.jpg" alt="Carlos Silva" /></div>
                    <div className="author-info">
                      <h4>Carlos Silva</h4>
                      <p>Vale</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Adicione os outros slides conforme o index.html */}
            </div>
            <div className="swiper-pagination"></div>
          </div>
          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </div>
      </div>
    </section>
  );
}