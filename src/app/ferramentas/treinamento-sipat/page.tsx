'use client';

export default function TreinamentoSipatPage() {
  return (
    <div>
      <h1>Treinamento SIPAT</h1>
      <p>Módulos de treinamento de Saúde e Segurança do Trabalho</p>
      <section className="sipat-modules">
        <div className="module">
          <h3>Módulo 1</h3>
          <video width="320" height="240" controls>
            <source src="/videos/sipat/modulo1.mp4" type="video/mp4" />
            Seu navegador não suporta o elemento de vídeo.
          </video>
        </div>
      </section>
    </div>
  );
}
