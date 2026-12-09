
import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowRight,
  MessageCircle,
  Mail,
  X,
  CheckCircle,
} from 'lucide-react';

import { Link } from 'react-router-dom';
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
  const [email, setEmail] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Integração com o backend futuramente.
    setModalAberto(true);
    setEmail('');
  }

  return (
    <main className="home">

      {/* BANNER PRINCIPAL */}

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


      {/* SOBRE O PROJETO */}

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


      {/* FUNCIONALIDADES */}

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


      {/* SUSTENTABILIDADE E ENCHENTES */}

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


      {/* BOLETIM AMBIENTAL */}

      <section
        id="newsletter"
        className="home-newsletter container"
      >

        <div className="newsletter-banner">

          <div className="newsletter-illustration">

            <img
              className="newsletter-image"
              src={`${assets}/envelope.svg`}
              alt="Envelope com folhas verdes"
            />

          </div>

          <div className="newsletter-content">

            <span className="section-label">
              BOLETIM AMBIENTAL
            </span>

            <h2>
              Cultive novos <em>conhecimentos.</em>
            </h2>

            <p>
              Receba notícias, dicas e atualizações
              sobre sustentabilidade em Porto Alegre
              diretamente no seu e-mail.
            </p>

            <form
              className="newsletter-form"
              onSubmit={handleNewsletter}
            >

              <div className="newsletter-input">

                <Mail size={18} />

                <input
                  type="email"
                  placeholder="Seu endereço de e-mail"
                  aria-label="Seu endereço de e-mail"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                />

              </div>

              <button
                type="submit"
                className="home-button"
              >
                Quero receber novidades
                <ArrowRight size={20} />
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* MODAL DA NEWSLETTER */}

      {modalAberto && (

        <div
          className="newsletter-overlay"
          onClick={() => setModalAberto(false)}
        >

          <div
            className="newsletter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="modal-close"
              aria-label="Fechar"
              onClick={() => setModalAberto(false)}
            >
              <X size={24} />
            </button>

            <CheckCircle size={56} />

            <h2 id="newsletter-modal-title">
              Obrigada por cultivar essa ideia!
            </h2>

            <p>
              Estamos preparando novidades para
              construir uma cidade mais sustentável.
            </p>

            <small>
              Demonstração — inscrição ainda não integrada.
            </small>

            <button
              className="home-button"
              onClick={() => setModalAberto(false)}
            >
              Continuar explorando
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

      )}

    </main>
  );
}
