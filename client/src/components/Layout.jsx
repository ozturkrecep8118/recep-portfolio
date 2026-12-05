import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, Menu, X, FileDown, Sun, Moon, ArrowUp } from 'lucide-react';
import { useContent, exitPreview } from '../lib/content';
import { useInView } from '../lib/motion';
import { asset } from '../lib/util';
import { Logo } from './Logo';

const links = [
  { to: '/hakkimda', label: 'Hakkımda' },
  { to: '/projeler', label: 'Projeler' },
  { to: '/github', label: 'GitHub' },
  { to: '/iletisim', label: 'İletişim' },
];

/** Görünüme girince beliren blok. */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }) {
  const [ref, on] = useInView();
  return <Tag ref={ref} className={`reveal ${on ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>;
}

export function SectionHead({ index, title, children, action }) {
  const [ref, on] = useInView();
  return (
    <div ref={ref} className={`sec-head ${on ? 'is-in' : ''}`}>
      <div>
        <span className="sec-index mono"><i />{index}</span>
        <h2>{title}</h2>
        {children && <p className="sec-lead">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => { document.documentElement.dataset.theme = next; setTheme(next); };
    try { localStorage.setItem('ro-theme', next); } catch {}
    // Destekleyen tarayıcılarda tema geçişi daire şeklinde yayılır.
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
    else apply();
  };
  return [theme, toggle];
}

function ThemeButton() {
  const [theme, toggle] = useTheme();
  return (
    <button type="button" className="icon-btn theme-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'} title={theme === 'dark' ? 'Açık tema' : 'Koyu tema'}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      });
    };
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span ref={bar} /></div>;
}

function Header() {
  const { content } = useContent();
  const p = content.profile;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <ScrollProgress />
      <div className="wrap header-inner">
        <Link to="/" className="logo" aria-label={`${p.name} — ana sayfa`}><Logo name={p.name} /></Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Ana menü">
          {links.map((l, i) => <NavLink key={l.to} to={l.to} style={{ '--i': i }} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>{l.label}</NavLink>)}
          <span className="nav-sep" aria-hidden="true" />
          {p.github && <a className="icon-btn" href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profilim"><Github size={18} /></a>}
          {p.linkedin && <a className="icon-btn" href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profilim"><Linkedin size={18} /></a>}
          <ThemeButton />
          {p.cv && <a className="btn btn-sm" href={asset(p.cv)} download><FileDown size={15} /> CV</a>}
        </nav>
        <button className="burger" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  const { content } = useContent();
  const p = content.profile;
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Logo name={p.name} />
          <span className="muted">{p.headline}</span>
        </div>
        <div className="footer-links">
          {p.email && <a href={`mailto:${p.email}`}><Mail size={15} /> {p.email}</a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>}
          {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15} /> LinkedIn</a>}
        </div>
        <div className="footer-end">
          <span className="mono muted footer-copy">© {new Date().getFullYear()} {p.name} · <Link to="/panel">panel</Link></span>
          <button type="button" className="icon-btn to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Sayfanın başına dön"><ArrowUp size={17} /></button>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  const { preview } = useContent();
  return (
    <>
      <a href="#icerik" className="skip-link">İçeriğe geç</a>
      {preview && <div className="preview-bar">Önizleme: paneldeki kaydedilmemiş taslağı görüyorsunuz. <button type="button" onClick={exitPreview}>Önizlemeden çık</button></div>}
      <Header />
      <main id="icerik">{children}</main>
      <Footer />
    </>
  );
}
