'use client';

export default function AboutSection() {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 data-text="Sobre Nós">Sobre Nós</h2>
          <p>Conheça a história de excelência da Aliança Tur</p>
        </div>

        <div className="about-content">
          <div className="about-text" data-aos="fade-right">
            <h3>25 Anos de Tradição e Inovação</h3>
            <p>
              Desde 1998, a Aliança Tur tem sido sinônimo de qualidade e confiabilidade no
              transporte corporativo. Nos seus 25 anos, a empresa consolidou-se como referência no
              setor de transporte de passageiros, oferecendo soluções inovadoras e personalizadas
              para empresas de diversos segmentos.
            </p>

            <div className="about-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Frota moderna e bem mantida</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Motoristas qualificados</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Certificação ISO 9001:2015</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tecnologia GPS em tempo real</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Atendimento 24/7</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Cobertura em 5 estados</span>
              </div>
            </div>

            <a href="#contato" className="btn btn-primary" style={{ marginTop: '20px' }}>
              Fale Conosco
            </a>
          </div>

          <div className="about-image" data-aos="fade-left">
            <div className="image-container">
              <img src="/images/about-image.jpg" alt="Aliança Tur - 25 anos de história" />
              <div className="image-overlay"></div>
              <div className="about-badge">
                <img src="/images/iso-badge.png" alt="Certificação ISO 9001:2015" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
