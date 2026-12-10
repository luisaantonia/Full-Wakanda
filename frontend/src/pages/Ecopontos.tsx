import { useEffect, useMemo, useState } from 'react';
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
  Marker,
  Popup,
} from 'react-leaflet';
import L from 'leaflet';

import NewsletterSection from '../components/NewsletterSection';
import 'leaflet/dist/leaflet.css';
import '../styles/ecopontos.css';

const pinIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://full-wakanda.onrender.com/api'
)
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

interface EcopontoItem {
  id: string;
  nome: string;
  tipo: string;
  endereco: string;
  bairro: string;
  horario?: string | null;
  observacao?: string | null;
  residuosAceitos: string[];
  latitude?: number | null;
  longitude?: number | null;
}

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
    {
    titulo: 'Medicamentos',
    imagem: 'eletronicos.webp',
    descricao: 'Medicamentos vencidos ou em desuso e suas embalagens.',
  },
  {
    titulo: 'Seringas',
    imagem: 'eletronicos.webp',
    descricao: 'Seringas e materiais perfurocortantes de uso domiciliar.',
  },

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
  const [todosEcopontos, setTodosEcopontos] = useState<EcopontoItem[]>([]);
  const [resultados, setResultados] = useState<EcopontoItem[]>([]);
  const [bairro, setBairro] = useState('');
  const [residuo, setResiduo] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [buscou, setBuscou] = useState(false);

  useEffect(() => {
    async function carregarEcopontosIniciais() {
      setCarregando(true);
      setErro('');
      try {
        const response = await fetch(`${API_BASE_URL}/api/ecopontos`);
        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }
        const data: EcopontoItem[] = await response.json();
        setTodosEcopontos(data);
        setResultados(data);
      } catch {
        setErro(
          'Não foi possível carregar os ecopontos agora. Aguarde alguns segundos e recarregue.'
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarEcopontosIniciais();
  }, []);

  const bairrosDisponiveis = useMemo(() => {
    return Array.from(
      new Set(todosEcopontos.map((item) => item.bairro).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [todosEcopontos]);

  async function buscarEcopontos(
    bairroFiltro = bairro,
    residuoFiltro = residuo
  ) {
    setBuscou(true);
    setCarregando(true);
    setErro('');

    try {
      const params = new URLSearchParams();
      if (bairroFiltro) params.set('bairro', bairroFiltro);
      if (residuoFiltro) params.set('residuo', residuoFiltro);

      const query = params.toString();
      const url = query
        ? `${API_BASE_URL}/api/ecopontos?${query}`
        : `${API_BASE_URL}/api/ecopontos`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
      }

      const data: EcopontoItem[] = await response.json();
      setResultados(data);
    } catch {
      setErro('Erro ao buscar ecopontos. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  function limparFiltros() {
    setBairro('');
    setResiduo('');
    setBuscou(false);
    setResultados(todosEcopontos);
  }

  function selecionarCategoria(categoria: string) {
    setResiduo(categoria);
    buscarEcopontos(bairro, categoria);

    document
      .getElementById('buscar-ecopontos')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  const pontosNoMapa = resultados.filter(
    (item) =>
      typeof item.latitude === 'number' &&
      !Number.isNaN(item.latitude) &&
      typeof item.longitude === 'number' &&
      !Number.isNaN(item.longitude)
  );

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
                onChange={(event) => setBairro(event.target.value)}
              >
                <option value="">
                  Todos os bairros
                </option>

                {bairrosDisponiveis.map((item) => (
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
                onChange={(event) => setResiduo(event.target.value)}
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
              onClick={() => buscarEcopontos()}
              disabled={carregando}
            >
              <Search size={18} />
              {carregando ? 'Buscando...' : 'Buscar ecopontos'}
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
              zoom={11}
              zoomControl={false}
              scrollWheelZoom={false}
              className="leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <ZoomControl position="topright" />

              {pontosNoMapa.map((ponto) => (
                <Marker
                  key={ponto.id}
                  position={[ponto.latitude!, ponto.longitude!]}
                  icon={pinIcon}
                >
                  <Popup>
                    <strong>{ponto.nome}</strong>
                    <br />
                    <span>
                      {ponto.endereco} — {ponto.bairro}
                    </span>
                    {ponto.horario && (
                      <>
                        <br />
                        <small>{ponto.horario}</small>
                      </>
                    )}
                    {ponto.residuosAceitos?.length > 0 && (
                      <>
                        <br />
                        <small>
                          Aceita: {ponto.residuosAceitos.join(', ')}
                        </small>
                      </>
                    )}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* RESULTADOS */}
          <aside className="ecopontos-results">
            <h3>
              Resultados {resultados.length > 0 ? `(${resultados.length})` : ''}
            </h3>

            {carregando ? (
              <div
                className="results-empty"
                aria-live="polite"
              >
                <p>Carregando pontos de descarte...</p>
              </div>
            ) : erro ? (
              <div
                className="results-empty"
                aria-live="polite"
              >
                <p>{erro}</p>
              </div>
            ) : resultados.length === 0 ? (
              <div
                className="results-empty"
                aria-live="polite"
              >
                <div className="results-icon">
                  <MapPin size={32} />
                </div>

                <h4>Nenhum ecoponto encontrado</h4>

                <p>
                  Não encontramos pontos de descarte com os filtros
                  selecionados.
                </p>

                {buscou && (bairro || residuo) && (
                  <small>
                    {bairro || 'Todos os bairros'}
                    {' · '}
                    {residuo || 'Todos os resíduos'}
                  </small>
                )}
              </div>
            ) : (
              <div
                className="results-list"
                aria-live="polite"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  maxHeight: '420px',
                  overflowY: 'auto',
                }}
              >
                {resultados.map((item) => (
                  <article
                    key={item.id}
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1px solid #d8e2dc',
                      backgroundColor: '#fff',
                    }}
                  >
                    <small style={{ color: '#2d6a4f', fontWeight: 600 }}>
                      {item.tipo} · {item.bairro}
                    </small>
                    <h4 style={{ margin: '4px 0' }}>{item.nome}</h4>
                    <p style={{ margin: '0 0 4px', fontSize: '0.9rem' }}>
                      {item.endereco}
                    </p>
                    {item.horario && (
                      <p style={{ margin: '0 0 4px', fontSize: '0.85rem' }}>
                        <strong>Horário:</strong> {item.horario}
                      </p>
                    )}
                    {item.residuosAceitos?.length > 0 && (
                      <p style={{ margin: 0, fontSize: '0.85rem' }}>
                        <strong>Aceita:</strong>{' '}
                        {item.residuosAceitos.join(', ')}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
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

      {/* BOLETIM AMBIENTAL */}
      <NewsletterSection />
    </main>
  );
}
