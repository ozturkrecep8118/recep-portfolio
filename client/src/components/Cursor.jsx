import { useEffect, useRef } from 'react';

/** Özel imleç: data-cursor="Etiket" taşıyan elemanların üzerinde büyür ve etiket gösterir.
 *  Dokunmatik cihazlarda ve hareket azaltma tercihinde devre dışı. */
export default function Cursor() {
  const dot = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia('(pointer:fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    const el = dot.current; document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, cx = x, cy = y, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest?.('[data-cursor]');
      const label = t?.getAttribute('data-cursor') || '';
      el.dataset.label = label;
      el.classList.toggle('is-label', !!label);
      el.classList.toggle('is-link', !label && !!e.target.closest?.('a,button,[role="button"],input,select,textarea,label'));
    };
    const loop = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; el.style.transform = `translate3d(${cx}px,${cy}px,0)`; raf = requestAnimationFrame(loop); };
    const down = () => el.classList.add('is-down'), up = () => el.classList.remove('is-down');
    const out = () => { x = -100; y = -100; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', out);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); document.removeEventListener('pointerleave', out); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  return <div ref={dot} className="cursor" aria-hidden="true" />;
}
