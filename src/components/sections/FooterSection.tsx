'use client';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src="/images/logo-white.png" alt="Aliança Tur Logo" style={{ height: '50px' }} />
              <p>Há 25 anos conectando pessoas com confiança e profissionalismo.</p>
            </div>

            <div className="footer-links">
              <h4>Links Rápidos</h4>
              <ul>
                <li>
                  <a href="#home">Início</a>
                </li>
                <li>
                  <a href="#sobre">Sobre</a>
                </li>
                <li>
                  <a href="#servicos">Serviços</a>
                </li>
                <li>
                  <a href="#frota">Frota</a>
                </li>
                <li>
                  <a href="#contato">Contato</a>
                </li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Serviços</h4>
              <ul>
                <li>
                  <a href="#">Transporte Corporativo</a>
                </li>
                <li>
                  <a href="#">Fretamento</a>
                </li>
                <li>
                  <a href="#">Eventos</a>
                </li>
                <li>
                  <a href="#">Turismo</a>
                </li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contato</h4>
              <p>
                <i className="fas fa-phone"></i>
                +55 (79) 3211-1234
              </p>
              <p>
                <i className="fas fa-envelope"></i>
                contato@aliancatur.com.br
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i>
                Aracaju, SE - Brasil
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Aliança Tur. Todos os direitos reservados.</p>
            <div className="footer-certifications">
              <span>Certificado ISO 9001:2015</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
