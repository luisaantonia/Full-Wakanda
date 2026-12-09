import {
  Recycle,
  Leaf,
  ShoppingBag,
  Cpu,
  ArrowRight,
} from 'lucide-react';

import NewsletterSection from '../components/NewsletterSection';
import '../styles/educacao.css';

const temas = [
  {
    titulo: 'Separação de resíduos',
    imagem: 'separacao.webp',
    icone: Recycle,
    descricao:
      'Aprenda a separar os resíduos e identificar o destino correto de cada material.',
  },
  {
    titulo: 'Reciclagem diária',
    imagem: 'reciclagem.webp',
    icone: Leaf,
    descricao:
      'Descubra práticas de reciclagem e novas formas de reaproveitar os materiais.',
  },
  {
    titulo: 'Consumo consciente',
    imagem: 'consumo.webp',
    icone: ShoppingBag,
    descricao:
      'Adote hábitos sustentáveis e reduza o desperdício de recursos no dia a dia.',
  },
  {
    titulo: 'Resíduos especiais',
    imagem: 'eletronicos.webp',
    icone: Cpu,
    descricao:
      'Aprenda a descartar eletrônicos, pilhas, baterias e outros resíduos especiais.',
  },
];

const artigos = [
  {
    titulo: 'Resíduos e drenagem urbana',
    imagem: 'drenagem.webp',
    descricao:
      'Entenda como o descarte incorreto de resíduos afeta a drenagem urbana.',
  },
  {
    titulo: 'Compostagem doméstica',
    imagem: 'compostagem.webp',
    descricao:
      'Aprenda a transformar resíduos orgânicos em adubo de forma simples.',
  },
  {
    titulo: 'Os 5 Rs da sustentabilidade',
    imagem: 'cinco-rs.webp',
    descricao:
      'Conheça práticas sustentáveis para reduzir os impactos no meio ambiente.',
  },
];

export default function EducacaoAmbiental() {
  function irParaArtigos() {
    document
      .getElementById('artigos-educativos')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <main className="educacao-page container">
      {/* BANNER PRINCIPAL */}
      <section className="educacao-banner">
        <div className="educacao-banner-content">
          <span className="educacao-label">
            EDUCAÇÃO AMBIENTAL
          </span>

          <h1>
            O futuro começa com
            <br />
            <em>as nossas escolhas.</em>
          </h1>

          <p>
            Aprenda a transformar pequenos hábitos
            em grandes mudanças para o meio ambiente.
          </p>
        </div>
      </section>

      {/* TEMAS DE EDUCAÇÃO AMBIENTAL */}
      <section className="educacao-section">
        <div className="educacao-section-heading">
          <h2>
            Aprenda a cuidar do meio ambiente.
          </h2>

          <p>
            Explore temas essenciais para reduzir
            impactos, descartar corretamente e
            construir uma cidade mais limpa e saudável.
          </p>
        </div>

        <div className="educacao-temas-grid">
          {temas.map((tema) => {
            const Icone = tema.icone;

            return (
              <article
                className="educacao-tema-card"
                key={tema.titulo}
              >
                <img
                  src={`/assets/educacao/${tema.imagem}`}
                  alt={tema.titulo}
                  loading="lazy"
                  className="educacao-card-image"
                />

                <div className="educacao-card-content">
                  <h3>
                    <Icone size={21} />
                    {tema.titulo}
                  </h3>

                  <p>{tema.descricao}</p>

                  <button
                    type="button"
                    className="educacao-text-link"
                    onClick={irParaArtigos}
                  >
                    Saiba mais
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SUSTENTABILIDADE E ENCHENTES */}
      <section className="educacao-enchentes">
        <div className="educacao-enchentes-content">
          <span className="educacao-label">
            SUSTENTABILIDADE E ENCHENTES
          </span>

          <h2>
            O descarte correto também
            <br />
            protege a <em>nossa cidade.</em>
          </h2>

          <p>
            O descarte inadequado de resíduos pode
            obstruir bueiros, arroios e redes de
            drenagem, dificultando o escoamento
            da água da chuva e agravando os
            alagamentos urbanos.
          </p>

          <button
            type="button"
            className="educacao-outline-button"
            onClick={irParaArtigos}
          >
            Entenda essa relação
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ARTIGOS E MATERIAIS EDUCATIVOS */}
      <section
        className="educacao-section"
        id="artigos-educativos"
      >
        <div className="educacao-section-heading">
          <span className="educacao-label">
            CONTEÚDOS EM DESTAQUE
          </span>

          <h2>
            Artigos e materiais educativos.
          </h2>
        </div>

        <div className="educacao-artigos-grid">
          {artigos.map((artigo) => (
            <article
              className="educacao-artigo-card"
              key={artigo.titulo}
            >
              <img
                src={`/assets/educacao/${artigo.imagem}`}
                alt={artigo.titulo}
                loading="lazy"
                className="educacao-artigo-image"
              />

              <div className="educacao-card-content">
                <h3>{artigo.titulo}</h3>

                <p>{artigo.descricao}</p>

                <span className="educacao-text-link">
                  Ler artigo
                  <ArrowRight size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOLETIM AMBIENTAL */}
      <NewsletterSection />
    </main>
  );
}