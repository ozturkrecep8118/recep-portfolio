import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ProjectVisual from './ProjectVisual';

/** Mouse'a tepki veren katmanlı hero kompozisyonu: her katman data-depth oranında hareket eder.
 *  Merkezde CSS 3D küp; etrafında gerçek bir proje karesi, palet kartı, grafik kartı ve dönen etiket. */
export default function HeroComposition({ project }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer:fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf, tx = 0, ty = 0, x = 0, y = 0;
    const move = (e) => { tx = (e.clientX / window.innerWidth - .5) * 2; ty = (e.clientY / window.innerHeight - .5) * 2; };
    const loop = () => { x += (tx - x) * .07; y += (ty - y) * .07; el.style.setProperty('--mx', x.toFixed(3)); el.style.setProperty('--my', y.toFixed(3)); raf = requestAnimationFrame(loop); };
    window.addEventListener('pointermove', move, { passive: true }); loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, []);

  return (
    <div className="hc" ref={ref} aria-hidden="true">
      <div className="hc-layer hc-sun" style={{ '--d': -18 }} />
      <div className="hc-layer hc-grid" style={{ '--d': 10 }} />
      <div className="hc-layer hc-shot" style={{ '--d': 26 }}>
        <div className="hc-shot-bar"><i /><i /><i /><span>{project ? new URL(project.url).hostname.replace('www.', '') : ''}</span></div>
        {project && <ProjectVisual project={project} eager width={900} crop={620} />}
      </div>
      <div className="hc-layer hc-cube-wrap" style={{ '--d': 48 }}>
        <div className="hc-cube">
          <i className="f1">rö</i><i className="f2" /><i className="f3" /><i className="f4" /><i className="f5" /><i className="f6" />
        </div>
      </div>
      <div className="hc-layer hc-palette" style={{ '--d': 60 }}>
        <span style={{ background: 'var(--tomato)' }} /><span style={{ background: 'var(--sun)' }} /><span style={{ background: 'var(--cobalt)' }} /><span style={{ background: 'var(--mint)' }} />
        <small>Marka paleti · 04</small>
      </div>
      <div className="hc-layer hc-chart" style={{ '--d': 36 }}>
        <small>Dönüşüm</small>
        <div>{[38, 52, 44, 70, 64, 92].map((h, i) => <motion.i key={i} initial={{ height: '0%' }} animate={{ height: `${h}%` }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1 + i * .08 }} />)}</div>
      </div>
      <div className="hc-layer hc-sticker" style={{ '--d': -30 }}>
        <svg viewBox="0 0 200 200">
          <defs><path id="hc-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" /></defs>
          <text><textPath href="#hc-circle">ŞABLON YOK · KOPYA YOK · SADECE ÖZGÜN İŞ · </textPath></text>
        </svg>
        <b>✺</b>
      </div>
      <div className="hc-layer hc-pointer" style={{ '--d': 70 }}>
        <svg viewBox="0 0 24 24" width="28" height="28"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.2" /></svg>
        <span>siz</span>
      </div>
      <div className="hc-layer hc-squiggle" style={{ '--d': 16 }}>
        <svg viewBox="0 0 160 40"><path d="M2 20 Q 22 2 42 20 T 82 20 T 122 20 T 158 20" /></svg>
      </div>
    </div>
  );
}
