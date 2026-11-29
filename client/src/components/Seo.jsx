import { useEffect } from 'react';

const SITE = 'https://ozturkrecep8118.github.io/recep-portfolio';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

/** Sayfa başlığı, açıklama, canonical ve Open Graph etiketlerini günceller. */
export function useSeo({ title, description, path }) {
  useEffect(() => {
    if (title) { document.title = title; setMeta('property', 'og:title', title); setMeta('name', 'twitter:title', title); }
    if (description) { setMeta('name', 'description', description); setMeta('property', 'og:description', description); setMeta('name', 'twitter:description', description); }
    if (path != null) {
      const href = SITE + path + (path.endsWith('/') ? '' : '/');
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
      link.href = href; setMeta('property', 'og:url', href);
    }
  }, [title, description, path]);
}
