import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { nav, navExtra, now } from '../data/site';
import { profile } from '../data/profile';
import { makeSignature, shapeMarkup } from '../lib/signature';
import { Magnetic, Marquee, ease } from './motion';

/** Logo işareti: adımdan üretilen dijital imzanın 2×2'lik kesiti. */
export function Mark({ size = 30 }) {
  const sig = useMemo(() => makeSignature(profile.name, { cols: 2, rows: 2 }), []);
  return (
    <span className="mark-sig" style={{ width: size, height: size }} aria-hidden="true">
      {sig.cells.map((c, i) => <svg key={i} viewBox="0 0 100 100" style={{ background: c.bg, fill: c.fg, transform: `rotate(${c.rot}deg)` }} dangerouslySetInnerHTML={{ __html: shapeMarkup(c.shape) }} />)}
    </span>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Recep Öztürk — ana sayfa">
      <Mark />
      <span className="logo-word">recep öztürk<em>.</em></span>
    </Link>
  );
}

export function useClock() {
  const fmt = () => new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 20000); return () => clearInterval(id); }, []);
  return t;
}

export function Header() {
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); }, [loc.pathname]);
  useEffect(() => { document.body.classList.toggle('no-scroll', open); }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onS = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y > 300 && y > last + 4) setHidden(true);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a href="#icerik" className="skip-link">İçeriğe geç</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-menu' : ''}`}>
        <div className="header-inner">
          <Logo />
          <nav className="desk-nav" aria-label="Ana menü">
            {nav.filter(l => l.to !== '/iletisim').map(l => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>{l.label}</NavLink>
            ))}
          </nav>
          <div className="header-cta">
            <Magnetic><Link to="/iletisim" className="btn btn-ink btn-sm">Merhaba de <ArrowUpRight size={15} /></Link></Magnetic>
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
            <div className="mm-group mm-main">
              {[{ to: '/', label: 'Ana Sayfa' }, ...nav, ...navExtra].map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 + i * .05, ease }}>
                  <NavLink to={l.to} end className={({ isActive }) => `mm-link ${isActive ? 'is-active' : ''}`}><small>{String(i).padStart(2, '0')}</small>{l.label}</NavLink>
                </motion.div>
              ))}
            </div>
            <div className="mm-foot">
              <span className="mm-now"><span className="pulse" /> {now.status}</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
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
      <Link to="/iletisim" className="footer-band" data-cursor="Yaz bana">
        <Marquee speed={28}>
          {['Bir fikrin mi var?', 'Merhaba de', 'Bir fikrin mi var?', 'Merhaba de'].map((t, i) => <span key={i} className="fb-item">{t}<i aria-hidden="true">✺</i></span>)}
        </Marquee>
      </Link>
      <div className="footer-grid wrap">
        <div className="footer-intro">
          <Logo />
          <p>Düzce’de yaşayan bir bilgisayar mühendisiyim. Güzel görünen ve düzgün çalışan web işleri yapıyorum.</p>
          <div className="footer-clock"><span className="pulse" /> Düzce, TR — {time}</div>
        </div>
        <div className="footer-col">
          <h3>Site</h3>
          {[...nav, ...navExtra].map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Bağlantılar</h3>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>E-posta</a>
          <a href="tel:+905345206939">{profile.phone}</a>
        </div>
        <div className="footer-col">
          <h3>Şu an</h3>
          <span className="footer-now">{now.status}</span>
          <span className="footer-now muted-light">Öğreniyorum: {now.learning}</span>
          <button type="button" className="footer-remix" onClick={() => window.dispatchEvent(new Event('remix:open'))}>Bu siteyi remixle →</button>
        </div>
      </div>
      <div className="footer-giant wrap" aria-hidden="true">
        {'recep öztürk.'.split('').map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>)}
      </div>
      <div className="footer-base wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Bu siteyi kendim tasarlayıp kodladım · <Link to="/panel">Panel</Link></span>
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Yukarı <ArrowUp size={14} /></button>
      </div>
    </footer>
  );
}

/** Rota değişiminde perde geçişi. */
export function PageCurtain({ label }) {
  return (
    <motion.div className="curtain" aria-hidden="true" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: .7, ease, delay: .1 }}>
      <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: .25, delay: .1 }}>{label}</motion.span>
    </motion.div>
  );
}
