// Dijital imza: bir isimden deterministik bir şekil kompozisyonu üretir.
// Aynı isim her zaman aynı imzayı verir; "tuz" (salt) değeri varyasyon üretir.

function hash(str) {
  let h = 2166136261;
  for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const SHAPES = ['circle', 'quarter', 'half', 'square', 'tri', 'stripes', 'ring', 'arch', 'dots', 'plus'];
export const COLORS = ['var(--tomato)', 'var(--sun)', 'var(--cobalt)', 'var(--mint)', 'var(--blush)', 'var(--ink)', 'var(--paper)'];

export function makeSignature(name, { cols = 4, rows = 4, salt = 0 } = {}) {
  const clean = (name || '').trim().toLocaleLowerCase('tr') || 'merhaba';
  const r = rng(hash(clean + '#' + salt));
  const cells = [];
  for (let i = 0; i < cols * rows; i++) {
    const bg = Math.floor(r() * COLORS.length);
    let fg = Math.floor(r() * COLORS.length); if (fg === bg) fg = (fg + 2) % COLORS.length;
    cells.push({ shape: SHAPES[Math.floor(r() * SHAPES.length)], bg: COLORS[bg], fg: COLORS[fg], rot: Math.floor(r() * 4) * 90 });
  }
  return { cols, rows, cells, seed: clean };
}

/** Tek hücrenin SVG içeriği (100×100 koordinat sistemi). */
export function shapeMarkup(shape) {
  switch (shape) {
    case 'circle': return '<circle cx="50" cy="50" r="38"/>';
    case 'quarter': return '<path d="M0 0 H100 A100 100 0 0 1 0 100 Z"/>';
    case 'half': return '<path d="M0 50 A50 50 0 0 1 100 50 Z"/>';
    case 'square': return '<rect x="22" y="22" width="56" height="56"/>';
    case 'tri': return '<path d="M0 100 L100 100 L0 0 Z"/>';
    case 'stripes': return '<rect y="8" width="100" height="14"/><rect y="43" width="100" height="14"/><rect y="78" width="100" height="14"/>';
    case 'ring': return '<path fill-rule="evenodd" d="M50 10a40 40 0 1 1 0 80a40 40 0 1 1 0-80zm0 22a18 18 0 1 0 0 36a18 18 0 1 0 0-36z"/>';
    case 'arch': return '<path d="M15 100 V50 A35 35 0 0 1 85 50 V100 Z"/>';
    case 'dots': return '<circle cx="25" cy="25" r="11"/><circle cx="75" cy="25" r="11"/><circle cx="25" cy="75" r="11"/><circle cx="75" cy="75" r="11"/>';
    case 'plus': return '<rect x="38" y="10" width="24" height="80"/><rect x="10" y="38" width="80" height="24"/>';
    default: return '';
  }
}

/** İndirme için CSS değişkenleri çözülmüş, tek parça SVG metni üretir. */
export function signatureSVG(sig, resolve = (c) => c) {
  const cell = 100;
  const body = sig.cells.map((c, i) => {
    const x = (i % sig.cols) * cell, y = Math.floor(i / sig.cols) * cell;
    return `<g transform="translate(${x} ${y})"><rect width="100" height="100" fill="${resolve(c.bg)}"/><g fill="${resolve(c.fg)}" transform="rotate(${c.rot} 50 50)">${shapeMarkup(c.shape)}</g></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sig.cols * cell} ${sig.rows * cell}" width="${sig.cols * cell * 2}" height="${sig.rows * cell * 2}">${body}</svg>`;
}
export function cssVarResolver() {
  const cs = getComputedStyle(document.documentElement);
  return (c) => { const m = /var\((--[\w-]+)\)/.exec(c); return m ? (cs.getPropertyValue(m[1]).trim() || '#000') : c; };
}
