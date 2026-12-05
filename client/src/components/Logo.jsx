import React, { useId } from 'react';

/**
 * Recep Öztürk logosu: "rö" monogramı.
 * r'nin gövdesi ve ö'nün halkası tek çizgi kalınlığında; yuvarlatılmış kare çerçeve ve
 * mavi→turkuaz geçişli kontur. Yüklenirken çizgiler "çizilerek" belirir.
 */
export function LogoMark({ size = 36, animated = true, className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`logo-mark ${animated ? 'is-anim' : ''} ${className}`} width={size} height={size} viewBox="0 0 48 48" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent, #8aa4ff)" />
          <stop offset="1" stopColor="var(--accent-2, #5eead4)" />
        </linearGradient>
      </defs>
      <rect className="lm-frame" x="2" y="2" width="44" height="44" rx="13" fill="var(--logo-bg, #11141b)" stroke={`url(#g${id})`} strokeWidth="1.5" pathLength="1" />
      <g fill="none" stroke={`url(#g${id})`} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="lm-stroke" d="M14.5 34V20" pathLength="1" />
        <path className="lm-stroke lm-d1" d="M14.5 25.5c0-3.8 2.6-6 6.6-6" pathLength="1" />
        <circle className="lm-stroke lm-d2" cx="29.5" cy="27.5" r="6.5" pathLength="1" transform="rotate(-90 29.5 27.5)" />
      </g>
      <g fill={`url(#g${id})`} className="lm-dots">
        <circle cx="26.6" cy="14.6" r="1.9" />
        <circle cx="32.4" cy="14.6" r="1.9" />
      </g>
    </svg>
  );
}

export function Logo({ name = 'Recep Öztürk' }) {
  return (
    <span className="logo-lockup">
      <LogoMark />
      <span className="logo-word">{name}<span className="logo-cursor" aria-hidden="true">_</span></span>
    </span>
  );
}
