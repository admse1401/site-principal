import React from 'react';

const AboutSection = () => {
  return (
    <section id="quem-somos" className="about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2>Quem Somos</h2>
          <p>Conheça nossa trajetória de excelência no transporte corporativo</p>
        </div>
        <div className="about-content">
          <div className="about-text" data-aos="fade-right" data-aos-delay="100">
            <h3>25 Anos de Experiência e Confiabilidade</h3>
            <p>Fundada em 1998, a Aliança Tur se consolidou como referência no transporte rodoviário de passageiros.</p>
            <p>Com uma frota moderna de mais de 330 veículos equipados com tecnologia de ponta...</p>
            <div className="about-features">
              <div className="feature" data-aos="zoom-in" data-aos-delay="100">
                <i className="fas fa-check-circle"></i><span>Certificação ISO 9001:2015</span>
              </div>
              {/* Adicionar as demais features seguindo o mesmo padrão */}
            </div>
          </div>
          <div className="about-image" data-aos="fade-left" data-aos-delay="200">
            <div className="image-container">
              <img src="images/about-image.jpg" alt="Aliança Tur" />
              <div className="image-overlay"></div>
            </div>
            <div className="about-badge">
              <img src="images/iso-badge.png" alt="ISO 9001:2015" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;