import React, { useEffect, useState } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, FolderKanban, Gamepad2, Home, Mail, Menu, PanelsTopLeft, User, X } from 'lucide-react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import PlaygroundPage from './pages/PlaygroundPage';
import GamesPage from './pages/GamesPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

const logo = import.meta.env.BASE_URL + 'logo.svg';
const links = [
  { to: '/', label: 'Ana Sayfa', icon: Home },
  { to: '/hakkimda', label: 'Hakkımda', icon: User },
  { to: '/projeler', label: 'Projeler', icon: FolderKanban },
  { to: '/playground', label: 'Laboratuvar', icon: Code2 },
  { to: '/oyunlar', label: 'Oyunlar', icon: Gamepad2 },
  { to: '/iletisim', label: 'İletişim', icon: Mail },
  { to: '/panel', label: 'Panel', icon: PanelsTopLeft }
];

export default function App() {
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onS = () => setScrolled(window.scrollY > 8); onS(); window.addEventListener('scroll', onS, { passive: true }); return () => window.removeEventListener('scroll', onS); }, []);
  useEffect(() => { setOpen(false); }, [loc.pathname]);
  return (
    <div className="app-shell">
      <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="topbar-inner">
          <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
            <img src={logo} alt="RO logo" />
            <div><strong>Recep Öztürk</strong><span>Bilgisayar Mühendisi</span></div>
          </NavLink>
          <button className="menu-btn" onClick={() => setOpen(v => !v)} aria-label="Menü">{open ? <X size={20}/> : <Menu size={20}/>}</button>
          <nav className={open ? 'open' : ''}>
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `navlink ${isActive ? 'active' : ''}`}>
                <Icon size={16} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
            <Routes location={loc}>
              <Route path="/" element={<HomePage />} />
              <Route path="/hakkimda" element={<AboutPage />} />
              <Route path="/projeler" element={<ProjectsPage />} />
              <Route path="/projeler/:slug" element={<ProjectDetailPage />} />
              <Route path="/playground" element={<PlaygroundPage />} />
              <Route path="/oyunlar" element={<GamesPage />} />
              <Route path="/iletisim" element={<ContactPage />} />
              <Route path="/panel" element={<AdminPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div>© 2026 Recep Öztürk</div>
          <div className="footer-links">
            <a href="https://github.com/ozturkrecep8118" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/recep-%C3%B6zt%C3%BCrk-340aa4285" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:ozturkrecep8118@gmail.com">E-posta</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
