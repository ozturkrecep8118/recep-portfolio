import React from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, FolderKanban, Gamepad2, Home, Mail, PanelsTopLeft, Sparkles, User } from 'lucide-react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import PlaygroundPage from './pages/PlaygroundPage';
import GamesPage from './pages/GamesPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

const logo = import.meta.env.BASE_URL + 'logo.svg';
const links = [
  { to: '/', label: 'Ana Sayfa', icon: Home },
  { to: '/hakkimda', label: 'Hakkımda', icon: User },
  { to: '/projeler', label: 'Projeler', icon: FolderKanban },
  { to: '/playground', label: 'Kod Laboratuvarı', icon: Code2 },
  { to: '/oyunlar', label: 'Oyunlar', icon: Gamepad2 },
  { to: '/iletisim', label: 'İletişim', icon: Mail },
  { to: '/panel', label: 'Panel', icon: PanelsTopLeft }
];

export default function App() {
  const loc = useLocation();
  return (
    <div className="app-shell">
      <div className="bg-orb orb-a" /><div className="bg-orb orb-b" /><div className="grid-noise" />
      <header className="topbar glass">
        <NavLink to="/" className="brand">
          <img src={logo} alt="RO logo" />
          <div><strong>Recep Öztürk</strong><span>Developer Universe</span></div>
        </NavLink>
        <nav>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `navlink ${isActive ? 'active' : ''}`}>
              <Icon size={16} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0)' }} exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }} transition={{ duration: 0.35 }}>
            <Routes location={loc}>
              <Route path="/" element={<HomePage />} />
              <Route path="/hakkimda" element={<AboutPage />} />
              <Route path="/projeler" element={<ProjectsPage />} />
              <Route path="/playground" element={<PlaygroundPage />} />
              <Route path="/oyunlar" element={<GamesPage />} />
              <Route path="/iletisim" element={<ContactPage />} />
              <Route path="/panel" element={<AdminPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="footer glass">
        <div><Sparkles size={16} /> <span>Recep Öztürk — kod, tasarım ve etkileşim bir arada.</span></div>
        <div className="footer-links">
          <a href="https://github.com/ozturkrecep8118" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/recep-%C3%B6zt%C3%BCrk-340aa4285" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
