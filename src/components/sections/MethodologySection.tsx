import React from 'react';

export default function MethodologySection() {
  return (
    <section id="metodologia" className="methodology">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2>Metodologia e Qualidade</h2>
          <p>Processos estruturados para garantir excelência operacional</p>
        </div>
        <div className="methodology-content">
          <div className="methodology-grid">
            <div className="methodology-card" data-aos="fade-up" data-aos-delay="100">
              <div className="methodology-icon"><i className="fas fa-tasks"></i></div>
              <h3>Metodologia 5S e 5W2H</h3>
              <p>Implementação contínua para garantir organização e eficiência operacional.</p>
              <div className="methodology-hover">
                <div className="methodology-hover-content">
                  <ul>
                    <li><strong>5S:</strong> Seiri, Seiton, Seiso, Seiketsu, Shitsuke</li>
                    <li><strong>5W2H:</strong> What, Why, Where, When, Who, How, How much</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Adicionar os cards de PDCA, ISO e Compliance seguindo a mesma estrutura */}
          </div>
        </div>
      </div>
    </section>
  );
}