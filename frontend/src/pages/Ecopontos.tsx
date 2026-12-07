
import { useState } from 'react';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Clock,
  PackageCheck,
  Recycle,
  ArrowRight,
} from 'lucide-react';

import {
  MapContainer,
  TileLayer,
  ZoomControl,
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import '../styles/ecopontos.css';

const assets = '/assets/ecopontos';

const categorias = [
  {
    titulo: 'Volumosos',
    imagem: 'volumosos.webp',
    descricao: 'Móveis, colchões, sofás e objetos de grande porte.',
  },
  {
    titulo: 'Eletrônicos',
    imagem: 'eletronicos.webp',
    descricao: 'Computadores, celulares e equipamentos eletrônicos.',
  },
  {
    titulo: 'Óleo de cozinha',
    imagem: 'oleo.webp',
    descricao: 'Óleo de cozinha usado, armazenado em recipientes fechados.',
  },
  {
    titulo: 'Resíduos da construção',
    imagem: 'construcao.webp',
    descricao: 'Entulhos e materiais provenientes de pequenas reformas.',
  },
  {
    titulo: 'Plásticos',
    imagem: 'plasticos.webp',
    descricao: 'Embalagens, garrafas e outros materiais plásticos.',
  },
];

const bairros = [
  'Centro Histórico',
  'Cidade Baixa',
  'Bom Fim',
  'Menino Deus',
  'Restinga',
  'Partenon',
  'Tristeza',
  'Sarandi',
  'Lomba do Pinheiro',
  'Rubem Berta',
];

const orientacoes = [
  {
    icone: Recycle,
    titulo: 'Separe os resíduos',
    descricao: 'Organize os materiais por categoria antes de realizar o descarte.',
  },
  {
    icone: Clock,
    titulo: 'Confira os horários',
    descricao: 'Verifique os dias e horários de funcionamento do ecoponto.',
  },
  {
    icone: PackageCheck,
    titulo: 'Consulte os materiais',
    descricao: 'Confirme quais tipos de resíduos são aceitos no local escolhido.',
  },
];

export default function Ecopontos() {
  const [bairro, setBairro] = useState('');
  const [residuo, setResiduo] = useState('');
  const [buscou, setBuscou] = useState(false);

  function buscarEcopontos() {
    // Futuramente: consultar a API do backend.
    setBuscou(true);
  }

  function limparFiltros() {
    setBairro('');
    setResiduo('');
    setBuscou(false);
  }

  function selecionarCategoria(categoria: string) {
    setResiduo(categoria);
    setBuscou(false);

    document
      .getElementById('buscar-ecopontos')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <main className="ecopontos-page">

      {/* BANNER PRINCIPAL */}
      <section className="container ecopontos-hero">
        <div className="ecopontos-banner">
          <div className="ecopontos-banner-content">

            <span className="section-label">
              DESCARTE CONSCIENTE
            </span>

            <h1>
              Encontre o destino certo
              <br />
              <em>para seus resíduos.</em>
            </h1>

            <p>
              Localize ecopontos e descubra onde
              descartar seus resíduos corretamente
              em Porto Alegre.
            </p>

          </div>
        </div>
      </section>

      {/* BUSCA E MAPA */}
      <section
        id="buscar-ecopontos"
        className="container ecopontos-search"
      >
        <h2>Encontre um ecoponto</h2>

        <p className="ecopontos-description">
          Utilize os filtros para encontrar pontos
          de descarte adequados às suas necessidades.
        </p>

        <div className="ecopontos-layout">

          {/* FILTROS */}
          <aside className="ecopontos-filters">

            <div className="filter-heading">
              <SlidersHorizontal size={20} />
              <h3>Filtros</h3>
            </div>

            <div className="filter-field">
              <label htmlFor="bairro">Bairro</label>

              <select
                id="bairro"
                value={bairro}
                onChange={(event) => {
                  setBairro(event.target.value);
                  setBuscou(false);
                }}
              >
                <option value="">
                  Todos os bairros
                </option>

                {bairros.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="residuo">
                Tipo de resíduo
              </label>

              <select
                id="residuo"
                value={residuo}
                onChange={(event) => {
                  setResiduo(event.target.value);
                  setBuscou(false);
                }}
              >
                <option value="">
                  Todos os resíduos
                </option>

                {categorias.map((item) => (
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
              className="ecopontos-button"
              onClick={buscarEcopontos}
            >
              <Search size={18} />
              Buscar ecopontos
            </button>

            <button
              className="clear-filters"
              onClick={limparFiltros}
            >
              Limpar filtros
            </button>

          </aside>

          {/* MAPA INTERATIVO */}
          <div className="ecopontos-map">

            <MapContainer
              center={[-30.0346, -51.2177]}
              zoom={12}
              zoomControl={false}
              scrollWheelZoom={false}
              className="leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <ZoomControl position="topright" />

            </MapContainer>

          </div>

          {/* RESULTADOS */}
          <aside className="ecopontos-results">

            <h3>Resultados</h3>

            <div
              className="results-empty"
              aria-live="polite"
            >
              <div className="results-icon">
                <MapPin size={32} />
              </div>

              <h4>
                {buscou
                  ? 'Consulta indisponível'
                  : 'Encontre um ecoponto'}
              </h4>

              <p>
                {buscou
                  ? 'A consulta estará disponível após a integração com a base de dados.'
                  : 'Selecione os filtros e encontre locais adequados para descartar seus resíduos.'}
              </p>

              {buscou && (bairro || residuo) && (
                <small>
                  {bairro || 'Todos os bairros'}
                  {' · '}
                  {residuo || 'Todos os resíduos'}
                </small>
              )}
            </div>

          </aside>

        </div>
      </section>

      {/* CATEGORIAS DE RESÍDUOS */}
      <section className="container ecopontos-categories">

        <h2>O que você precisa descartar?</h2>

        <p className="ecopontos-description">
          Conheça os tipos de resíduos e encontre
          o local adequado para cada material.
        </p>

        <div className="residuos-grid">

          {categorias.map((item) => (
            <button
              key={item.titulo}
              className="residuo-card"
              onClick={() =>
                selecionarCategoria(item.titulo)
              }
            >
              <img
                src={`${assets}/${item.imagem}`}
                alt=""
              />

              <h3>{item.titulo}</h3>

              <p>{item.descricao}</p>

              <span className="residuo-link">
                Encontrar locais
                <ArrowRight size={16} />
              </span>
            </button>
          ))}

        </div>
      </section>

      {/* ORIENTAÇÕES */}
      <section className="container ecopontos-guidelines">

        <div className="guidelines-banner">

          <h2>Antes de ir ao ecoponto</h2>

          <p className="guidelines-description">
            Pequenos cuidados fazem toda a diferença
            no descarte correto dos resíduos.
          </p>

          <div className="guidelines-grid">

            {orientacoes.map((item) => {
              const Icone = item.icone;

              return (
                <article
                  className="guideline-item"
                  key={item.titulo}
                >
                  <div className="guideline-icon">
                    <Icone size={26} />
                  </div>

                  <h3>{item.titulo}</h3>

                  <p>{item.descricao}</p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

    </main>
  );
}
