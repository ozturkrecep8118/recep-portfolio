import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header, Footer, PageCurtain } from './components/Layout';
import Cursor from './components/Cursor';
import HomePage from './pages/HomePage';
import { services } from './data/site';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const WebDesignPage = lazy(() => import('./pages/services/WebDesignPage'));
const SoftwarePage = lazy(() => import('./pages/services/SoftwarePage'));
const EcommercePage = lazy(() => import('./pages/services/EcommercePage'));
const MobilePage = lazy(() => import('./pages/services/MobilePage'));
const MarketingPage = lazy(() => import('./pages/services/MarketingPage'));

const labels = {
  '/': 'Ana Sayfa', '/hakkimizda': 'Hakkımızda', '/projeler': 'Projeler', '/iletisim': 'İletişim', '/laboratuvar': 'Laboratuvar', '/panel': 'Panel',
  ...Object.fromEntries(services.map(s => [s.path, s.name])),
};
const labelFor = (p) => labels[p] || (p.startsWith('/projeler/') ? 'Proje' : 'rö/stüdyo');

function Loading() { return <div className="page-loading" role="status"><span>Yükleniyor</span></div>; }

export default function App() {
  const loc = useLocation();
  useEffect(() => {
    if (loc.hash) {
      const el = document.getElementById(loc.hash.slice(1));
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120); return; }
    }
    window.scrollTo(0, 0);
  }, [loc.pathname, loc.hash]);

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <Header />
      <PageCurtain key={loc.pathname} label={labelFor(loc.pathname)} />
      <main id="icerik" className="site-main">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/web-tasarim" element={<WebDesignPage />} />
            <Route path="/ozel-yazilim" element={<SoftwarePage />} />
            <Route path="/e-ticaret" element={<EcommercePage />} />
            <Route path="/mobil-uygulama" element={<MobilePage />} />
            <Route path="/dijital-pazarlama" element={<MarketingPage />} />
            <Route path="/projeler" element={<ProjectsPage />} />
            <Route path="/projeler/:slug" element={<ProjectDetailPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/laboratuvar" element={<LabPage />} />
            <Route path="/panel" element={<AdminPage />} />
            {/* Eski adresler */}
            <Route path="/hakkimda" element={<Navigate to="/hakkimizda" replace />} />
            <Route path="/playground" element={<Navigate to="/laboratuvar" replace />} />
            <Route path="/oyunlar" element={<Navigate to="/laboratuvar#oyun" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  );
}
