
import { useState } from 'react';
import {
  Search,
  CalendarSearch,
  Recycle,
  Trash2,
  Container,
  ArrowRight,
  TriangleAlert,
} from 'lucide-react';

import '../styles/coleta.css';

const tiposColeta = [
  {
    titulo: 'Coleta seletiva',
    descricao:
      'Recolhimento de materiais recicláveis, como papel, plástico, metal e vidro.',
    icone: Recycle,
  },
  {
    titulo: 'Coleta domiciliar',
    descricao:
      'Recolhimento de resíduos orgânicos e rejeitos gerados nas residências.',
    icone: Trash2,
  },
  {
    titulo: 'Coleta automatizada',
    descricao:
      'Recolhimento de resíduos por meio de contêineres instalados em vias públicas.',
    icone: Container,
  },
];

const bairros = [
  'Azenha',
  'Bom Fim',
  'Centro Histórico',
  'Cidade Baixa',
  'Cristal',
  'Floresta',
  'Menino Deus',
  'Moinhos de Vento',
  'Partenon',
  'Petrópolis',
  'Restinga',
  'Santana',
  'Tristeza',
];

const indicadores = [
  {
    valor: '1.650 t',
    descricao: 'Resíduos gerados por dia',
    icone: Trash2,
  },
  {
    valor: '69 t',
    descricao: 'Recicláveis recolhidos por dia',
    icone: Recycle,
  },
  {
    valor: '408 t',
    descricao: 'Recicláveis descartados incorretamente por dia',
    icone: TriangleAlert,
  },
];

const volumes = [
  { nome: 'Gerados', valor: 1650 },
  { nome: 'Domiciliar', valor: 1200 },
  { nome: 'Seletiva', valor: 69 },
];

