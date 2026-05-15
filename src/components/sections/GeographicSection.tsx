'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

export default function GeographicSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.geographic-content', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1
    });
  });

  return (
    <section id="atuacao" className="geographic" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Atuação Geográfica</h2>
          <p>Presença estratégica em 5 estados brasileiros</p>
        </div>
        <div className="geographic-content" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
          <div className="geographic-text">
            <h3>Cobertura Nacional com Foco Regional</h3>
            <p>Operamos com bases estruturadas para atender grandes projetos industriais e corporativos, garantindo a mesma qualidade e segurança em todas as nossas unidades.</p>
            <ul style={{ marginTop: '20px' }}>
              <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                <strong>Sergipe:</strong> Sede administrativa e operacional.
              </li>
              <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                <strong>Bahia:</strong> Operações industriais e fretamento.
              </li>
              <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                <strong>Alagoas:</strong> Transporte corporativo e eventos.
              </li>
              <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                <strong>Pernambuco:</strong> Logística para grandes obras.
              </li>
              <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--secondary-color)' }}></i>
                <strong>Ceará:</strong> Projetos especiais de mobilidade.
              </li>
            </ul>
          </div>
          <div className="geographic-map" style={{ textAlign: 'center' }}>
            <img src="/images/map-placeholder.png" alt="Mapa de Atuação Aliança Tur" style={{ maxWidth: '100%', height: 'auto' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
