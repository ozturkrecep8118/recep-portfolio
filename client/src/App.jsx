import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header, Footer, PageCurtain } from './components/Layout';
import { RemixDock } from './components/Remix';
import Cursor from './components/Cursor';
import HomePage from './pages/HomePage';
import { useTheme } from './lib/theme';
import { nav, navExtra } from './data/site';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ExpertisePage = lazy(() => import('./pages/ExpertisePage'));
const NotesPage = lazy(() => import('./pages/NotesPage'));
const NotePage = lazy(() => import('./pages/NotePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const labels = { '/': 'Merhaba', '/panel': 'Panel', ...Object.fromEntries([...nav, ...navExtra].map(n => [n.to, n.label])) };
const labelFor = (p) => labels[p] || (p.startsWith('/projeler/') ? 'Proje' : p.startsWith('/notlar/') ? 'Not' : 'Recep Öztürk');

// Eski hizmet sayfaları artık Uzmanlık sayfasındaki ilgili bölüme gider.
const legacy = { '/web-tasarim': 'arayuz', '/ozel-yazilim': 'panel', '/e-ticaret': 'urun', '/mobil-uygulama': 'mobil', '/dijital-pazarlama': 'gorunurluk' };

function Loading() { return <div className="page-loading" role="status"><span>Yükleniyor</span></div>; }

export default function App() {
  const loc = useLocation();
  const theme = useTheme();
  useEffect(() => {
    if (loc.hash) {
      // Hedef, tembel yüklenen içerik yerleşene kadar birkaç kez yeniden hizalanır; kullanıcı kaydırırsa bırakılır.
      let userMoved = false; const stop = () => { userMoved = true; };
      window.addEventListener('wheel', stop, { passive: true, once: true }); window.addEventListener('touchmove', stop, { passive: true, once: true });
      const go = (n, smooth) => { if (userMoved) return; const el = document.getElementById(loc.hash.slice(1)); if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' }); else if (n > 0) setTimeout(() => go(n - 1, smooth), 150); };
      const timers = [setTimeout(() => go(10, true), 120), setTimeout(() => go(0, false), 900), setTimeout(() => go(0, false), 1800)];
      return () => { timers.forEach(clearTimeout); window.removeEventListener('wheel', stop); window.removeEventListener('touchmove', stop); };
    }
    window.scrollTo(0, 0);
  }, [loc.pathname, loc.hash]);

  return (
    <MotionConfig reducedMotion={theme.motion ? 'user' : 'always'}>
      <Cursor />
      <Header />
      <PageCurtain key={loc.pathname} label={labelFor(loc.pathname)} />
      <main id="icerik" className="site-main">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hakkimda" element={<AboutPage />} />
            <Route path="/projeler" element={<ProjectsPage />} />
            <Route path="/projeler/:slug" element={<ProjectDetailPage />} />
            <Route path="/uzmanlik" element={<ExpertisePage />} />
            <Route path="/notlar" element={<NotesPage />} />
            <Route path="/notlar/:slug" element={<NotePage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/laboratuvar" element={<LabPage />} />
            <Route path="/panel" element={<AdminPage />} />
            {/* Eski adresler */}
            {Object.entries(legacy).map(([from, id]) => <Route key={from} path={from} element={<Navigate to={`/uzmanlik#${id}`} replace />} />)}
            <Route path="/hakkimizda" element={<Navigate to="/hakkimda" replace />} />
            <Route path="/playground" element={<Navigate to="/laboratuvar" replace />} />
            <Route path="/oyunlar" element={<Navigate to="/laboratuvar#oyun" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <RemixDock />
    </MotionConfig>
  );
}
