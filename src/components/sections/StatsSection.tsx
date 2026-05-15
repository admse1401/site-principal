import React from 'react';
import CountUp from 'react-countup';

const StatsSection = () => {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">

          <div
            className="stat-item"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="stat-icon">
              <i className="fas fa-calendar-check"></i>
            </div>

            <div className="stat-number">
              <CountUp
                end={25}
                duration={2}
                enableScrollSpy
                scrollSpyOnce
              />
            </div>

            <div className="stat-label">
              Anos de Experiência
            </div>
          </div>

          <div
            className="stat-item"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="stat-icon">
              <i className="fas fa-bus-alt"></i>
            </div>

            <div className="stat-number">
              <CountUp
                end={330}
                duration={2}
                enableScrollSpy
                scrollSpyOnce
              />
            </div>

            <div className="stat-label">
              Veículos Modernos
            </div>
          </div>

          <div
            className="stat-item"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="stat-icon">
              <i className="fas fa-map-marked-alt"></i>
            </div>

            <div className="stat-number">
              <CountUp
                end={5}
                duration={2}
                enableScrollSpy
                scrollSpyOnce
              />
            </div>

            <div className="stat-label">
              Estados de Atuação
            </div>
          </div>

          <div
            className="stat-item"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="stat-icon">
              <i className="fas fa-certificate"></i>
            </div>

            <div className="stat-text">
              ISO
            </div>

            <div className="stat-label">
              9001:2015
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatsSection;