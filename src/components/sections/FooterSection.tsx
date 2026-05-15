'use client';

import React from 'react';

export default function FooterSection() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
            <div className="footer-logo">
              <img src="/images/logo.png" alt="Aliança Tur Logo" style={{ height: '60px', marginBottom: '20px' }} />
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>
                Há 25 anos oferecendo soluções de transporte corporativo com excelência, segurança e confiabilidade.
              </p>
              <div className="footer-social" style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                <a href="#" style={{ color: 'white', fontSize: '1.2rem' }}><i className="fab fa-facebook-f"></i></a>
                <a href="#" style={{ color: 'white', fontSize: '1.2rem' }}><i className="fab fa-instagram"></i></a>
                <a href="#" style={{ color: 'white', fontSize: '1.2rem' }}><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            
            <div className="footer-links">
              <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.2rem', position: 'relative' }}>Links Rápidos</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px' }}><a href="#home" style={{ color: 'rgba(255,255,255,0.7)' }}>Início</a></li>
                <li style={{ marginBottom: '10px' }}><a href="#quem-somos" style={{ color: 'rgba(255,255,255,0.7)' }}>Quem Somos</a></li>
                <li style={{ marginBottom: '10px' }}><a href="#servicos" style={{ color: 'rgba(255,255,255,0.7)' }}>Serviços</a></li>
                <li style={{ marginBottom: '10px' }}><a href="#frota" style={{ color: 'rgba(255,255,255,0.7)' }}>Frota</a></li>
                <li style={{ marginBottom: '10px' }}><a href="#contato" style={{ color: 'rgba(255,255,255,0.7)' }}>Contato</a></li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.2rem' }}>Contato</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                Av. Monteiro Lobato, 734, Aracaju, SE
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <i className="fas fa-phone-alt" style={{ color: 'var(--secondary-color)' }}></i>
                (79) 3217-8404
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <i className="fas fa-envelope" style={{ color: 'var(--secondary-color)' }}></i>
                faleconosco@aliancatur.com
              </p>
            </div>

            <div className="footer-newsletter">
              <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.2rem' }}>Newsletter</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '15px' }}>Fique por dentro das nossas novidades.</p>
              <form style={{ display: 'flex', gap: '10px' }}>
                <input type="email" placeholder="Seu e-mail" style={{ padding: '10px', borderRadius: '5px', border: 'none', flex: 1 }} />
                <button type="submit" className="btn btn-primary" style={{ padding: '10px' }}>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '20px 0', marginTop: '40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
              &copy; 2025 Aliança Tur. Todos os direitos reservados.
            </p>
            <div className="footer-certifications">
              <img src="/images/iso-badge.png" alt="ISO 9001:2015" style={{ height: '40px', filter: 'brightness(0) invert(1)', opacity: 0.5 }} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
