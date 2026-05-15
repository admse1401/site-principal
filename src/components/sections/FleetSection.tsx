'use client';

import { useState, useRef, useEffect } from 'react';
import FleetCard from '@/components/FleetCard';
import gsap from 'gsap';
import { useGSAP } from '@/hooks';

export default function FleetSection() {
  const [activeTab, setActiveTab] = useState('onibus');
  const galleryRef = useRef<HTMLDivElement>(null);

  const fleetData = {
    onibus: [
      {
        title: 'Ônibus Executivo Premium',
        image: '/images/fleet-bus-1.jpg',
        features: ['Ar condicionado', 'WiFi', 'Poltronas reclináveis', 'Videomonitor'],
      },
      {
        title: 'Ônibus Comfort',
        image: '/images/fleet-bus-1.jpg',
        features: ['Acabamento interno', 'Suspensão pneumática', 'Climatização individual'],
      },
    ],
    micro: [
      {
        title: 'Microônibus 30 Lugares',
        image: '/images/fleet-bus-1.jpg',
        features: ['Ideal para grupos', 'Espaço para bagagem', 'Ar condicionado'],
      },
    ],
    vans: [
      {
        title: 'Van Executiva',
        image: '/images/fleet-bus-1.jpg',
        features: ['15 Lugares', 'Ar condicionado', 'Som ambiente'],
      }
    ]
  };

  useGSAP(() => {
    gsap.from('.fleet-tab-btn', {
      scrollTrigger: {
        trigger: '.fleet-tab-nav',
        start: 'top 90%',
      },
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5
    });
  });

  useEffect(() => {
    if (galleryRef.current) {
      gsap.fromTo(galleryRef.current.children, 
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  }, [activeTab]);

  return (
    <section id="frota" className="fleet">
      <div className="container">
        <div className="section-header">
          <h2 data-text="Frota">Nossa Frota</h2>
          <p>Veículos modernos e bem mantidos para sua segurança</p>
        </div>

        <div className="fleet-tabs">
          <div className="fleet-tab-nav">
            <button
              className={`fleet-tab-btn ${activeTab === 'onibus' ? 'active' : ''}`}
              onClick={() => setActiveTab('onibus')}
            >
              Ônibus Executivos
            </button>
            <button
              className={`fleet-tab-btn ${activeTab === 'micro' ? 'active' : ''}`}
              onClick={() => setActiveTab('micro')}
            >
              Micro-ônibus
            </button>
            <button
              className={`fleet-tab-btn ${activeTab === 'vans' ? 'active' : ''}`}
              onClick={() => setActiveTab('vans')}
            >
              Vans
            </button>
          </div>

          <div className="fleet-tab-content">
            {Object.entries(fleetData).map(([key, vehicles]) => (
              <div
                key={key}
                className={`fleet-tab-pane ${activeTab === key ? 'active' : ''}`}
              >
                {activeTab === key && (
                  <div className="fleet-gallery" ref={galleryRef}>
                    {vehicles.map((vehicle, idx) => (
                      <FleetCard key={idx} {...vehicle} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
