
import { useState } from 'react';
import { MessageCircle, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

import '../styles/header.css';

const links = [
  { nome: 'Início', caminho: '/' },
  { nome: 'Ecopontos', caminho: '/ecopontos' },
  { nome: 'Coleta', caminho: '/coleta' },
  {
    nome: 'Educação Ambiental',
    caminho: '/educacao-ambiental',
  },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">

        <Link
          to="/"
          className="header-logo"
          onClick={() => setMenuAberto(false)}
        >
          <img
            src="/assets/brand/logo-1.svg"
            alt="RECYCL.AI"
          />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={
            menuAberto ? 'Fechar menu' : 'Abrir menu'
          }
          aria-expanded={menuAberto}
          aria-controls="header-nav"
        >
          {menuAberto ? <X /> : <Menu />}
        </button>

        <nav
          id="header-nav"
          className={`header-nav ${
            menuAberto ? 'aberto' : ''
          }`}
        >
          {links.map((link) => (
            <NavLink
              key={link.caminho}
              to={link.caminho}
              end={link.caminho === '/'}
              className={({ isActive }) =>
                isActive ? 'ativo' : ''
              }
              onClick={() => setMenuAberto(false)}
            >
              {link.nome}
            </NavLink>
          ))}

          <Link
            to="/assistente"
            className="header-assistente"
            onClick={() => setMenuAberto(false)}
          >
            <MessageCircle size={21} />
            Assistente Recy
          </Link>

        </nav>
      </div>
    </header>
  );
}
