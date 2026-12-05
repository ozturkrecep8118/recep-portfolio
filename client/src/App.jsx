import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useContent } from './lib/content';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const GitHubPage = lazy(() => import('./pages/GitHubPage'));
const Contact = lazy(() => import('./pages/Contact'));
const Game = lazy(() => import('./pages/Game'));
const Panel = lazy(() => import('./pages/Panel'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() { return <div className="loading" role="status"><span className="mono">yükleniyor…</span></div>; }

function Site() {
  const { status } = useContent();
  const { pathname } = useLocation();
  if (status === 'loading') return <Loading />;
  if (status === 'error') return <div className="loading"><p>İçerik yüklenemedi. Sayfayı yenilemeyi deneyin.</p></div>;
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <div className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimda" element={<About />} />
          <Route path="/projeler" element={<Projects />} />
          <Route path="/github" element={<GitHubPage />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/oyun" element={<Game />} />
          {/* Eski adresler */}
          {['/laboratuvar', '/playground', '/oyunlar'].map(p => <Route key={p} path={p} element={<Navigate to="/oyun" replace />} />)}
          {['/hakkimizda', '/uzmanlik', '/notlar', '/web-tasarim', '/ozel-yazilim', '/e-ticaret', '/mobil-uygulama', '/dijital-pazarlama'].map(p =>
            <Route key={p} path={p} element={<Navigate to={p === '/hakkimizda' ? '/hakkimda' : '/'} replace />} />)}
          <Route path="/projeler/:slug" element={<Navigate to="/projeler" replace />} />
          <Route path="/notlar/:slug" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) { el.scrollIntoView(); return; } }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Panel kendi içeriğini GitHub'dan yükler; site yerleşimini kullanmaz.
  if (pathname.startsWith('/panel')) return <Suspense fallback={<Loading />}><Panel /></Suspense>;
  return <Site />;
}
