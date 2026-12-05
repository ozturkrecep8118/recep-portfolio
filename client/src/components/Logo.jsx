import React, { useId } from 'react';

/**
 * Recep Öztürk logosu.
 * Geçişli kare içinde "R"; sağ üstteki iki nokta Ö'nün noktaları, sağ alttaki blok terminal imleci.
 * Yüklenirken R çizilir, noktalar belirir, imleç yanıp söner. Renkler temanın vurgu renklerini izler.
 */
export function LogoMark({ size = 36, animated = true, className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`logo-mark ${animated ? 'is-anim' : ''} ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent, #8aa4ff)" />
          <stop offset="1" stopColor="var(--accent-2, #5eead4)" />
        </linearGradient>
        <radialGradient id={`h${id}`} cx="12" cy="6" r="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect className="lm-tile" x="2" y="2" width="44" height="44" rx="13" fill={`url(#g${id})`} />
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#h${id})`} />
      <g fill="none" stroke="#07080b" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path className="lm-stroke" d="M14 35V13h7.5a6.5 6.5 0 0 1 0 13H14" pathLength="1" />
        <path className="lm-stroke lm-d1" d="M21 26l8 9" pathLength="1" />
      </g>
      <g fill="#07080b">
        <circle className="lm-dot" cx="31" cy="13.5" r="2.3" />
        <circle className="lm-dot lm-dot2" cx="37" cy="13.5" r="2.3" />
        <rect className="lm-cursor" x="33.5" y="31" width="6.5" height="4" rx="1.2" />
      </g>
    </svg>
  );
}

export function Logo({ name = 'Recep Öztürk' }) {
  const [first, ...rest] = name.split(' ');
  return (
    <span className="logo-lockup">
      <LogoMark />
      <span className="logo-word"><b>{first}</b> {rest.join(' ')}</span>
    </span>
  );
}
