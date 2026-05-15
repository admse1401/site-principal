'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState([
    { icon: 'fa-calendar-check', value: 0, label: 'Anos de Experiência', target: 25 },
    { icon: 'fa-bus-alt', value: 0, label: 'Veículos Modernos', target: 330 },
    { icon: 'fa-map-marked-alt', value: 0, label: 'Estados de Atuação', target: 5 },
  ]);
  const [statsStarted, setStatsStarted] = useState(false);

  // Inicializar AOS e Swiper
  useEffect(() => {
    // Carregar AOS
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/aos@next/dist/aos.js';
      script.onload = () => {
        const w = window as any;
        if (w.AOS) {
          w.AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
          });
        }
      };
      document.body.appendChild(script);

      // Carregar Swiper
      const swiperScript = document.createElement('script');
      swiperScript.src = 'https://unpkg.com/swiper/swiper-bundle.min.js';
      document.body.appendChild(swiperScript);

      // Preloader
      const preloader = document.querySelector('.preloader');
      if (preloader) {
        setTimeout(() => preloader.classList.add('fade-out'), 1500);
      }
    }
  }, []);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Contador de estatísticas
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsStarted) {
          setStatsStarted(true);
          const interval = setInterval(() => {
            setStats((prevStats) =>
              prevStats.map((stat) => ({
                ...stat,
                value: Math.min(stat.value + Math.ceil(stat.target / 20), stat.target),
              }))
            );
          }, 50);
          setTimeout(() => clearInterval(interval), 2000);
        }
      },
      { threshold: 0.5 }
    );

    const statsSection = document.querySelector('.stats');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, [statsStarted]);

  // Swiper para depoimentos
  useEffect(() => {
    const w = window as any;
    if (typeof window !== 'undefined' && w.Swiper) {
      new w.Swiper('.swiper-container', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      });
    }
  }, []);

  // Formulário de cotação
  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Formulário enviado com sucesso! Entraremos em contato em breve.');
    e.currentTarget.reset();
  };

  return (
    <>
      {/* Preloader */}
      <div className="preloader">
        <div className="loader">
          <svg className="logo-svg" width="100" height="100" viewBox="0 0 100 100">
            <path d="M20,50 Q35,20 50,50 T80,50" fill="none" stroke="#003366" strokeWidth="5" />
          </svg>
        </div>
      </div>

      {/* Cursor Personalizado */}
      <div className="cursor-dot"></div>
      <div className="cursor-outline"></div>

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <a href="#home">
                <img src="/images/logo.png" alt="Aliança Tur Logo" className="logo-img" />
              </a>
            </div>
            <nav className={`main-nav ${mobileMenuOpen ? 'active' : ''}`}>
              <ul>
                <li><a href="#home" className="nav-link active">Home</a></li>
                <li><a href="#quem-somos" className="nav-link">Quem Somos</a></li>
                <li><a href="#servicos" className="nav-link">Serviços</a></li>
                <li><a href="#frota" className="nav-link">Frota</a></li>
                <li><a href="#metodologia" className="nav-link">Metodologia</a></li>
                <li><a href="#atuacao" className="nav-link">Atuação</a></li>
                <li><a href="#clientes" className="nav-link">Clientes</a></li>
                <li><a href="#cotacao" className="nav-link">Contato</a></li>
              </ul>
            </nav>
            <div className="header-cta">
              <a href="tel:+557932178404" className="phone-link">
                <i className="fas fa-phone-alt"></i> (79) 3217-8404
              </a>
              <a href="#cotacao" className="btn btn-primary">Solicitar Cotação</a>
            </div>
            <div 
              className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="hamburger">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-video-container">
          <video autoPlay muted loop className="hero-video">
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="container">
            <div className="hero-text" data-aos="fade-up" data-aos-delay="200">
              <h1>Gerando valor sendo referência no que faz</h1>
              <p className="hero-subtitle">
                Há 25 anos oferecendo soluções de transporte corporativo com excelência, segurança e confiabilidade.
              </p>
              <div className="hero-cta">
                <a href="#cotacao" className="btn btn-primary btn-glow">Solicitar Cotação</a>
                <a href="#quem-somos" className="btn btn-outline btn-glass">Conheça Nossa História</a>
              </div>
            </div>
            <div className="hero-scroll-indicator">
              <div className="mouse">
                <div className="wheel"></div>
              </div>
              <div>
                <span className="scroll-arrow">
                  <span></span>
                  <span></span>
                  <span></span>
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

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-item" data-aos="fade-up" data-aos-delay={`${(idx + 1) * 100}`}>
                <div className="stat-icon">
                  <i className={`fas ${stat.icon}`}></i>
                </div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
            <div className="stat-item" data-aos="fade-up" data-aos-delay="400">
              <div className="stat-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <div className="stat-text">ISO</div>
              <div className="stat-label">9001:2015</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="quem-somos" className="about">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Quem Somos</h2>
            <p>Conheça nossa trajetória de excelência no transporte corporativo</p>
          </div>
          <div className="about-content">
            <div className="about-text" data-aos="fade-right" data-aos-delay="100">
              <h3>25 Anos de Experiência e Confiabilidade</h3>
              <p>
                Fundada em 1998, a Aliança Tur se consolidou como referência no transporte rodoviário de passageiros,
                especializada em fretamento contínuo para empresas de grande porte.
              </p>
              <p>
                Com uma frota moderna de mais de 330 veículos equipados com tecnologia de ponta, oferecemos soluções
                de transporte corporativo que aliam segurança, pontualidade e conforto.
              </p>
              <p>
                Nossa certificação ISO 9001:2015, mantida desde 2012, reflete nosso compromisso com a qualidade em
                todos os processos e serviços.
              </p>
              <div className="about-features">
                {['Certificação ISO 9001:2015', 'Compliance Rigoroso', 'Compromisso Ambiental', 'Tecnologia de Ponta'].map(
                  (feature, idx) => (
                    <div key={idx} className="feature" data-aos="zoom-in" data-aos-delay={`${(idx + 1) * 100}`}>
                      <i className="fas fa-check-circle"></i>
                      <span>{feature}</span>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="about-image" data-aos="fade-left" data-aos-delay="200">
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

      {/* Services Section */}
      <section id="servicos" className="services">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Nossos Serviços</h2>
            <p>Soluções completas em transporte corporativo</p>
          </div>
          <div className="services-grid">
            {[
              { icon: 'fa-business-time', title: 'Fretamento Contínuo', description: 'Transporte regular para empresas e indústrias, com gestão de frotas dedicadas e monitoramento em tempo real.' },
              { icon: 'fa-hard-hat', title: 'Transporte para Projetos Especiais', description: 'Soluções para mineração, operações em áreas remotas e logística para grandes obras.' },
              { icon: 'fa-chart-line', title: 'Gestão de Transporte Corporativo', description: 'Consultoria em mobilidade corporativa, otimização de rotas e custos, relatórios de performance.' },
            ].map((service, idx) => (
              <div key={idx} className="service-card" data-aos="flip-left" data-aos-delay={`${(idx + 1) * 100}`}>
                <div className="service-icon">
                  <i className={`fas ${service.icon}`}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#cotacao" className="btn btn-outline">Saiba Mais</a>
              </div>
            ))}
          </div>
        </div>
        <div className="services-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="frota" className="fleet">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Nossa Frota</h2>
            <p>Mais de 330 veículos modernos e equipados com tecnologia de ponta</p>
          </div>
          <div className="fleet-tabs" data-aos="fade-up" data-aos-delay="200">
            <div className="fleet-tab-nav">
              <button className="fleet-tab-btn active" data-target="onibus">Ônibus Executivos</button>
              <button className="fleet-tab-btn" data-target="micro">Micro-ônibus</button>
              <button className="fleet-tab-btn" data-target="vans">Vans</button>
            </div>
            <div className="fleet-tab-content">
              <div className="fleet-tab-pane active" id="onibus">
                <div className="fleet-gallery">
                  <div className="fleet-item" data-aos="zoom-in" data-aos-delay="100">
                    <div className="fleet-item-image">
                      <img src="/images/fleet-bus-1.jpg" alt="Ônibus Executivo" />
                    </div>
                    <div className="fleet-item-info">
                      <h4>Ônibus Executivo</h4>
                      <ul>
                        <li><i className="fas fa-check"></i> Ar-condicionado</li>
                        <li><i className="fas fa-check"></i> Poltronas reclináveis até 75°</li>
                        <li><i className="fas fa-check"></i> Sanitário a bordo</li>
                        <li><i className="fas fa-check"></i> Sistema de áudio/DVD</li>
                        <li><i className="fas fa-check"></i> Rastreamento via satélite</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="cotacao" className="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info" data-aos="fade-right" data-aos-delay="100">
              <h2>Entre em Contato</h2>
              <p>Estamos prontos para oferecer a melhor solução em transporte corporativo para sua empresa.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <h4>Endereço</h4>
                    <p>Avenida Monteiro Lobato, 734 Bairro Atalaia, Aracaju, SE, Brasil</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <h4>Telefone</h4>
                    <p>(79) 3217-8404 / 3223-1006</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>E-mail</h4>
                    <p>faleconosco@aliancatur.com</p>
                  </div>
                </div>
              </div>
              <div className="contact-social">
                <h4>Redes Sociais</h4>
                <div className="social-icons">
                  <a href="https://www.facebook.com/admin.aliancatur" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://www.instagram.com/aliancatur.oficial/" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://wa.me/5579991767980" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-form" data-aos="fade-left" data-aos-delay="200">
              <div className="form-container">
                <h3>Solicite uma Cotação</h3>
                <form onSubmit={handleSubmitForm}>
                  <div className="form-group">
                    <label htmlFor="name">Nome da Empresa</label>
                    <input type="text" id="name" name="name" required />
                    <span className="focus-border"></span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact">Nome do Contato</label>
                    <input type="text" id="contact" name="contact" required />
                    <span className="focus-border"></span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">E-mail</label>
                    <input type="email" id="email" name="email" required />
                    <span className="focus-border"></span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Telefone</label>
                    <input type="tel" id="phone" name="phone" required />
                    <span className="focus-border"></span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Serviço de Interesse</label>
                    <select id="service" name="service" required>
                      <option value="">Selecione</option>
                      <option value="fretamento">Fretamento Contínuo</option>
                      <option value="projetos">Transporte para Projetos Especiais</option>
                      <option value="gestao">Gestão de Transporte Corporativo</option>
                    </select>
                    <span className="focus-border"></span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Detalhes da Solicitação</label>
                    <textarea id="message" name="message" rows={4} required></textarea>
                    <span className="focus-border"></span>
                  </div>
                  <button type="submit" className="btn btn-primary btn-glow">Enviar Solicitação</button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="container">
            <div className="footer-content">
              <div className="footer-logo">
                <img src="/images/logo-white.png" alt="Aliança Tur Logo" />
                <p>Gerando valor sendo referência no que faz.</p>
              </div>
              <div className="footer-links">
                <h4>Links Rápidos</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#quem-somos">Quem Somos</a></li>
                  <li><a href="#servicos">Serviços</a></li>
                  <li><a href="#frota">Frota</a></li>
                  <li><a href="#metodologia">Metodologia</a></li>
                  <li><a href="#atuacao">Atuação</a></li>
                  <li><a href="#clientes">Clientes</a></li>
                  <li><a href="#cotacao">Contato</a></li>
                </ul>
              </div>
              <div className="footer-contact">
                <h4>Contato</h4>
                <p><i className="fas fa-map-marker-alt"></i> Avenida Monteiro Lobato, 734 Bairro Atalaia, Aracaju, SE</p>
                <p><i className="fas fa-phone-alt"></i> (79) 3217-8404 / 3223-1006</p>
                <p><i className="fas fa-envelope"></i> faleconosco@aliancatur.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>&copy; 2025 Aliança Tur. Todos os direitos reservados.</p>
          </div>
        </div>
        <div className="footer-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
      </footer>

      {/* Back to Top */}
      <a href="#" className="back-to-top">
        <i className="fas fa-chevron-up"></i>
      </a>
    </>
  );
}
