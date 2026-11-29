import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Paintbrush, X, RotateCcw } from 'lucide-react';
import { palettes, papers, fonts, useTheme, setTheme, resetTheme, isDefaultTheme } from '../lib/theme';

/** Remix kontrolleri: hem yüzen panelde hem ana sayfadaki bölümde kullanılır. */
export function RemixControls({ compact = false }) {
  const t = useTheme();
  return (
    <div className={`rmx ${compact ? 'rmx-compact' : ''}`}>
      <div className="rmx-row">
        <span className="rmx-label">Palet</span>
        <div className="rmx-opts">
          {Object.entries(palettes).map(([k, p]) => (
            <button key={k} type="button" className={`rmx-pal ${t.palette === k ? 'is-on' : ''}`} aria-pressed={t.palette === k} onClick={() => setTheme({ palette: k })} title={p.name}>
              <span aria-hidden="true">{p.c.slice(0, 4).map(c => <i key={c} style={{ background: c }} />)}</span><small>{p.name}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="rmx-row">
        <span className="rmx-label">Zemin</span>
        <div className="rmx-opts">
          {Object.entries(papers).map(([k, p]) => (
            <button key={k} type="button" className={`rmx-chip ${t.paper === k ? 'is-on' : ''}`} aria-pressed={t.paper === k} onClick={() => setTheme({ paper: k })}>
              <i style={{ background: p.c[0] }} aria-hidden="true" />{p.name}
            </button>
          ))}
        </div>
      </div>
      <div className="rmx-row">
        <span className="rmx-label">Başlık yazısı</span>
        <div className="rmx-opts">
          {Object.entries(fonts).map(([k, f]) => (
            <button key={k} type="button" className={`rmx-chip ${t.font === k ? 'is-on' : ''}`} aria-pressed={t.font === k} onClick={() => setTheme({ font: k })} style={{ fontFamily: f.css }}>
              Aa {f.name}
            </button>
          ))}
        </div>
      </div>
      <div className="rmx-row rmx-row-inline">
        <button type="button" className={`rmx-toggle ${t.motion ? 'is-on' : ''}`} aria-pressed={t.motion} onClick={() => setTheme({ motion: !t.motion })}>
          <i aria-hidden="true" /> Animasyonlar {t.motion ? 'açık' : 'kapalı'}
        </button>
        <button type="button" className="rmx-reset" onClick={resetTheme} disabled={isDefaultTheme(t)}><RotateCcw size={14} /> Orijinale dön</button>
      </div>
    </div>
  );
}

/** Ekranın köşesinde duran remix düğmesi + paneli. */
export function RemixDock() {
  const [open, setOpen] = useState(false);
  const t = useTheme();
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey); window.addEventListener('remix:open', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('remix:open', onOpen); };
  }, []);
  return (
    <div className="rmx-dock">
      <AnimatePresence>
        {open && (
          <motion.div className="rmx-panel" role="dialog" aria-label="Siteyi remixle" initial={{ opacity: 0, y: 16, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .97 }} transition={{ duration: .25 }}>
            <div className="rmx-head"><strong>Siteyi remixle</strong><button type="button" onClick={() => setOpen(false)} aria-label="Kapat"><X size={18} /></button></div>
            <p className="rmx-note">Bu sitenin tasarım sistemi değişkenlerle kurulu. Değiştir — tercihin bu tarayıcıda kalır.</p>
            <RemixControls compact />
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" className={`rmx-fab ${!isDefaultTheme(t) ? 'is-changed' : ''}`} onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="Siteyi remixle">
        <Paintbrush size={18} /><span>Remix</span>
      </button>
    </div>
  );
}