export default function Coleta() {
  const [bairro, setBairro] = useState('');
  const [tipo, setTipo] = useState('');
  const [consultado, setConsultado] = useState(false);

  function consultarColeta(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setConsultado(true);
  }

  function selecionarTipo(titulo: string) {
    setTipo(titulo);
    setConsultado(false);

    document
      .getElementById('consulta-coleta')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <main className="coleta-page container">

      {/* BANNER PRINCIPAL */}

      <section className="coleta-banner">
        <div className="coleta-banner-content">
          <span className="coleta-label">
            COLETA DE RESÍDUOS
          </span>

          <h1>
            Saiba quando e como
            <br />
            <em>descartar seus resíduos.</em>
          </h1>

          <p>
            Consulte os dias, horários e tipos de coleta
            disponíveis no seu bairro e contribua para uma
            Porto Alegre mais sustentável.
          </p>
        </div>
      </section>


      {/* CONSULTA DE COLETA */}

      <section
        className="coleta-section"
        id="consulta-coleta"
      >
        <div className="coleta-section-heading">
          <h2>Consulte a coleta no seu bairro</h2>

          <p>
            Descubra os dias e horários de coleta de
            resíduos na sua região.
          </p>
        </div>

        <form
          className="coleta-form"
          onSubmit={consultarColeta}
        >
          <div className="coleta-field">
            <label htmlFor="bairro">Bairro</label>

            <select
              id="bairro"
              value={bairro}
              required
              onChange={(event) => {
                setBairro(event.target.value);
                setConsultado(false);
              }}
            >
              <option value="">
                Selecione o bairro
              </option>

              {bairros.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="coleta-field">
            <label htmlFor="tipo-coleta">
              Tipo de coleta
            </label>

            <select
              id="tipo-coleta"
              value={tipo}
              onChange={(event) => {
                setTipo(event.target.value);
                setConsultado(false);
              }}
            >
              <option value="">Todos os tipos</option>

              {tiposColeta.map((item) => (
                <option
                  key={item.titulo}
                  value={item.titulo}
                >
                  {item.titulo}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="coleta-button"
          >
            <Search size={19} />
            Consultar coleta
          </button>
        </form>


        {/* RESULTADOS */}

        <div className="coleta-results">
          <h3>Resultados da consulta</h3>

          <div
            className="coleta-empty-state"
            aria-live="polite"
          >
            <div className="coleta-empty-icon">
              <CalendarSearch size={32} />
            </div>

            {consultado ? (
              <>
                <h4>Consulta selecionada</h4>

                <p>
                  {bairro} — {tipo || 'Todos os tipos'}
                </p>

                <p>
                  Os horários estarão disponíveis após
                  a integração com a base de dados.
                </p>
              </>
            ) : (
              <>
                <h4>Consulte os horários de coleta</h4>

                <p>
                  Selecione o seu bairro e o tipo de coleta
                  para descobrir os dias e horários
                  disponíveis.
                </p>
              </>
            )}
          </div>
        </div>
      </section>


      {/* TIPOS DE COLETA */}

      <section className="coleta-section">
        <div className="coleta-section-heading">
          <h2>Conheça os tipos de coleta</h2>

          <p>
            Entenda como funciona cada modalidade e
            descarte seus resíduos corretamente.
          </p>
        </div>

        <div className="coleta-types-grid">
          {tiposColeta.map((item) => {
            const Icone = item.icone;

            return (
              <article
                className="coleta-type-card"
                key={item.titulo}
              >
                <div className="coleta-card-icon">
                  <Icone size={28} />
                </div>

                <h3>{item.titulo}</h3>

                <p>{item.descricao}</p>

                <button
                  type="button"
                  className="coleta-text-link"
                  onClick={() =>
                    selecionarTipo(item.titulo)
                  }
                >
                  Saiba mais
                  <ArrowRight size={16} />
                </button>
              </article>
            );
          })}
        </div>
      </section>


      {/* INDICADORES DA EDA */}

      <section className="coleta-section">
        <div className="coleta-section-heading">
          <h2>A coleta em Porto Alegre em números</h2>

          <p>
            Explore os dados da coleta de resíduos e
            conheça a realidade da nossa cidade.
          </p>
        </div>

        <div className="coleta-stats-grid">
          {indicadores.map((item) => {
            const Icone = item.icone;

            return (
              <article
                className="coleta-stat-card"
                key={item.descricao}
              >
                <Icone size={25} />

                <strong>{item.valor}</strong>

                <p>{item.descricao}</p>
              </article>
            );
          })}
        </div>

        <p className="coleta-source">
          Fonte: EDA RECYCL.AI — DMLU, Prefeitura de
          Porto Alegre e SNIS/SINIR. Valores aproximados.
        </p>


        {/* GRÁFICOS */}

        <div className="coleta-charts-grid">

          {/* GRÁFICO DE BARRAS */}

          <article className="coleta-chart-card">
            <h3>Volume diário de resíduos</h3>
            <p>Toneladas por dia</p>

            <div
              className="coleta-bar-chart"
              role="img"
              aria-label="Gerados: 1650 toneladas. Domiciliar: 1200 toneladas. Seletiva: 69 toneladas."
            >
              <div className="coleta-chart-axis">
                <span>2000</span>
                <span>1600</span>
                <span>1200</span>
                <span>800</span>
                <span>400</span>
                <span>0</span>
              </div>

              <div className="coleta-chart-plot">
                <div className="coleta-grid-lines" />

                {volumes.map((item) => (
                  <div
                    className="coleta-bar-column"
                    key={item.nome}
                  >
                    <div
                      className="coleta-bar"
                      style={{
                        height: `${(item.valor / 2000) * 100}%`,
                      }}
                    >
                      <span>
                        {item.valor.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <small>{item.nome}</small>
                  </div>
                ))}
              </div>
            </div>
          </article>


          {/* GRÁFICO DE ROSCA */}

          <article className="coleta-chart-card">
            <h3>Aproveitamento dos recicláveis</h3>

            <p>Potencial diário de reciclagem</p>

            <div
              className="coleta-donut-wrapper"
              role="img"
              aria-label="14,5% recolhidos e 85,5% descartados incorretamente."
            >
              <div className="coleta-donut">
                <div className="coleta-donut-center">
                  <strong>14,5%</strong>
                  <span>Recolhidos</span>
                </div>
              </div>
            </div>

            <div className="coleta-chart-legend">
              <span>
                <i className="legend-recolhidos" />
                Recolhidos
              </span>

              <span>
                <i className="legend-descartados" />
                Descartados
              </span>
            </div>
          </article>
        </div>
      </section>


      {/* BANNER DE CONSCIENTIZAÇÃO */}

      <section className="coleta-awareness">
        <div className="coleta-awareness-content">
          <h2>
            Pequenas atitudes,
            <br />
            grandes transformações.
          </h2>

          <p>
            Separe seus resíduos corretamente e contribua
            para uma Porto Alegre mais limpa e sustentável.
          </p>

          <a
            href="/educacao-ambiental"
            className="coleta-button"
          >
            Aprenda a reciclar
            <ArrowRight size={18} />
          </a>
        </div>

        <img
          src="/assets/coleta/caixa-reciclaveis.webp"
          alt="Caixa com materiais recicláveis e folhas verdes"
          className="coleta-awareness-image"
        />
      </section>

    </main>
  );
}
