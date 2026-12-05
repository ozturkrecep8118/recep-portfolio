import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/recep-portfolio/';
const SITE = 'https://ozturkrecep8118.github.io/recep-portfolio';

// Statik barındırmada (GitHub Pages) her rota için ayrı başlık/açıklamaya sahip bir index.html üretir.
// Bilgiler public/content.json'dan (panelin düzenlediği dosya) okunur; panel her kaydettiğinde
// GitHub Actions siteyi yeniden derlediği için bu meta etiketleri de güncel kalır.
function staticRoutes() {
  return {
    name: 'static-routes',
    apply: 'build',
    closeBundle() {
      const out = path.resolve('dist');
      const htmlPath = path.join(out, 'index.html');
      if (!fs.existsSync(htmlPath)) return;
      const c = JSON.parse(fs.readFileSync(path.resolve('public/content.json'), 'utf8'));
      const p = c.profile;
      const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const cut = (s = '') => (s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, '') + '…' : s);
      const featured = c.projects.filter(x => x.featured).map(x => x.title).join(', ');
      const routes = {
        '/': { title: `${p.name} | ${p.headline}`, description: cut(p.summary) },
        '/hakkimda': { title: `Hakkımda | ${p.name}`, description: cut(p.summary) },
        '/projeler': { title: `Projeler | ${p.name}`, description: cut(`${c.projects.length} proje: ${featured} ve diğerleri.`) },
        '/github': { title: `GitHub | ${p.name}`, description: `${p.name} — GitHub üzerindeki herkese açık depolar.` },
        '/oyun': { title: `Kod Oyunu | ${p.name}`, description: 'Kod yazarak oyna: hız yarışında yazdıkça ekranın rengi değişir, tema editöründe siteyi yeniden boya, bug avında hatayı bul.' },
        '/iletisim': { title: `İletişim | ${p.name}`, description: `${p.name} ile iletişime geçin: e-posta, telefon, LinkedIn ve GitHub.` },
      };
      const html = fs.readFileSync(htmlPath, 'utf8');
      const render = (route, { title, description }) => html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(description)}"`)
        .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
        .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(description)}"`)
        .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${SITE}${route === '/' ? '/' : route + '/'}"`);
      for (const [route, seo] of Object.entries(routes)) {
        if (route === '/') { fs.writeFileSync(htmlPath, render(route, seo)); continue; }
        const dir = path.join(out, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), render(route, seo));
      }
      const noindex = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"');
      fs.writeFileSync(path.join(out, '404.html'), noindex);
      fs.mkdirSync(path.join(out, 'panel'), { recursive: true });
      fs.writeFileSync(path.join(out, 'panel', 'index.html'), noindex.replace(/<title>[\s\S]*?<\/title>/, `<title>Panel | ${esc(p.name)}</title>`));
      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(path.join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(routes).map(r => `  <url><loc>${SITE}${r === '/' ? '/' : r + '/'}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${BASE}panel\nSitemap: ${SITE}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
  server: { port: 5173 },
});
