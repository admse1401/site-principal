'use client';

import { useHeaderScroll, useMobileMenu } from '@/hooks';

export default function Header() {
  const scrolled = useHeaderScroll();
  const { mobileMenuOpen, toggleMobileMenu } = useMobileMenu();

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="/">
              <img src="/images/logo.png" alt="Aliança Tur Logo" className="logo-img" />
              <span className="logo-text">
                Aliança<span>Tur</span>
              </span>
            </a>
          </div>

          <nav className="main-nav">
            <ul>
              <li>
                <a href="#home" className="nav-link active">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="nav-link">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="nav-link">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#frota" className="nav-link">
                  Frota
                </a>
              </li>
              <li>
                <a href="#contato" className="nav-link">
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          <div className="header-cta">
            <a href="tel:+557932111234" className="phone-link">
              <i className="fas fa-phone"></i>
              +55 (79) 3211-1234
            </a>
            <a href="/dashboard/login" className="btn btn-primary" style={{ padding: '10px 20px' }}>
              Portal Colaborador
            </a>
          </div>

          <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            <div className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
