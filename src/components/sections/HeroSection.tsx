'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@/hooks';

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Reveal Hero Text
    tl.from('.hero-text h1', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      delay: 0.5
    })
    .from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: 1,
    }, '-=0.8')
    .from('.hero-cta .btn', {
      y: 30,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8
    }, '-=0.6')
    .from('.hero-scroll-indicator', {
      opacity: 0,
      y: -20,
      duration: 1
    }, '-=0.4');

    // Parallax effect for shapes
    gsap.to('.shape', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: (i) => {
        const speed = [100, -150, 200, -100];
        return speed[i] || 0;
      },
      rotation: (i) => (i % 2 === 0 ? 45 : -45),
      ease: 'none'
    });

    // Subtle video zoom on scroll
    gsap.to('.hero-video', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      scale: 1.2,
      ease: 'none'
    });
  });

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero-video-container">
        <video autoPlay muted loop className="hero-video">
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="container">
          <div className="hero-text" ref={textRef}>
            <h1>Gerando valor sendo referência no que faz</h1>
            <p className="hero-subtitle">Há 25 anos oferecendo soluções de transporte corporativo com excelência, segurança e confiabilidade.</p>
            <div className="hero-cta">
              <a href="#cotacao" className="btn btn-primary btn-glow">Solicitar Cotação</a>
              <a href="#quem-somos" className="btn btn-outline btn-glass">Conheça Nossa História</a>
            </div>
          </div>
          <div className="hero-scroll-indicator">
            <div className="mouse"><div className="wheel"></div></div>
            <div>
              <span className="scroll-arrow">
                <span></span><span></span><span></span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-shapes" ref={shapesRef}>
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
    </section>
  );
};

export default HeroSection;
