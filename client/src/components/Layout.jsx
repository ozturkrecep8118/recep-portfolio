import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, Menu, X, FileDown } from 'lucide-react';
import { useContent, exitPreview } from '../lib/content';
import { asset } from '../lib/util';

const links = [
  { to: '/hakkimda', label: 'Hakkımda' },
  { to: '/projeler', label: 'Projeler' },
  { to: '/github', label: 'GitHub' },
  { to: '/iletisim', label: 'İletişim' },
];

/** Görünüme girince beliren blok. */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }) {
  const [ref, setRef] = useState(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(ref); return () => io.disconnect();
  }, [ref]);
  return <Tag ref={setRef} className={`reveal ${on ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>;
}

export function SectionHead({ index, title, children, action }) {
  return (
    <div className="sec-head">
      <div>
        <span className="sec-index mono">{index}</span>
        <h2>{title}</h2>
        {children && <p className="sec-lead">{children}</p>}
      </div>
      {action}
    </div>
  );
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
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap header-inner">
        <Link to="/" className="logo" aria-label={`${p.name} — ana sayfa`}>
          <span className="logo-prompt mono">~/</span>{p.name}
        </Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Ana menü">
          {links.map(l => <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>{l.label}</NavLink>)}
          <span className="nav-sep" aria-hidden="true" />
          {p.github && <a className="icon-btn" href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profilim"><Github size={18} /></a>}
          {p.linkedin && <a className="icon-btn" href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profilim"><Linkedin size={18} /></a>}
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
      <div className="wrap footer-inner">
        <div>
          <strong>{p.name}</strong>
          <span className="muted">{p.headline}</span>
        </div>
        <div className="footer-links">
          {p.email && <a href={`mailto:${p.email}`}><Mail size={15} /> {p.email}</a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>}
          {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15} /> LinkedIn</a>}
        </div>
        <span className="mono muted footer-copy">© {new Date().getFullYear()} {p.name} · <Link to="/panel">panel</Link></span>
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
