import { useSyncExternalStore } from 'react';

// Site remix motoru: tüm sitenin renklerini, zemin tonunu, başlık yazı tipini ve hareket tercihini
// CSS değişkenleriyle anında değiştirir. Tercih yalnızca bu tarayıcıda (localStorage) saklanır.

export const palettes = {
  kor: { name: 'Kor', c: ['#FF4F2B', '#FFC22E', '#2B45F5', '#A9DEC0', '#F6C6B4'] },
  okyanus: { name: 'Okyanus', c: ['#0E7C86', '#F2C14E', '#1D3557', '#9ED8DB', '#F4D6CC'] },
  orman: { name: 'Orman', c: ['#2F6B4F', '#E3B23C', '#3D405B', '#B8D8BA', '#EFD9CE'] },
  gunbatimi: { name: 'Gün batımı', c: ['#D62828', '#F77F00', '#003049', '#FCBF49', '#EAE2B7'] },
  mono: { name: 'Mürekkep', c: ['#17140F', '#D8D2C4', '#3D372E', '#E9E4DA', '#CFC7B8'] },
};
export const papers = {
  kagit: { name: 'Kâğıt', c: ['#F4F0E8', '#EAE4D8', '#DFD7C7', '#FFFDF8'] },
  beyaz: { name: 'Beyaz', c: ['#FFFFFF', '#F1F1EF', '#E2E1DD', '#FFFFFF'] },
  kum: { name: 'Kum', c: ['#EFE3CF', '#E4D5BC', '#D6C3A3', '#FBF4E8'] },
};
export const fonts = {
  grotesk: { name: 'Grotesk', css: "'Bricolage Grotesque', 'Helvetica Neue', Arial, sans-serif" },
  serif: { name: 'Serif', css: "'Instrument Serif', Georgia, serif" },
  mono: { name: 'Mono', css: "'JetBrains Mono', ui-monospace, monospace" },
};

const KEY = 'ro-theme-v1';
const DEFAULT = { palette: 'kor', paper: 'kagit', font: 'grotesk', motion: true };
const subs = new Set();
let state = (() => { try { return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULT; } })();

function apply(s) {
  if (typeof document === 'undefined') return;
  const r = document.documentElement.style;
  const p = (palettes[s.palette] || palettes.kor).c;
  ['--tomato', '--sun', '--cobalt', '--mint', '--blush'].forEach((v, i) => r.setProperty(v, p[i]));
  const pp = (papers[s.paper] || papers.kagit).c;
  ['--paper', '--paper-2', '--paper-3', '--white'].forEach((v, i) => r.setProperty(v, pp[i]));
  r.setProperty('--f-display', (fonts[s.font] || fonts.grotesk).css);
  document.documentElement.dataset.font = s.font;
  document.documentElement.classList.toggle('no-motion', !s.motion);
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = pp[0];
}
export function initTheme() { apply(state); }
export function getTheme() { return state; }
export function setTheme(patch) {
  state = { ...state, ...patch };
  apply(state);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  subs.forEach(f => f());
}
export function resetTheme() { setTheme(DEFAULT); }
export function isDefaultTheme(s = state) { return Object.keys(DEFAULT).every(k => DEFAULT[k] === s[k]); }
export function useTheme() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, getTheme, getTheme);
}
