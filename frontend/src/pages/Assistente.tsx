import { useEffect, useRef, useState } from 'react';
import {
  Plus,
  Recycle,
  MapPin,
  Truck,
  Leaf,
  Sprout,
  Monitor,
  ArrowUpRight,
  SendHorizontal,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
} from 'lucide-react';

import '../styles/assistente.css';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://full-wakanda.onrender.com/api'
)
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

const STORAGE_KEY = 'recycl_ai_chat_historico_v1';

interface MensagemChat {
  id: string;
  papel: 'usuario' | 'recy';
  texto: string;
}

const categorias = [
  { titulo: 'Descarte correto', icone: Recycle },
  { titulo: 'Ecopontos', icone: MapPin },
  { titulo: 'Coleta de resíduos', icone: Truck },
  { titulo: 'Sustentabilidade', icone: Leaf },
];

const sugestoes = [
  {
    texto: 'Onde descartar eletrônicos?',
    icone: Monitor,
  },
  {
    texto: 'Como separar meus resíduos?',
    icone: Recycle,
  },
  {
    texto: 'Onde encontro um ecoponto?',
    icone: MapPin,
  },
  {
    texto: 'Quando passa a coleta?',
    icone: Truck,
  },
];

export default function Assistente() {
  const [mensagem, setMensagem] = useState('');
  const [historico, setHistorico] = useState<MensagemChat[]>(() => {
    const salvo = window.localStorage.getItem(STORAGE_KEY);
    if (!salvo) return [];
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) ? parsed : [];
  });
  const [carregando, setCarregando] = useState(false);
  const [feedbackId, setFeedbackId] = useState<string | null>(null);
  const [feedbackTexto, setFeedbackTexto] = useState('');
  const fimMensagensRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(historico));
    fimMensagensRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [historico, carregando]);

  async function enviarMensagem(
    texto: string,
    historicoBase?: MensagemChat[]
  ) {
       const textoLimpo = texto.trim();
    if (!textoLimpo || carregando) return;

    const base = historicoBase ?? historico;
    const novaPergunta: MensagemChat = {
      id: `user-${crypto.randomUUID()}`,
      papel: 'usuario',
      texto: textoLimpo,
    };

    const historicoAtualizado = [...base, novaPergunta];
    setHistorico(historicoAtualizado);
    setMensagem('');
    setFeedbackId(null);
    setFeedbackTexto('');
    setCarregando(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/assistente`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mensagem: textoLimpo,
          historico: base.map((item) => ({
            papel: item.papel,
            texto: item.texto,
          })),
        }),
      });

      if (!response.ok) {
        const erroData = await response.json().catch(() => null);
        throw new Error(erroData?.detail || `Erro HTTP ${response.status}`);
      }

      const data = await response.json();
      const textoResposta =
        data.resposta ||
        data.reply ||
        data.mensagem ||
        'Não recebi uma resposta do assistente no momento.';

      setHistorico((prev) => [
        ...prev,
        {
          id: `recy-${Date.now()}`,
          papel: 'recy',
          texto: textoResposta,
        },
      ]);
    } catch (erro) {
      const detalhe =
        erro instanceof Error &&
        erro.message &&
        !erro.message.startsWith('Erro HTTP')
          ? erro.message
          : 'Não foi possível falar com o Recy agora. Verifique se o servidor está online e tente novamente em instantes. 🌱';

      setHistorico((prev) => [
        ...prev,
        {
          id: `recy-erro-${Date.now()}`,
          papel: 'recy',
          texto: detalhe,
        },
      ]);
    } finally {
      setCarregando(false);
    }
  }

  function refazerUltimaPergunta() {
    if (carregando || historico.length === 0) return;

    const ultimoIndiceUsuario = [...historico]
      .map((item) => item.papel)
      .lastIndexOf('usuario');

    if (ultimoIndiceUsuario === -1) return;

    const ultimaPergunta = historico[ultimoIndiceUsuario].texto;
    const historicoAnterior = historico.slice(0, ultimoIndiceUsuario);
    enviarMensagem(ultimaPergunta, historicoAnterior);
  }

  function novaConversa() {
    setHistorico([]);
    setMensagem('');
    setFeedbackId(null);
    setFeedbackTexto('');
    setCarregando(false);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="assistente-page container">
      <aside className="recy-sidebar">
        <button className="recy-nova-conversa" onClick={novaConversa}>
          <Plus size={20} />
          Nova conversa
        </button>

        <div className="recy-sidebar-divider" />

        <div className="recy-categorias">
          <h3>Explore com o Recy</h3>

          {categorias.map(({ titulo, icone: Icone }) => (
            <button
              key={titulo}
              className="recy-categoria"
              onClick={() =>
                setMensagem(`Quero saber mais sobre ${titulo.toLowerCase()}`)
              }
            >
              <Icone size={20} />
              {titulo}
            </button>
          ))}
        </div>

        <div className="recy-sidebar-card">
          <Sprout size={32} />

          <h3>Juntos por uma cidade mais verde.</h3>

          <p>
            Cada pequena atitude faz a diferença para o futuro de Porto Alegre.
          </p>
        </div>
      </aside>

      <section className="recy-chat">
        {historico.length === 0 ? (
          <div className="recy-boas-vindas">
            <div className="recy-mascote-circle">
              <img src="/assets/brand/recy-2.svg" alt="Mascote Recy" />
            </div>

            <h1>Olá, eu sou o Recy!</h1>

            <p className="recy-subtitulo">
              Seu assistente para um futuro mais sustentável.
            </p>

            <p className="recy-pergunta-inicial">Como posso te ajudar hoje?</p>

            <div className="recy-sugestoes">
              {sugestoes.map(({ texto, icone: Icone }) => (
                <button
                  key={texto}
                  className="recy-sugestao"
                  onClick={() => enviarMensagem(texto)}
                >
                  <Icone size={23} />

                  <span>{texto}</span>

                  <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="recy-chat-header">
              <img src="/assets/brand/recy-2.svg" alt="Recy" />

              <div>
                <h2>Assistente Recy</h2>
                <p>Seu guia de sustentabilidade</p>
              </div>
            </div>

            <div className="recy-mensagens" aria-live="polite">
              {historico.map((item, idx) => {
                if (item.papel === 'usuario') {
                  return (
                    <div key={item.id} className="recy-mensagem-usuario">
                      {item.texto}
                    </div>
                  );
                }

                const ehUltimaResposta = idx === historico.length - 1;

                return (
                  <div key={item.id} className="recy-resposta">
                    <img
                      className="recy-avatar"
                      src="/assets/brand/recy-2.svg"
                      alt="Recy"
                    />

                    <div className="recy-resposta-content">
                      <h3>Recy</h3>

                      <div className="recy-balao">
                        {item.texto.split('\n').map((linha, index) => {
                          if (!linha.trim()) {
                            return (
                              <div
                                key={index}
                                className="recy-espaco-resposta"
                              />
                            );
                          }

                          return (
                            <div
                              key={index}
                              className={
                                /^[♻🍃🗑📍📞]/u.test(linha)
                                  ? 'recy-resposta-destaque'
                                  : 'recy-resposta-texto'
                              }
                            >
                              {linha}
                            </div>
                          );
                        })}
                      </div>

                      <div className="recy-acoes">
                        <button
                          title="Copiar resposta"
                          aria-label="Copiar resposta"
                          onClick={async () => {
                            await navigator.clipboard.writeText(item.texto);
                            setFeedbackId(item.id);
                            setFeedbackTexto('Resposta copiada!');
                          }}
                        >
                          <Copy size={18} />
                        </button>

                        <button
                          title="Gostei"
                          aria-label="Gostei"
                          onClick={() => {
                            setFeedbackId(item.id);
                            setFeedbackTexto('Obrigada pelo feedback!');
                          }}
                        >
                          <ThumbsUp size={18} />
                        </button>

                        <button
                          title="Não gostei"
                          aria-label="Não gostei"
                          onClick={() => {
                            setFeedbackId(item.id);
                            setFeedbackTexto('Obrigada pelo feedback!');
                          }}
                        >
                          <ThumbsDown size={18} />
                        </button>

                        {ehUltimaResposta && !carregando && (
                          <button
                            title="Refazer pergunta"
                            aria-label="Refazer pergunta"
                            onClick={refazerUltimaPergunta}
                          >
                            <RefreshCw size={18} />
                          </button>
                        )}
                      </div>

                      {feedbackId === item.id && feedbackTexto && (
                        <small className="recy-feedback" role="status">
                          {feedbackTexto}
                        </small>
                      )}
                    </div>
                  </div>
                );
              })}

              {carregando && (
                <div className="recy-resposta">
                  <img
                    className="recy-avatar"
                    src="/assets/brand/recy-2.svg"
                    alt="Recy"
                  />

                  <div className="recy-resposta-content">
                    <h3>Recy</h3>

                    <div className="recy-balao">
                      <div className="recy-resposta-texto">
                        Pensando na melhor orientação para você... 🌱
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={fimMensagensRef} />
            </div>
          </>
        )}

        <div className="recy-chat-bottom">
          <form
            className="recy-input"
            onSubmit={(event) => {
              event.preventDefault();
              enviarMensagem(mensagem);
            }}
          >
            <input
              type="text"
              placeholder="Digite sua dúvida aqui..."
              aria-label="Digite sua dúvida"
              value={mensagem}
              onChange={(event) => setMensagem(event.target.value)}
              disabled={carregando}
            />

            <button
              type="submit"
              aria-label="Enviar mensagem"
              disabled={!mensagem.trim() || carregando}
            >
              <SendHorizontal size={22} />
            </button>
          </form>

          <p className="recy-aviso">
            O Recy utiliza inteligência artificial e pode cometer erros.
            Confira informações importantes.
          </p>
        </div>
      </section>
    </main>
  );
}
