import { useEffect, useState } from 'react';
import {
  Recycle,
  Leaf,
  ShoppingBag,
  Cpu,
  ArrowRight,
  Clock,
  X,
} from 'lucide-react';

import NewsletterSection from '../components/NewsletterSection';
import '../styles/educacao.css';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://onrender.com'
)
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

interface LeituraItem {
  id: string;
  slug: string;
  titulo: string;
  tema?: string;
  categoria?: string;
  imagem?: string;
  descricao?: string;
  resumo?: string;
  tempoLeitura?: string;
  tempo_leitura?: string;
  conteudo: string[] | string;
}

const imagensPorSlug: Record<string, string> = {
  'separacao-de-residuos': 'separacao.webp',
  'reciclagem-diaria': 'reciclagem.webp',
  'consumo-consciente': 'consumo.webp',
  'residuos-especiais': 'eletronicos.webp',
  'residuos-e-drenagem-urbana': 'drenagem.webp',
  'compostagem-domestica': 'compostagem.webp',
  'os-5-rs-da-sustentabilidade': 'cinco-rs.webp',
};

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

const leiturasFallback: LeituraItem[] = [
  {
    id: 'separacao-de-residuos',
    slug: 'separacao-de-residuos',
    titulo: 'Separação de resíduos',
    tema: 'Separação de resíduos',
    imagem: 'separacao.webp',
    descricao:
      'Aprenda a separar os resíduos e identificar o destino correto de cada material.',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'Separar os resíduos em casa começa com uma divisão simples no dia a dia: orgânicos e rejeitos de um lado, e materiais recicláveis limpos e secos do outro.',
      'Papéis secos, plásticos (garrafas, potes e embalagens), metais (latas de alumínio e aço) e vidros vão para a coleta seletiva ou para pontos de entrega voluntária. Restos de comida, cascas e papel higiênico usado não devem ir para o saco de recicláveis.',
      'Quando o material chega limpo e seco às unidades de triagem e cooperativas, aumenta muito o aproveitamento e melhora as condições de trabalho de quem faz a reciclagem.',
    ],
  },
  {
    id: 'reciclagem-diaria',
    slug: 'reciclagem-diaria',
    titulo: 'Reciclagem diária',
    tema: 'Reciclagem diária',
    imagem: 'reciclagem.webp',
    descricao:
      'Descubra práticas de reciclagem e novas formas de reaproveitar os materiais.',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'A reciclagem diária funciona melhor quando vira parte da rotina sem complicação: ter um cesto exclusivo para recicláveis na cozinha ou na área de serviço já evita a mistura com resíduos úmidos.',
      'Passe uma água rápida em potes ou embalagens com restos de alimento, escorra bem e amasse garrafas PET e latinhas para ocupar menos espaço no saco e no transporte.',
      'Antes mesmo de descartar, vale pensar se o item pode ser reutilizado em casa, doado ou levado a um ecoponto específico.',
    ],
  },
  {
    id: 'consumo-consciente',
    slug: 'consumo-consciente',
    titulo: 'Consumo consciente',
    tema: 'Consumo consciente',
    imagem: 'consumo.webp',
    descricao:
      'Adote hábitos sustentáveis e reduza o desperdício de recursos no dia a dia.',
    tempoLeitura: '5 min de leitura',
    conteudo: [
      'Consumo consciente é perguntar antes de comprar se você realmente precisa daquele item, se ele pode ser consertado ou emprestado e qual será o destino dele quando perder a utilidade.',
      'Preferir refis, embalagens maiores quando fizer sentido e produtos duráveis reduz o volume de lixo gerado desde a origem.',
      'Planejar compras de mercado e refeições também diminui o desperdício de alimentos e economiza dinheiro no fim do mês.',
    ],
  },
  {
    id: 'residuos-especiais',
    slug: 'residuos-especiais',
    titulo: 'Resíduos especiais',
    tema: 'Resíduos especiais',
    imagem: 'eletronicos.webp',
    descricao:
      'Aprenda a descartar eletrônicos, pilhas, baterias e outros resíduos especiais.',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'Celulares antigos, cabos, carregadores, pilhas, baterias, óleo de cozinha usado e lâmpadas não devem ser jogados no lixo comum nem nos contêineres comuns.',
      'Esses materiais contêm substâncias que podem contaminar o solo e a água, além de metais que podem ser reaproveitados por logística reversa ou pontos de coleta adequados.',
      'Armazene o óleo usado em garrafa fechada e leve os resíduos especiais aos locais indicados na aba de Ecopontos.',
    ],
  },
  {
    id: 'residuos-e-drenagem-urbana',
    slug: 'residuos-e-drenagem-urbana',
    titulo: 'Resíduos e drenagem urbana',
    tema: 'Separação de resíduos',
    imagem: 'drenagem.webp',
    descricao:
      'Entenda como o descarte incorreto de resíduos afeta a drenagem urbana.',
    tempoLeitura: '5 min de leitura',
    conteudo: [
      'Quando sacolas de lixo, garrafas e embalagens são deixadas soltas na rua ou descartadas fora de hora, a chuva carrega esses materiais para bocas de lobo, galerias e arroios.',
      'O acúmulo de resíduos bloqueia a passagem da água e aumenta o risco de alagamentos em dias de chuva forte em áreas urbanas.',
      "Respeitar os dias e horários da coleta e nunca descartar resíduos em calçadas, terrenos ou cursos d'água é uma proteção direta para o bairro.",
    ],
  },
  {
    id: 'compostagem-domestica',
    slug: 'compostagem-domestica',
    titulo: 'Compostagem doméstica',
    tema: 'Reciclagem diária',
    imagem: 'compostagem.webp',
    descricao:
      'Aprenda a transformar resíduos orgânicos em adubo de forma simples.',
    tempoLeitura: '5 min de leitura',
    conteudo: [
      'Grande parte do que vai para o lixo doméstico é matéria orgânica, como cascas de frutas, verduras, borra de café e restos de poda.',
      'Com a compostagem — seja em composteira doméstica ou em iniciativas locais — esses resíduos se transformam em adubo natural, reduzindo o volume enviado a aterros e a emissão de gases de decomposição.',
      'Evite colocar carnes, laticínios, óleos em excesso e fezes de animais em composteiras caseiras simples para não gerar mau cheiro ou atrair pragas.',
    ],
  },
  {
    id: 'os-5-rs-da-sustentabilidade',
    slug: 'os-5-rs-da-sustentabilidade',
    titulo: 'Os 5 Rs da sustentabilidade',
    tema: 'Consumo consciente',
    imagem: 'cinco-rs.webp',
    descricao:
      'Conheça práticas sustentáveis para reduzir os impactos no meio ambiente.',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'Os 5 Rs — Repensar, Recusar, Reduzir, Reutilizar e Reciclar — formam uma ordem prática de prioridade para diminuir o impacto ambiental.',
      'Antes de reciclar, o ideal é repensar hábitos, recusar o que não é necessário e reduzir o excesso de embalagens e desperdícios.',
      'Reutilizar o que ainda serve e encaminhar corretamente para a reciclagem fecha o ciclo de forma responsável.',
    ],
  },
];
export default function EducacaoAmbiental() {
  const [leituras, setLeituras] = useState<LeituraItem[]>(leiturasFallback);
  const [leituraSelecionada, setLeituraSelecionada] =
    useState<LeituraItem | null>(null);

  useEffect(() => {
    async function carregarLeituras() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/artigos`);
        if (!response.ok) return;
        const data: LeituraItem[] = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setLeituras(data);
        }
      } catch {
        // Mantém fallback caso a API demore a responder
      }
    }

    carregarLeituras();
  }, []);

  function irParaLeituras() {
    document
      .getElementById('leituras-rapidas')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function obterParagrafos(conteudo: string[] | string): string[] {
    if (Array.isArray(conteudo)) return conteudo;
    if (typeof conteudo === 'string') {
      try {
        const parsed = JSON.parse(conteudo);
        if (Array.isArray(parsed)) return parsed;
      } catch {
        return conteudo.split('\n\n').filter(Boolean);
      }
    }
    return [];
  }

  return (
    <main className="educacao-page container">
      {/* BANNER PRINCIPAL */}
      <section className="educacao-banner">
        <div className="educacao-banner-content">
          <span className="educacao-label">EDUCAÇÃO AMBIENTAL</span>

          <h1>
            O futuro começa com
            <br />
            <em>as nossas escolhas.</em>
          </h1>

          <p>
            Aprenda a transformar pequenos hábitos em grandes mudanças para o
            meio ambiente.
          </p>
        </div>
      </section>

      {/* TEMAS DE EDUCAÇÃO AMBIENTAL */}
      <section className="educacao-section">
        <div className="educacao-section-heading">
          <h2>Aprenda a cuidar do meio ambiente.</h2>

          <p>
            Explore temas essenciais para reduzir impactos, descartar
            corretamente e construir uma cidade mais limpa e saudável.
          </p>
        </div>

        <div className="educacao-temas-grid">
          {temas.map((tema) => {
            const Icone = tema.icone;

            return (
              <article className="educacao-tema-card" key={tema.titulo}>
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
                    onClick={irParaLeituras}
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
      <section className="educacao-enchentes" id="enchentes">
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
            O descarte inadequado de resíduos pode obstruir bueiros, arroios e
            redes de drenagem, dificultando o escoamento da água da chuva e
            agravando os alagamentos urbanos.
          </p>

          <button
            type="button"
            className="educacao-outline-button"
            onClick={irParaLeituras}
          >
            Entenda essa relação
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* LEITURAS RÁPIDAS */}
      <section className="educacao-section" id="leituras-rapidas">
        <div className="educacao-section-heading">
          <span className="educacao-label">LEITURAS RÁPIDAS</span>

          <h2>Leituras rápidas e materiais educativos.</h2>
        </div>

        <div className="educacao-artigos-grid">
          {leituras.map((leitura) => {
            const imagemArquivo =
              leitura.imagem ||
              imagensPorSlug[leitura.slug] ||
              'separacao.webp';
            const textoResumo =
              leitura.descricao || leitura.resumo || '';
            const tempo =
              leitura.tempoLeitura ||
              leitura.tempo_leitura ||
              '4 min de leitura';

            return (
              <article
                className="educacao-artigo-card"
                key={leitura.id || leitura.slug}
              >
                <img
                  src={`/assets/educacao/${imagemArquivo}`}
                  alt={leitura.titulo}
                  loading="lazy"
                  className="educacao-artigo-image"
                />

                <div className="educacao-card-content">
                  <small
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#2d6a4f',
                      fontWeight: 600,
                      marginBottom: '6px',
                    }}
                  >
                    <Clock size={14} /> Leitura rápida · {tempo}
                  </small>

                  <h3>{leitura.titulo}</h3>

                  <p>{textoResumo}</p>

                  <button
                    type="button"
                    className="educacao-text-link"
                    onClick={() => setLeituraSelecionada(leitura)}
                  >
                    Ler leitura rápida
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* MODAL DA LEITURA RÁPIDA */}
      {leituraSelecionada && (
        <div
          className="educacao-modal-overlay"
          onClick={() => setLeituraSelecionada(null)}
        >
          <div
            className="educacao-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="leitura-modal-titulo"
            onClick={(event) => event.stopPropagation()}
            style={{ maxWidth: '640px', textAlign: 'left' }}
          >
            <button
              type="button"
              className="educacao-modal-close"
              aria-label="Fechar"
              onClick={() => setLeituraSelecionada(null)}
            >
              <X size={22} />
            </button>

            <span className="educacao-label">
              LEITURA RÁPIDA ·{' '}
              {leituraSelecionada.tempoLeitura ||
                leituraSelecionada.tempo_leitura ||
                '4 min de leitura'}
            </span>

            <h2 id="leitura-modal-titulo" style={{ marginTop: '8px' }}>
              {leituraSelecionada.titulo}
            </h2>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginTop: '14px',
              }}
            >
              {obterParagrafos(leituraSelecionada.conteudo).map(
                (paragrafo, idx) => (
                  <p key={idx}>{paragrafo}</p>
                )
              )}
            </div>

            <button
              type="button"
              className="educacao-button"
              style={{ marginTop: '20px' }}
              onClick={() => setLeituraSelecionada(null)}
            >
              Fechar leitura
            </button>
          </div>
        </div>
      )}

      {/* BOLETIM AMBIENTAL */}
      <NewsletterSection />
    </main>
  );
}
