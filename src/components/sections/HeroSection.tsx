'use client';

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>

      <div className="hero-content">
        <div className="container">
          <div className="hero-text" data-aos="fade-up">
            <h1 className="glitch" data-text="Gerando valor sendo referência no que faz">
              Gerando valor sendo referência no que faz
            </h1>
            <p className="hero-subtitle">
              Há 25 anos oferecendo soluções de transporte corporativo. Modernidade, segurança e
              confiabilidade em cada viagem.
            </p>
            <div className="hero-cta">
              <a href="#cotacao" className="btn btn-primary">
                <i className="fas fa-phone"></i> Solicitar Cotação
              </a>
              <a href="#sobre" className="btn btn-outline">
                <i className="fas fa-info-circle"></i> Saiba Mais
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll para descobrir</span>
        <div className="scroll-arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}
