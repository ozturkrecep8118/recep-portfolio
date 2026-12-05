import React, { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

// Her yerden tetiklenebilen görsel efektler: fx('matrix') / fx('confetti')
export const fx = (name, opts = {}) => window.dispatchEvent(new CustomEvent('ro-fx', { detail: { name, ...opts } }));

const accent = () => {
  const cs = getComputedStyle(document.documentElement);
  return [cs.getPropertyValue('--accent').trim() || '#8aa4ff', cs.getPropertyValue('--accent-2').trim() || '#5eead4'];
};

function runMatrix(canvas, done) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
  const size = 16, cols = Math.ceil(W / size);
  const drops = Array.from({ length: cols }, () => Math.random() * -50);
  const chars = 'アイウエオカキクケコ01<>/{}[]=;$#RÖ'.split('');
  const [c1, c2] = accent();
  const t0 = performance.now(); let raf;
  const frame = (t) => {
    const k = (t - t0) / 1000;
    ctx.fillStyle = 'rgba(5, 6, 9, .12)'; ctx.fillRect(0, 0, W, H);
    ctx.font = `${size}px JetBrains Mono, monospace`;
    drops.forEach((y, i) => {
      ctx.fillStyle = Math.random() > .96 ? '#fff' : (i % 3 ? c1 : c2);
      ctx.fillText(chars[(Math.random() * chars.length) | 0], i * size, y * size);
      drops[i] = y * size > H && Math.random() > .975 ? 0 : y + 1;
    });
    canvas.style.opacity = k > 5.5 ? String(Math.max(0, 1 - (k - 5.5) / 1.2)) : '1';
    if (k < 6.7) raf = requestAnimationFrame(frame); else done();
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runConfetti(canvas, done, { x = innerWidth / 2, y = innerHeight / 3 } = {}) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
  const [c1, c2] = accent();
  const colors = [c1, c2, '#c084fc', '#fbbf24', '#f472b6', '#fff'];
  const parts = Array.from({ length: 160 }, () => {
    const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: 3 + Math.random() * 5, c: colors[(Math.random() * colors.length) | 0], rot: Math.random() * 6, vr: (Math.random() - .5) * .4 };
  });
  const t0 = performance.now(); let raf;
  const frame = (t) => {
    const k = (t - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    parts.forEach(p => {
      p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.max(0, 1 - k / 2.6);
      ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
    });
    if (k < 2.6) raf = requestAnimationFrame(frame); else done();
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function Effects() {
  const [active, setActive] = useState(null);
  const canvas = useRef(null);

  useEffect(() => {
    const on = (e) => { if (!reducedMotion()) setActive({ ...e.detail, key: Math.random() }); };
    window.addEventListener('ro-fx', on);
    let seq = [];
    const key = (e) => {
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) { seq = []; fx('matrix'); }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('ro-fx', on); window.removeEventListener('keydown', key); };
  }, []);

  useEffect(() => {
    if (!active || !canvas.current) return;
    const done = () => setActive(null);
    return active.name === 'matrix' ? runMatrix(canvas.current, done) : runConfetti(canvas.current, done, active);
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvas} className={`fx-canvas fx-${active.name}`} aria-hidden="true" onClick={() => active.name === 'matrix' && setActive(null)} />;
}
