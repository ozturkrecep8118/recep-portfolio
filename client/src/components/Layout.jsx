import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { services, brand } from '../data/site';
import { profile } from '../data/profile';
import { Magnetic, Marquee, ease } from './motion';

const mainLinks = [
  { to: '/projeler', label: 'Projeler' },
  { to: '/hakkimda', label: 'Hakkımda' },
  { to: '/laboratuvar', label: 'Laboratuvar' },
  { to: '/iletisim', label: 'İletişim' },
];

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Recep Öztürk — ana sayfa">
      <span className="logo-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="logo-word">recep öztürk<em>.</em></span>
    </Link>
  );
}

function useClock() {
  const fmt = () => new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 20000); return () => clearInterval(id); }, []);
  return t;
}

export function Header() {
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); setMega(false); }, [loc.pathname]);
  useEffect(() => { document.body.classList.toggle('no-scroll', open); }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onS = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 300 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setMega(false); } };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);

  const inServices = services.some(s => loc.pathname.startsWith(s.path));

  return (
    <>
      <a href="#icerik" className="skip-link">İçeriğe geç</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open && !mega ? 'is-hidden' : ''} ${open ? 'is-menu' : ''}`}>
        <div className="header-inner">
          <Logo />
          <nav className="desk-nav" aria-label="Ana menü" onMouseLeave={() => setMega(false)}>
            <button className={`nav-link ${inServices ? 'is-active' : ''}`} aria-expanded={mega} aria-controls="mega"
              onMouseEnter={() => setMega(true)} onFocus={() => setMega(true)} onClick={() => setMega(v => !v)}>
              Hizmetler <span className="nav-plus" aria-hidden="true">{mega ? '–' : '+'}</span>
            </button>
            {mainLinks.map(l => <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} onFocus={() => setMega(false)}>{l.label}</NavLink>)}
            <AnimatePresence>
              {mega && (
                <motion.div id="mega" className="mega" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25, ease }}>
                  {services.map((s, i) => (
                    <Link key={s.slug} to={s.path} className="mega-item" style={{ '--c': s.color }}>
                      <span className="mega-no">{s.no}</span>
                      <span className="mega-swatch" aria-hidden="true" />
                      <strong>{s.name}</strong>
                      <small>{s.line}</small>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
          <div className="header-cta">
            <Magnetic><Link to="/iletisim" className="btn btn-ink btn-sm">Birlikte çalışalım <ArrowUpRight size={15} /></Link></Magnetic>
          </div>
          <button className={`burger ${open ? 'is-open' : ''}`} aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
            <span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menü"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: .6, ease }}>
            <div className="mm-group">
              <span className="mm-label">Hizmetler</span>
              {services.map((s, i) => (
                <motion.div key={s.slug} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .04, ease }}>
                  <Link to={s.path} className="mm-service" style={{ '--c': s.color }}><i />{s.name}</Link>
                </motion.div>
              ))}
            </div>
            <div className="mm-group mm-main">
              {[{ to: '/', label: 'Ana Sayfa' }, ...mainLinks].map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 + i * .05, ease }}>
                  <NavLink to={l.to} end className={({ isActive }) => `mm-link ${isActive ? 'is-active' : ''}`}>{l.label}</NavLink>
                </motion.div>
              ))}
            </div>
            <div className="mm-foot">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href="tel:+905345206939">{profile.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const time = useClock();
  return (
    <footer className="site-footer">
      <Link to="/iletisim" className="footer-band" data-cursor="Yaz bize">
        <Marquee speed={28}>
          {['Bir fikriniz mi var?', 'Hadi konuşalım', 'Bir fikriniz mi var?', 'Hadi konuşalım'].map((t, i) => <span key={i} className="fb-item">{t}<i aria-hidden="true">✺</i></span>)}
        </Marquee>
      </Link>
      <div className="footer-grid wrap">
        <div className="footer-intro">
          <Logo />
          <p>Düzce’de yaşayan bilgisayar mühendisi. Tasarımı, kodu ve yayını tek elden düşünüyorum — şablon yok, kopya yok.</p>
          <div className="footer-clock"><span className="pulse" /> Düzce, TR — {time}</div>
        </div>
        <div className="footer-col">
          <h3>Hizmetler</h3>
          {services.map(s => <Link key={s.slug} to={s.path}>{s.name}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Site</h3>
          <Link to="/projeler">Projeler</Link><Link to="/hakkimda">Hakkımda</Link><Link to="/laboratuvar">Laboratuvar</Link><Link to="/iletisim">İletişim</Link><Link to="/panel">Panel</Link>
        </div>
        <div className="footer-col">
          <h3>Ulaşın</h3>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="tel:+905345206939">{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <div className="footer-giant wrap" aria-hidden="true">
        {'recep öztürk.'.split('').map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>)}
      </div>
      <div className="footer-base wrap">
        <span>© {new Date().getFullYear()} {brand.name}. Tüm hakları saklıdır.</span>
        <span>Bu siteyi de kendim tasarlayıp kodladım.</span>
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Yukarı <ArrowUp size={14} /></button>
      </div>
    </footer>
  );
}

/** Rota değişiminde perde geçişi + sayfa başına kaydırma. */
export function PageCurtain({ label }) {
  return (
    <motion.div className="curtain" aria-hidden="true" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: .7, ease, delay: .1 }}>
      <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: .25, delay: .1 }}>{label}</motion.span>
    </motion.div>
  );
}
