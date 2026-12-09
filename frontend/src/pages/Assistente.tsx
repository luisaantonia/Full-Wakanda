import { useState } from 'react';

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
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
)
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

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
  const [pergunta, setPergunta] = useState('');
  const [resposta, setResposta] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function enviarMensagem(texto: string) {
    const textoLimpo = texto.trim();
    if (!textoLimpo || carregando) return;

    setPergunta(textoLimpo);
    setResposta('');
    setMensagem('');
    setFeedback('');
    setCarregando(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/assistente`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mensagem: textoLimpo,
          pergunta: textoLimpo,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
      }

      const data = await response.json();
      const textoResposta =
        data.resposta ||
        data.reply ||
        data.mensagem ||
        'Não recebi uma resposta do assistente no momento.';

      setResposta(textoResposta);
    } catch {
      setResposta(
        'Não foi possível falar com o Recy agora. Verifique se o servidor está online e tente novamente em instantes. 🌱'
      );
    } finally {
      setCarregando(false);
    }
  }

  function novaConversa() {
    setPergunta('');
    setResposta('');
    setMensagem('');
    setFeedback('');
    setCarregando(false);
  }

  return (
    <main className="assistente-page container">
      {/* BARRA LATERAL */}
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

      {/* ÁREA PRINCIPAL DO CHAT */}
      <section className="recy-chat">
        {!pergunta ? (
          /* ESTADO INICIAL */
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
          /* ESTADO DE CONVERSA */
          <>
            <div className="recy-chat-header">
              <img src="/assets/brand/recy-2.svg" alt="Recy" />

              <div>
                <h2>Assistente Recy</h2>
                <p>Seu guia de sustentabilidade</p>
              </div>
            </div>

            <div className="recy-mensagens" aria-live="polite">
              <div className="recy-mensagem-usuario">{pergunta}</div>

              <div className="recy-resposta">
                <img
                  className="recy-avatar"
                  src="/assets/brand/recy-2.svg"
                  alt="Recy"
                />

                <div className="recy-resposta-content">
                  <h3>Recy</h3>

                  <div className="recy-balao">
                    {carregando ? (
                      <div className="recy-resposta-texto">
                        Pensando na melhor orientação para você... 🌱
                      </div>
                    ) : (
                      resposta.split('\n').map((linha, index) => {
                        if (!linha.trim()) {
                          return (
                            <div key={index} className="recy-espaco-resposta" />
                          );
                        }

                        return (
                          <div
                            key={index}
                            className={
                              /^[♻🍃🗑]/u.test(linha)
                                ? 'recy-resposta-destaque'
                                : 'recy-resposta-texto'
                            }
                          >
                            {linha}
                          </div>
                        );
                      })
                    )}
                  </div>

                  {!carregando && resposta && (
                    <div className="recy-acoes">
                      <button
                        title="Copiar resposta"
                        aria-label="Copiar resposta"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(resposta);
                            setFeedback('Resposta copiada!');
                          } catch {
                            setFeedback('Não foi possível copiar.');
                          }
                        }}
                      >
                        <Copy size={18} />
                      </button>

                      <button
                        title="Gostei"
                        aria-label="Gostei"
                        onClick={() => setFeedback('Obrigada pelo feedback!')}
                      >
                        <ThumbsUp size={18} />
                      </button>

                      <button
                        title="Não gostei"
                        aria-label="Não gostei"
                        onClick={() => setFeedback('Obrigada pelo feedback!')}
                      >
                        <ThumbsDown size={18} />
                      </button>

                      <button
                        title="Refazer pergunta"
                        aria-label="Refazer pergunta"
                        onClick={() => enviarMensagem(pergunta)}
                      >
                        <RefreshCw size={18} />
                      </button>
                    </div>
                  )}

                  {feedback && (
                    <small className="recy-feedback" role="status">
                      {feedback}
                    </small>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* CAMPO DE MENSAGEM */}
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