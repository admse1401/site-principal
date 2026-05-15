'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@/hooks';
import gsap from 'gsap';

const StatsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const stats = gsap.utils.toArray<HTMLElement>('.stat-number');
    
    stats.forEach((stat) => {
      const targetValue = parseInt(stat.getAttribute('data-count') || '0');
      
      gsap.fromTo(stat, 
        { innerText: 0 },
        {
          innerText: targetValue,
          duration: 2,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: stat,
            start: 'top 90%',
          },
          onUpdate: function() {
            stat.innerText = Math.ceil(Number(this.targets()[0].innerText)).toString();
          }
        }
      );
    });

    gsap.from('.stat-item', {
      scrollTrigger: {
        trigger: '.stats-grid',
        start: 'top 90%',
      },
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8
    });
  });

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon"><i className="fas fa-calendar-check"></i></div>
            <div className="stat-number" data-count="25">0</div>
            <div className="stat-label">Anos de Experiência</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon"><i className="fas fa-bus-alt"></i></div>
            <div className="stat-number" data-count="330">0</div>
            <div className="stat-label">Veículos Modernos</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon"><i className="fas fa-map-marked-alt"></i></div>
            <div className="stat-number" data-count="5">0</div>
            <div className="stat-label">Estados de Atuação</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon"><i className="fas fa-certificate"></i></div>
            <div className="stat-text">ISO</div>
            <div className="stat-label">9001:2015</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
