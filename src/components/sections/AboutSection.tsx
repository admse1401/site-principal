'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      }
    });

    tl.from('.section-header h2', { y: 50, opacity: 0, duration: 0.8 })
      .from('.section-header p', { y: 30, opacity: 0, duration: 0.8 }, '-=0.4')
      .from('.about-text', { x: -100, opacity: 0, duration: 1 }, '-=0.4')
      .from('.about-image', { x: 100, opacity: 0, duration: 1 }, '-=1')
      .from('.feature', { 
        scale: 0.5, 
        opacity: 0, 
        stagger: 0.2, 
        duration: 0.5,
        ease: 'back.out(1.7)'
      }, '-=0.5');

    // Parallax for shapes
    gsap.to('.about-shapes .shape', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      y: (i) => (i === 0 ? 100 : -100),
      ease: 'none'
    });
  });

  return (
    <section id="quem-somos" className="about" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Quem Somos</h2>
          <p>Conheça nossa trajetória de excelência no transporte corporativo</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>25 Anos de Experiência e Confiabilidade</h3>
            <p>Fundada em 1998, a Aliança Tur se consolidou como referência no transporte rodoviário de passageiros, especializada em fretamento contínuo para empresas de grande porte.</p>
            <p>Com uma frota moderna de mais de 330 veículos equipados com tecnologia de ponta, oferecemos soluções de transporte corporativo que aliam segurança, pontualidade e conforto.</p>
            <p>Nossa certificação ISO 9001:2015, mantida desde 2012, reflete nosso compromisso com a qualidade em todos os processos e serviços.</p>
            <div className="about-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Certificação ISO 9001:2015</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Compliance Rigoroso</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Compromisso Ambiental</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tecnologia de Ponta</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-container">
              <img src="/images/about-image.jpg" alt="Aliança Tur - 25 anos de história" />
              <div className="image-overlay"></div>
            </div>
            <div className="about-badge">
              <img src="/images/iso-badge.png" alt="Certificação ISO 9001:2015" />
            </div>
          </div>
        </div>
      </div>
      <div className="about-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
    </section>
  );
};

export default AboutSection;
