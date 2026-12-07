
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import { useEffect } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Ecopontos from './pages/Ecopontos';
import Coleta from './pages/Coleta';
import Educacao from './pages/EducacaoAmbiental';
import Assistente from './pages/Assistente';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AppLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/ecopontos"
          element={<Ecopontos />}
        />

        <Route
          path="/coleta"
          element={<Coleta />}
        />

        <Route
          path="/educacao-ambiental"
          element={<Educacao />}
        />

        <Route
          path="/assistente"
          element={<Assistente />}
        />

        <Route
          path="*"
          element={
            <main
              className="container"
              style={{
                minHeight: '60vh',
                paddingTop: '60px',
              }}
            >
              <h1>Página em desenvolvimento</h1>
              <p>Em breve, novas funcionalidades!</p>
            </main>
          }
        />
      </Routes>

      {pathname !== '/assistente' && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
