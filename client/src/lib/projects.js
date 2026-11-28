export function slugify(s='') {
  return s.toString().toLowerCase()
    .replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80);
}
export function domainOf(url=''){ try { return new URL(url).hostname.replace(/^www\./,''); } catch { return ''; } }
export function projectSlug(p){ return p.slug || slugify(p.title || 'proje'); }
export function screenshotUrl(url){
  if(!url || url==='#') return '';
  return `https://image.thum.io/get/width/1200/crop/750/noanimate/${url}`;
}
export function faviconUrl(url){
  const d=domainOf(url); return d?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=128`:'';
}
export function initials(name='?'){ return name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
