'use client';

import ServiceCard from '@/components/ServiceCard';

export default function ServicesSection() {
  const services = [
    {
      icon: 'fas fa-briefcase',
      title: 'Transporte Corporativo',
      description: 'Soluções completas de transporte para sua empresa',
      details: [
        'Ônibus executivos premium',
        'Motoristas profissionais e treinados',
        'Roteiros personalizados',
        'GPS em tempo real',
      ],
    },
    {
      icon: 'fas fa-calendar-alt',
      title: 'Eventos e Fretamento',
      description: 'Transporte seguro para seus eventos especiais',
      details: [
        'Viagens turísticas',
        'Transporte de delegações',
        'Roteiros customizados',
        'Equipes dedicadas',
      ],
    },
    {
      icon: 'fas fa-tools',
      title: 'Manutenção e Suporte',
      description: 'Frota sempre pronta e disponível',
      details: [
        'Manutenção preventiva',
        'Suporte técnico 24/7',
        'Rastreamento veicular',
        'Assistência mecânica',
      ],
    },
  ];

  return (
    <section id="servicos" className="services">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 data-text="Serviços">Nossos Serviços</h2>
          <p>Soluções completas de transporte para sua empresa</p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
