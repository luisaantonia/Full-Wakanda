import {
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import NewsletterSection from '../components/NewsletterSection';
import '../styles/home.css';

const assets = '/assets/home';

const funcionalidades = [
  {
    titulo: 'Assistente inteligente',
    descricao: 'Tire suas dúvidas sobre descarte e reciclagem.',
    imagem: 'assistente.svg',
    caminho: '/assistente',
  },
  {
    titulo: 'Pontos de descarte',
    descricao: 'Encontre ecopontos adequados para seus resíduos.',
    imagem: 'mapa.svg',
    caminho: '/ecopontos',
  },
  {
    titulo: 'Coleta de resíduos',
    descricao: 'Consulte dias, horários e regiões da coleta.',
    imagem: 'caminhao.svg',
    caminho: '/coleta',
  },
  {
    titulo: 'Educação Ambiental',
    descricao: 'Aprenda práticas sustentáveis para seu dia a dia.',
    imagem: 'livro.svg',
    caminho: '/educacao-ambiental',
  },
];

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div className="hero-background" />

        <div className="hero-container">
          <div className="hero-content">
            <span className="section-label">
              PORTO ALEGRE MAIS SUSTENTÁVEL
            </span>

            <h1>
              Pequenas atitudes,
              <br />
              <em>grandes transformações.</em>
            </h1>

            <p>
              Descubra como descartar seus resíduos
              corretamente e ajude a construir uma
              cidade mais limpa, segura e resiliente.
            </p>

            <Link
              to="/assistente"
              className="home-button"
            >
              <MessageCircle size={20} />
              Converse com Recy
            </Link>
          </div>

          <div className="hero-mascot">
            <div className="mascot-light" />

            <img
              className="hero-recy"
              src="/assets/brand/recy-1.svg"
              alt="Recy, mascote do RECYCL.AI"
            />
          </div>
        </div>

        <svg
          className="hero-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 100 C200 0 340 0 560 65
               S850 125 1050 65
               S1300 0 1440 60
               V120 H0 Z"
          />
        </svg>
      </section>

      <section
        id="sobre"
        className="home-about container"
      >
        <div className="about-images">
          <img
            className="about-image-primary"
            src={`${assets}/sobre-1.svg`}
            alt="Usina do Gasômetro em Porto Alegre"
          />

          <img
            className="about-image-secondary"
            src={`${assets}/sobre-2.svg`}
            alt="Orla de Porto Alegre"
          />
        </div>

        <div className="about-content">
          <span className="section-label">
            SOBRE O PROJETO
          </span>

          <h2>
            Um futuro mais <em>verde</em>
            <br />
            começa por você.
          </h2>

          <p>
            O RECYCL.AI une inteligência artificial,
            dados públicos e educação ambiental para
            facilitar o descarte correto de resíduos
            e fortalecer uma Porto Alegre mais
            sustentável.
          </p>

          <a
            href="#funcionalidades"
            className="home-text-link"
          >
            Conheça o projeto
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <section
        id="funcionalidades"
        className="home-features container"
      >
        <div className="features-heading">
          <span className="section-label heading-lines">
            EXPLORE E TRANSFORME SEUS HÁBITOS
          </span>

          <h2>Como podemos te ajudar?</h2>
        </div>

        <div className="features-grid">
          {funcionalidades.map((item) => (
            <Link
              key={item.titulo}
              to={item.caminho}
              className="feature-card"
            >
              <img
                src={`${assets}/${item.imagem}`}
                alt=""
              />

              <h3>{item.titulo}</h3>

              <p>{item.descricao}</p>

              <ArrowRight
                className="feature-arrow"
                size={22}
              />
            </Link>
          ))}
        </div>
      </section>

      <section
        id="sustentabilidade"
        className="home-sustainability"
      >
        <div className="sustainability-banner">
          <svg
            className="sustainability-wave-top"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 H1440 V35
                 C1250 110 1150 40 950 12
                 S650 35 470 70
                 S170 110 0 0 Z"
            />
          </svg>

          <div className="sustainability-content">
            <span className="section-label">
              SUSTENTABILIDADE E CONSCIENTIZAÇÃO
            </span>

            <h2>
              Cuidar da cidade é proteger
              <br />
              o nosso futuro.
            </h2>

            <p>
              As enchentes em Porto Alegre reforçam
              a importância do cuidado ambiental.
              O descarte correto de resíduos contribui
              para uma cidade mais resiliente e
              sustentável.
            </p>

            <Link
              to="/educacao-ambiental#enchentes"
              className="home-button sustainability-button"
            >
              Entenda essa relação
            </Link>
          </div>

          <svg
            className="sustainability-wave-bottom"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 95 C200 20 350 20 550 65
                 S850 110 1050 65
                 S1300 20 1440 65
                 V100 H0 Z"
            />
          </svg>
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
