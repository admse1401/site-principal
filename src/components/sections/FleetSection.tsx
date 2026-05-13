'use client';

import { useState } from 'react';
import FleetCard from '@/components/FleetCard';

export default function FleetSection() {
  const [activeTab, setActiveTab] = useState('onibus');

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
  };

  return (
    <section id="frota" className="fleet">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 data-text="Frota">Nossa Frota</h2>
          <p>Veículos modernos e bem mantidos para sua segurança</p>
        </div>

        <div className="fleet-tabs">
          <div className="fleet-tab-nav">
            <button
              className={`fleet-tab-btn ${activeTab === 'onibus' ? 'active' : ''}`}
              onClick={() => setActiveTab('onibus')}
            >
              Ônibus
            </button>
            <button
              className={`fleet-tab-btn ${activeTab === 'micro' ? 'active' : ''}`}
              onClick={() => setActiveTab('micro')}
            >
              Microônibus
            </button>
          </div>

          {Object.entries(fleetData).map(([key, vehicles]) => (
            <div
              key={key}
              className={`fleet-tab-pane ${activeTab === key ? 'active' : ''}`}
            >
              <div className="fleet-gallery">
                {vehicles.map((vehicle, idx) => (
                  <FleetCard key={idx} {...vehicle} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
