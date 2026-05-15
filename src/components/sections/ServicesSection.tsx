'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const services = [
    {
      icon: 'fa-business-time',
      title: 'Fretamento Contínuo',
      desc: 'Transporte regular para empresas e indústrias, com gestão de frotas dedicadas e monitoramento em tempo real.',
      benefits: ['Pontualidade garantida', 'Veículos exclusivos', 'Motoristas treinados', 'Rastreamento 24h']
    },
    {
      icon: 'fa-hard-hat',
      title: 'Transporte para Projetos Especiais',
      desc: 'Soluções para mineração, operações em áreas remotas e logística para grandes obras.',
      benefits: ['Veículos adaptados', 'Logística especializada', 'Operação 24/7', 'Suporte técnico local']
    },
    {
      icon: 'fa-chart-line',
      title: 'Gestão de Transporte Corporativo',
      desc: 'Consultoria em mobilidade corporativa, otimização de rotas e custos, relatórios de performance.',
      benefits: ['Redução de custos', 'Análise de dados', 'Dashboards personalizados', 'Consultoria especializada']
    }
  ];

  useGSAP(() => {
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      rotationX: -45,
      stagger: 0.2,
      duration: 1,
      ease: 'power4.out'
    });

    gsap.to('.services-shapes .shape', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      x: (i) => (i === 0 ? -50 : 50),
      rotation: 90,
      ease: 'none'
    });
  });

  return (
    <section id="servicos" className="services" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Nossos Serviços</h2>
          <p>Soluções completas em transporte corporativo</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon"><i className={`fas ${service.icon}`}></i></div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#cotacao" className="btn btn-outline">Saiba Mais</a>
              <div className="service-hover">
                <div className="service-hover-content">
                  <h4>Benefícios</h4>
                  <ul>
                    {service.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="services-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
    </section>
  );
}
