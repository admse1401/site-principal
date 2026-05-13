'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: enviar dados do formulário
    console.log('Form submitted:', formData);
    alert('Obrigado! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
  };

  return (
    <section id="contato" className="contact">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 data-text="Contato">Entre em Contato</h2>
          <p>Estamos prontos para atender suas necessidades</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-right">
            <h2>Informações de Contato</h2>

            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Telefone</h4>
                  <p>+55 (79) 3211-1234</p>
                  <p>+55 (79) 3211-5678</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>E-mail</h4>
                  <p>contato@aliancatur.com.br</p>
                  <p>suporte@aliancatur.com.br</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Endereço</h4>
                  <p>Aracaju, Sergipe</p>
                  <p>Brasil</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-clock"></i>
                <div>
                  <h4>Horário de Atendimento</h4>
                  <p>Segunda a Sexta: 08:00 - 18:00</p>
                  <p>Sábado: 08:00 - 12:00</p>
                </div>
              </div>
            </div>

            <div className="contact-social">
              <h4>Redes Sociais</h4>
              <div className="social-icons">
                <a href="#" title="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" title="WhatsApp">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" title="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form" data-aos="fade-left">
            <div className="form-container">
              <h3>Solicitar Cotação</h3>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <div className="focus-border"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <div className="focus-border"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <div className="focus-border"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="company">Empresa</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                  />
                  <div className="focus-border"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                  <div className="focus-border"></div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Enviar Cotação
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
