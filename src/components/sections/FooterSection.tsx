import React from 'react';

export default function FooterSection() {
  return (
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
                <li><a href="#contato">Contato</a></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h4>Contato</h4>
              <p><i className="fas fa-map-marker-alt"></i> Av. Monteiro Lobato, 734, Aracaju, SE</p>
              <p><i className="fas fa-phone-alt"></i> (79) 3217-8404</p>
              <p><i className="fas fa-envelope"></i> faleconosco@aliancatur.com</p>
            </div>
            <div className="footer-newsletter">
              <h4>Newsletter</h4>
              <form className="newsletter-form">
                <input type="email" placeholder="Seu e-mail" required />
                <button type="submit"><i className="fas fa-paper-plane"></i></button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Aliança Tur. Todos os direitos reservados.</p>
            <div className="footer-certifications">
              <img src="/images/iso-badge-small.png" alt="ISO 9001:2015" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}