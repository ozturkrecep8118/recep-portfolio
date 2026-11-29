export function slugify(s = '') {
  return s.toString().replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/İ/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
}
export function domainOf(url = '') { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } }
export function projectSlug(p) { return p.slug || slugify(p.title || 'proje'); }
export function screenshotUrl(url, { width = 1200, crop = 750 } = {}) {
  if (!url || url === '#') return '';
  return `https://image.thum.io/get/width/${width}/crop/${crop}/noanimate/${url}`;
}
export function faviconUrl(url) {
  const d = domainOf(url); return d ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=128` : '';
}
export function initials(name = '?') { return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

/* Sektör sınıflandırması: proje başlığından türetilir (veri setinde tür alanı tekdüze). */
const SECTORS = [
  { key: 'Kamu & Sivil Toplum', color: 'var(--cobalt)', re: /belediye|derne[gğ]i|oda(s|lar)|birli[gğ]i|vakf|konsoloslu|cemiyet|gönüllü|kulüb|teknokent|kalkınma|perder|müsiad/i },
  { key: 'Sanayi & Üretim', color: 'var(--tomato)', re: /makin|mühendis|metal|alümin|aluminium|aluform|çelik|steel|döküm|kalıp|jenerat|vinç|filtras|mekatro|enerj|energy|petrol|elektrik|ambalaj|kimya|izolasyon|teknik|prefabrik|hafriyat|osb|gosb|dosb|asansör|havaland|soğutma|klima|apcon|spi|teslasan|label|kopalit|procarmat|hempel|pur |tekstil|branda|örtsan|triest/i },
  { key: 'Yapı & Mekân', color: 'var(--sun)', re: /inşa|insa|işaat|yapı|mimar|boya|dekor|gayrimenkul|emlak|mobilya|möbel|orman|ahşap|wood|mercanlar|avize|kış bahçesi|sera|kum mob|forofis|ofis|office/i },
  { key: 'Yeme & İçme', color: 'var(--tomato)', re: /gıda|lokanta|restaurant|restoran|cafe|kahve|fırın|unlu|pizza|burger|baklava|pastac|pişmaniye|chocolate|yemek|mutfak|kueche|küche|zeytin|yumurta|mısır|drink|gazoz|market|petek|mangal|kırmızı beyaz|farm/i },
  { key: 'Turizm & Etkinlik', color: 'var(--mint)', re: /otel|hotel|düğün|organizasyon|fuar|transfer|turizm|rent|kiralama|caravan|camp|yayla|park|kır bahçesi|kalacak|tatil/i },
  { key: 'Lojistik & Otomotiv', color: 'var(--cobalt)', re: /lojistik|tedarik|taşıma|transcom|oto|filo|sürücü|trade|ticaret/i },
  { key: 'Sağlık & Yaşam', color: 'var(--mint)', re: /medikal|tıp|diyet|sağlık|laboratuvar|veteriner|biyomedikal|pilates|bioenerji|osgb|organicure|temizlik/i },
  { key: 'Finans & Danışmanlık', color: 'var(--blush)', re: /sigorta|müşavir|döviz|kuyumcu|sarraf|menajer|danışman|reklam|medya|tv|dergi|bilişim|web tasar|ofset|eğitim|anaokul/i },
];
export function sectorOf(p) {
  const t = `${p.title} ${p.url || ''}`;
  const s = SECTORS.find(s => s.re.test(t));
  return s ? s.key : 'Marka & Kişisel';
}
export function sectorColor(key) {
  return (SECTORS.find(s => s.key === key) || { color: 'var(--paper-3)' }).color;
}
export const SECTOR_KEYS = [...SECTORS.map(s => s.key), 'Marka & Kişisel'];

// Not: Servisin "fullpage" modu bu sitelerde bozuk sonuç veriyor (kahraman alanını esnetiyor,
// alt içerik çizilmiyor). Bu yüzden yalnızca güvenilir ilk ekran görüntüleri kullanılır.

/** Gerçek mobil ilk ekran (390px görünüm genişliği). */
export function mobileShotUrl(url) {
  if (!url || url === '#') return '';
  return `https://image.thum.io/get/width/400/crop/860/viewportWidth/390/noanimate/${url}`;
}
/** Gerçek tablet ilk ekranı (820px görünüm genişliği). */
export function tabletShotUrl(url) {
  if (!url || url === '#') return '';
  return `https://image.thum.io/get/width/600/crop/1100/viewportWidth/820/noanimate/${url}`;
}
