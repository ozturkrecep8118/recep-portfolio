import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/recep-portfolio/';
const SITE = 'https://ozturkrecep8118.github.io/recep-portfolio';

// Statik barındırmada (GitHub Pages) her rota için ayrı, doğru başlık ve açıklamaya sahip
// bir index.html üretir; böylece arama motorları ve paylaşım önizlemeleri her sayfayı ayrı görür.
// 404.html, proje detayları gibi dinamik adresler için SPA'yı yükler.
function staticRoutes() {
  return {
    name: 'static-routes',
    apply: 'build',
    async closeBundle() {
      const out = path.resolve('dist');
      const htmlPath = path.join(out, 'index.html');
      if (!fs.existsSync(htmlPath)) return;
      const html = fs.readFileSync(htmlPath, 'utf8');
      const { pageSeo } = await import('./src/data/site.js');
      const { notes } = await import('./src/data/notes.js');
      const { caseByTitle } = await import('./src/data/cases.js');
      const { featuredProjects } = await import('./src/data/profile.js');
      const { projectSlug } = await import('./src/lib/projects.js');
      const { storyOf } = await import('./src/lib/stories.js');
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const routes = { ...pageSeo };
      notes.forEach(n => { routes[`/notlar/${n.slug}`] = { title: `${n.title} | Notlar — Recep Öztürk`, description: n.excerpt }; });
      featuredProjects.forEach(p => { const st = storyOf(p); const c = caseByTitle[p.title]; routes[`/projeler/${projectSlug(p)}`] = { title: `${p.title} — Proje Hikâyesi | Recep Öztürk`, description: (c ? `${c.tagline} ${c.purpose}` : `${st.summary} ${st.need}`).slice(0, 158) }; });
      const render = (route, { title, description }) => html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(description)}"`)
        .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
        .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(description)}"`)
        .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${SITE}${route === '/' ? '/' : route + '/'}"`);
      for (const [route, seo] of Object.entries(routes)) {
        if (route === '/') continue;
        const dir = path.join(out, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), render(route, seo));
      }
      fs.writeFileSync(path.join(out, '404.html'), html.replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"'));
      const urls = ['/', ...Object.keys(routes).filter(r => r !== '/' && r !== '/panel').map(r => r + '/')];
      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(path.join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${BASE}panel\nSitemap: ${SITE}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5055', '/uploads': 'http://localhost:5055' } },
});
