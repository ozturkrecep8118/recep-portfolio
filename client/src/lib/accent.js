// Sitenin vurgu renklerini çalışma anında değiştirir (terminal, tema editörü ve kod oyunu kullanır).
// Değerler <html> üzerinde satır içi CSS değişkeni olarak yazılır; koyu/açık temaya göre parlaklık ayarlanır.

const KEY = 'ro-accent';
const root = () => document.documentElement;
const isLight = () => root().dataset.theme === 'light';

export const NAMED = {
  mavi: 228, mor: 265, pembe: 320, kirmizi: 355, 'kırmızı': 355, turuncu: 25, sari: 48, 'sarı': 48,
  yesil: 145, 'yeşil': 145, turkuaz: 172, cyan: 190, lacivert: 222, lime: 90,
};

let current = null; // { a, b, radius } — a/b: CSS renk dizgesi

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgba(color, alpha) {
  if (color.startsWith('#')) { const [r, g, b] = hexToRgb(color); return `rgba(${r}, ${g}, ${b}, ${alpha})`; }
  if (color.startsWith('hsl(')) return color.replace('hsl(', 'hsla(').replace(')', `, ${alpha})`);
  return `color-mix(in srgb, ${color} ${Math.round(alpha * 100)}%, transparent)`;
}

export function hueColors(h) {
  const L = isLight() ? 46 : 74;
  const a = `hsl(${Math.round(h) % 360}, ${isLight() ? 78 : 92}%, ${L}%)`;
  const b = `hsl(${Math.round(h + 55) % 360}, ${isLight() ? 70 : 78}%, ${isLight() ? 38 : 66}%)`;
  return { a, b };
}

function write({ a, b, radius }) {
  const s = root().style;
  if (a) {
    s.setProperty('--accent', a);
    s.setProperty('--accent-soft', rgba(a, isLight() ? .09 : .12));
    s.setProperty('--glow', rgba(a, isLight() ? .14 : .2));
  }
  if (b) s.setProperty('--accent-2', b);
  if (a && b && !isLight()) s.setProperty('--btn-bg', `linear-gradient(135deg, ${a}, ${b})`);
  else s.removeProperty('--btn-bg');
  if (radius != null) s.setProperty('--radius', `${radius}px`); else s.removeProperty('--radius');
}

/** Renkleri uygular. persist=true ise tarayıcıda saklanır. */
export function setAccent(next, { persist = false } = {}) {
  current = { ...current, ...next };
  write(current);
  if (persist) { try { localStorage.setItem(KEY, JSON.stringify(current)); } catch {} }
  window.dispatchEvent(new CustomEvent('ro-accent', { detail: current }));
}

export function setHue(h, opts) {
  setAccent({ ...hueColors(h), hue: h }, opts);
}

export function resetAccent() {
  current = null;
  ['--accent', '--accent-soft', '--glow', '--accent-2', '--btn-bg', '--radius'].forEach(p => root().style.removeProperty(p));
  try { localStorage.removeItem(KEY); } catch {}
  window.dispatchEvent(new CustomEvent('ro-accent', { detail: null }));
}

export const getAccent = () => current;

/** Geçici (saklanmamış) renk denemelerini geri alır; varsa saklanan rengi yeniden uygular. */
export function restoreSavedAccent() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  ['--accent', '--accent-soft', '--glow', '--accent-2', '--btn-bg', '--radius'].forEach(p => root().style.removeProperty(p));
  current = saved;
  if (saved) { if (saved.hue != null) setHue(saved.hue); else write(saved); }
  window.dispatchEvent(new CustomEvent('ro-accent', { detail: current }));
}

/** Sayfa açılışında saklanan rengi yükler; tema değişince ton tabanlı renkleri yeniden hesaplar. */
export function initAccent() {
  try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) { current = saved; write(saved); } } catch {}
  new MutationObserver(() => { if (current?.hue != null) setHue(current.hue); else if (current) write(current); })
    .observe(root(), { attributes: true, attributeFilter: ['data-theme'] });
}

/** "mor", "200", "#ff8800", "rastgele" gibi bir girdiyi renk olarak yorumlar. */
export function parseColorInput(input) {
  const v = input.trim().toLocaleLowerCase('tr');
  if (!v) return null;
  if (v === 'rastgele' || v === 'random') return { hue: Math.floor(Math.random() * 360) };
  if (NAMED[v] != null) return { hue: NAMED[v] };
  if (/^\d{1,3}$/.test(v)) return { hue: +v % 360 };
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(v)) return { hex: v };
  return null;
}

export function applyColorInput(input, opts) {
  const c = parseColorInput(input);
  if (!c) return false;
  if (c.hex) setAccent({ a: c.hex, b: getAccent()?.b || getComputedStyle(root()).getPropertyValue('--accent-2').trim(), hue: null }, opts);
  else setHue(c.hue, opts);
  return true;
}
