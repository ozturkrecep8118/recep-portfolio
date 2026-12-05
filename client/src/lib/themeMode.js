import { useEffect, useState } from 'react';

export const currentTheme = () => document.documentElement.dataset.theme || 'dark';

export function setTheme(next) {
  const apply = () => { document.documentElement.dataset.theme = next; };
  try { localStorage.setItem('ro-theme', next); } catch {}
  // Destekleyen tarayıcılarda tema geçişi daire şeklinde yayılır.
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
  else apply();
}

export const toggleTheme = () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark');

export function useTheme() {
  const [theme, set] = useState(currentTheme);
  useEffect(() => {
    const mo = new MutationObserver(() => set(currentTheme()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return [theme, toggleTheme];
}
