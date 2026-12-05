import { useEffect } from 'react';
import { BASE, SITE_URL } from './config';

export function slugify(s = '') {
  return s.toString().replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
}
export function domainOf(url = '') { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } }
export function initials(name = '?') { return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

/** İçerikteki göreli yolu (ör. "uploads/a.jpg") sitenin tam adresine çevirir. */
export function asset(p) {
  if (!p) return '';
  return /^(https?:|data:|blob:)/.test(p) ? p : BASE + p.replace(/^\//, '');
}

/** Panelden görsel yüklenmemiş projeler için canlı sitenin ilk ekran görüntüsü. */
export function projectImage(project) {
  if (project.image) return asset(project.image);
  if (!project.url) return '';
  return `https://image.thum.io/get/width/1000/crop/640/noanimate/${project.url}`;
}

export function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000;
  if (d < 1) return 'bugün';
  if (d < 2) return 'dün';
  if (d < 30) return `${Math.floor(d)} gün önce`;
  if (d < 365) return `${Math.floor(d / 30)} ay önce`;
  return `${Math.floor(d / 365)} yıl önce`;
}

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}
export function useSeo({ title, description, path }) {
  useEffect(() => {
    if (title) { document.title = title; setMeta('property', 'og:title', title); }
    if (description) { setMeta('name', 'description', description); setMeta('property', 'og:description', description); }
    if (path != null) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
      link.href = SITE_URL + path + (path.endsWith('/') ? '' : '/');
    }
  }, [title, description, path]);
}
