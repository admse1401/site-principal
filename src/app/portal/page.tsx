'use client';

import Header from '@/components/Header';
import FooterSection from '@/components/sections/FooterSection';

export default function PortalPage() {
  return (
    <>
      <Header />
      <main>
        <section className="portal-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '100px' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                Portal do Colaborador
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--gray-color)', marginBottom: '2rem' }}>
                Em breve
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--gray-color)', marginBottom: '3rem', lineHeight: '1.8' }}>
                Estamos preparando uma experiência exclusiva para nossos colaboradores. Em breve você terá acesso a ferramentas e recursos especiais.
              </p>
              <a href="/" className="btn btn-primary" style={{ padding: '12px 30px', display: 'inline-block' }}>
                Voltar para Home
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
