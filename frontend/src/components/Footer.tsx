
import { MapPin } from 'lucide-react';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-content">

          <div className="footer-brand">
            <a href="/">
              <img
                src="/assets/brand/logo-2.svg"
                alt="RECYCL.AI"
              />
            </a>

            <p>
              Pequenas atitudes, grandes transformações.
              Juntos por uma Porto Alegre mais limpa,
              consciente e sustentável.
            </p>
          </div>

          <div className="footer-column">
            <h3>Navegação</h3>
            <a href="/">Início</a>
            <a href="/ecopontos">Ecopontos</a>
            <a href="/coleta">Coleta</a>
            <a href="/educacao-ambiental">
              Educação ambiental
            </a>
          </div>

          <div className="footer-column">
            <h3>Institucional</h3>
            <a href="/#sobre">Sobre nós</a>
            <a href="/#sobre">Nosso propósito</a>
            <a href="/#sustentabilidade">
              Sustentabilidade
            </a>
            <a href="/#newsletter">Contato</a>
          </div>

          <div className="footer-column">
            <h3>Localização</h3>

            <p className="footer-location">
              <MapPin size={17} />
              Porto Alegre, RS – Brasil
            </p>

            <p>
              Construindo um futuro mais sustentável.
            </p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 RECYCL.AI. Todos os direitos reservados.
          </p>

          <a href="/politica-de-privacidade">
            Política de privacidade
          </a>
        </div>

      </div>
    </footer>
  );
}
