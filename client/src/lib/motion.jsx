import React, { useCallback, useEffect, useRef, useState } from 'react';

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Öğe görünüme girdiğinde bir kez true olur. */
export function useInView({ rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const [el, setEl] = useState(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); if (once) io.disconnect(); }
      else if (!once) setInView(false);
    }, { rootMargin });
    io.observe(el); return () => io.disconnect();
  }, [el, rootMargin, once]);
  return [setEl, inView];
}

/** "2+", "244", "3.52" gibi değerleri görünüme girince sayarak gösterir. */
export function CountUp({ value, duration = 1400 }) {
  const m = String(value).match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  const [ref, inView] = useInView({ rootMargin: '0px' });
  const [shown, setShown] = useState(m ? m[1] + '0' + m[3] : value);
  useEffect(() => {
    if (!m || !inView) return;
    const target = parseFloat(m[2].replace(',', '.'));
    const decimals = (m[2].split(/[.,]/)[1] || '').length;
    if (reducedMotion()) { setShown(value); return; }
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 4);
      setShown(m[1] + (target * eased).toFixed(decimals) + m[3]);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{shown}</span>;
}

/** Fareyi izleyen ışık ve hafif 3B eğim için CSS değişkenleri (--mx, --my, --rx, --ry). */
export function usePointerFx({ tilt = 0 } = {}) {
  const ref = useRef(null);
  const frame = useRef(0);
  const onPointerMove = useCallback((e) => {
    const el = ref.current; if (!el || e.pointerType === 'touch') return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      if (tilt && !reducedMotion()) {
        el.style.setProperty('--rx', `${(0.5 - y) * tilt}deg`);
        el.style.setProperty('--ry', `${(x - 0.5) * tilt}deg`);
      }
    });
  }, [tilt]);
  const onPointerLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
  }, []);
  return { ref, onPointerMove, onPointerLeave };
}

/** Harf harf yükselerek beliren başlık (ekran okuyucular için tam metin aria-label'da). */
export function SplitText({ text, as: Tag = 'span', className = '', delay = 0, step = 35 }) {
  let i = 0;
  return (
    <Tag className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <React.Fragment key={w}>
          {w > 0 && ' '}
          <span className="split-word" aria-hidden="true">
            {[...word].map((ch) => <span className="split-ch" key={i} style={{ animationDelay: `${delay + (i++) * step}ms` }}>{ch}</span>)}
          </span>
        </React.Fragment>
      ))}
    </Tag>
  );
}

/** Terminal satırlarını sırayla yazar. lines: [[komut, çıktı], ...] */
export function useTypewriter(lines, { speed = 38, pause = 420, start = 500 } = {}) {
  const [state, setState] = useState({ line: 0, chars: 0, done: false });
  useEffect(() => {
    if (reducedMotion()) { setState({ line: lines.length, chars: 0, done: true }); return; }
    let line = 0, chars = 0, timer;
    const step = () => {
      if (line >= lines.length) { setState({ line, chars: 0, done: true }); return; }
      const cmd = lines[line][0];
      if (chars < cmd.length) { chars++; setState({ line, chars, done: false }); timer = setTimeout(step, speed + Math.random() * 40); }
      else { line++; chars = 0; setState({ line, chars, done: line >= lines.length }); timer = setTimeout(step, pause); }
    };
    timer = setTimeout(step, start);
    return () => clearTimeout(timer);
  }, [lines.map(l => l.join('|')).join('/')]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}

/** Sonsuz kayan şerit. İçerik iki kez basılır; hover'da durur. */
export function Marquee({ children, speed = 40, reverse = false, className = '' }) {
  return (
    <div className={`marquee ${reverse ? 'is-rev' : ''} ${className}`} style={{ '--speed': `${speed}s` }}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true" ref={el => el && el.setAttribute('inert', '')}>{children}</div>
      </div>
    </div>
  );
}
