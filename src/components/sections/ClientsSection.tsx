'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

export default function ClientsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clients = [
    { name: 'Vale', logo: '/images/client-vale.png' },
    { name: 'Petrobras', logo: '/images/client-petrobras.png' },
    { name: 'Ambev', logo: '/images/client-ambev.png' },
    { name: 'Suzano', logo: '/images/client-suzano.png' },
    { name: 'Votorantim', logo: '/images/client-votorantim.png' },
    { name: 'Gerdau', logo: '/images/client-gerdau.png' },
  ];

  useGSAP(() => {
    gsap.from('.client-logo', {
      scrollTrigger: {
        trigger: '.clients-logos',
        start: 'top 90%',
      },
      scale: 0.8,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'back.out(1.7)'
    });
  });

  return (
    <section id="clientes" className="clients" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Nossos Clientes</h2>
          <p>Empresas que confiam na excelência da Aliança Tur</p>
        </div>
        <div className="clients-logos">
          {clients.map((client, index) => (
            <div key={index} className="client-logo">
              <img src={client.logo} alt={client.name} title={client.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
