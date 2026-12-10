import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Mail,
  User,
  X,
  CheckCircle,
} from 'lucide-react';
import '../styles/home.css';
import '../styles/newsletter.css';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://full-wakanda.onrender.com/api'
)

  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

export default function NewsletterSection() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [consentimento, setConsentimento] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  async function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro('');

    if (!nome.trim()) {
      setErro('Por favor, informe o seu nome.');
      return;
    }

    if (!email.trim()) {
      setErro('Por favor, informe o seu endereço de e-mail.');
      return;
    }

    if (!consentimento) {
      setErro('Você precisa marcar a autorização para receber os e-mails.');
      return;
    }

    setCarregando(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          consentimento: true,
        }),
      });

      const data = await response.json().catch(() => ({}));

            if (!response.ok) {
        if (response.status === 409) {
          throw new Error('E-mail já cadastrado.');
        }

        const data = await response.json().catch(() => null);
        throw new Error(
          data?.detail || 'Não foi possível concluir a inscrição.'
        );
      }
      setMensagemSucesso(
        data.mensagem || 'Inscrição realizada com sucesso! 🌱'
      );
      setModalAberto(true);
      setNome('');
      setEmail('');
      setConsentimento(false);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Erro ao enviar inscrição. Tente novamente.';
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <section
        id="newsletter"
        className="home-newsletter container"
      >
        <div className="newsletter-banner">
          <div className="newsletter-illustration">
            <img
              className="newsletter-image"
              src="/assets/home/envelope.svg"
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
              className="newsletter-form newsletter-form-completo"
              onSubmit={handleNewsletter}
            >
              <div className="newsletter-campos-linha">
                <div className="newsletter-input">
                  <User size={18} />
                  <input
                    type="text"
                    placeholder="Seu nome"
                    aria-label="Seu nome"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    disabled={carregando}
                    required
                  />
                </div>

                <div className="newsletter-input">
                  <Mail size={18} />
                  <input
                    type="email"
                    placeholder="Seu endereço de e-mail"
                    aria-label="Seu endereço de e-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    disabled={carregando}
                    required
                  />
                </div>
              </div>

              <label className="newsletter-consent">
                <input
                  type="checkbox"
                  checked={consentimento}
                  onChange={(event) => setConsentimento(event.target.checked)}
                  disabled={carregando}
                />
                <span>
                  Autorizo o envio de e-mails sobre ecossistema e sustentabilidade.
                </span>
              </label>

              {erro && (
                <p className="newsletter-feedback error">{erro}</p>
              )}

              <button
                type="submit"
                className="home-button"
                disabled={carregando}
              >
                {carregando ? 'Enviando...' : 'Quero receber novidades'}
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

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
            onClick={(event) => event.stopPropagation()}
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

            <p>{mensagemSucesso}</p>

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
    </>
  );
}
