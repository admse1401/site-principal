import React from 'react';

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-video-container">
        <video autoPlay muted loop className="hero-video">
          <source src="videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="container">
          <div className="hero-text" data-aos="fade-up" data-aos-delay="200">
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
      <div className="hero-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
    </section>
  );
};

export default HeroSection;