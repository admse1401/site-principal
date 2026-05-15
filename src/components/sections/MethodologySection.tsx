'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

export default function MethodologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = [
    {
      icon: 'fa-tasks',
      title: 'Metodologia 5S e 5W2H',
      desc: 'Implementação contínua para garantir organização e eficiência operacional.',
      details: [
        '5S: Seiri, Seiton, Seiso, Seiketsu, Shitsuke',
        '5W2H: Planejamento estratégico detalhado'
      ]
    },
    {
      icon: 'fa-sync-alt',
      title: 'Ciclo PDCA',
      desc: 'Melhoria contínua através do planejamento, execução, verificação e ação.',
      details: [
        'Plan: Planejamento rigoroso',
        'Do: Execução padronizada',
        'Check: Monitoramento constante',
        'Act: Ações corretivas imediatas'
      ]
    },
    {
      icon: 'fa-certificate',
      title: 'ISO 9001:2015',
      desc: 'Certificação mantida desde 2012, garantindo padrões internacionais de qualidade.',
      details: [
        'Foco no cliente',
        'Gestão por processos',
        'Melhoria contínua',
        'Abordagem baseada em riscos'
      ]
    },
    {
      icon: 'fa-shield-alt',
      title: 'Compliance e Ética',
      desc: 'Rigoroso código de conduta e transparência em todas as relações comerciais.',
      details: [
        'Integridade nos processos',
        'Responsabilidade social',
        'Transparência total',
        'Segurança jurídica'
      ]
    }
  ];

  useGSAP(() => {
    gsap.from('.methodology-card', {
      scrollTrigger: {
        trigger: '.methodology-grid',
        start: 'top 80%',
      },
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  return (
    <section id="metodologia" className="methodology" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Metodologia e Qualidade</h2>
          <p>Processos estruturados para garantir excelência operacional</p>
        </div>
        <div className="methodology-content">
          <div className="methodology-grid">
            {items.map((item, index) => (
              <div key={index} className="methodology-card">
                <div className="methodology-icon"><i className={`fas ${item.icon}`}></i></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="methodology-hover">
                  <div className="methodology-hover-content">
                    <ul>
                      {item.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
