import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const ease = [0.16, 1, 0.3, 1];

/** Görünüme girince yumuşakça yükselen blok. */
export function Reveal({ children, as = 'div', delay = 0, y = 32, className, ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease, delay }} {...rest}>
      {children}
    </M>
  );
}

/** Başlığı kelime kelime maskeden çıkaran tipografi animasyonu.
 *  lines: string[] veya React düğümü dizisi (her eleman bir satır). */
const wordVariants = {
  hidden: { y: '110%' },
  show: (c) => ({ y: '0%', transition: { duration: 1, ease, delay: c } }),
};
export function SplitLines({ lines, as: Tag = 'h2', className = '', delay = 0, stagger = 0.06, immediate = false }) {
  const reduce = useReducedMotion();
  const M = motion[Tag] || motion.h2;
  // Tetikleyici üst öğede: maskelenmiş (görünmeyen) kelimeler IntersectionObserver'ı tetikleyemez.
  const trigger = reduce ? {} : immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -60px 0px' } };
  let i = 0;
  const word = (content, key) => {
    const c = delay + (i++) * stagger;
    return (
      <React.Fragment key={key}>
        <span className="split-mask"><motion.span className="split-word" variants={reduce ? undefined : wordVariants} custom={c}>{content}</motion.span></span>{' '}
      </React.Fragment>
    );
  };
  return (
    <M className={`split ${className}`} {...trigger}>
      {lines.map((line, li) => (
        <span className="split-line" key={li}>
          {typeof line === 'string' ? line.split(' ').map((w, wi) => word(w, wi)) : word(line, 0)}
        </span>
      ))}
    </M>
  );
}

/** İmlece doğru hafifçe çekilen eleman (yalnızca hassas işaretçili cihazlarda). */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer:fine)').matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    const leave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [strength]);
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>;
}

/** Sonsuz kayan şerit. */
export function Marquee({ children, speed = 40, reverse = false, className = '' }) {
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group">{children}</div>
      </div>
    </div>
  );
}
