import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowUpRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, ease } from '../components/motion';
import { ProjectLogo } from '../components/ProjectVisual';
import { BrowserMock, PhoneMock } from '../components/Mockups';
import { CodeRule } from '../components/CodeTexture';
import { CtaBand } from '../components/sections';
import { featuredProjects } from '../data/profile';
import { cases } from '../data/cases';
import { pageSeo } from '../data/site';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf, sectorOf, sectorColor, SECTOR_KEYS, screenshotUrl } from '../lib/projects';

const PAGE = 30;

/** Dev başlık dizini: üzerine gelince imleci takip eden büyük önizleme. */
function FeaturedIndex({ list }) {
  const [hover, setHover] = useState(null);
  const pv = useRef(null);
  const move = (e) => { if (pv.current) pv.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -55%)`; };
  return (
    <section className="fx">
      <div className="wrap">
        <CodeRule text="// öne çıkan projeler" />
        <ol className="fx-list" onPointerMove={move} onPointerLeave={() => setHover(null)}>
          {list.map(({ c, p }, i) => (
            <li key={c.title}>
              <Link to={`/projeler/${projectSlug(p)}`} className={`fx-row ${hover && hover.c.title !== c.title ? 'is-dim' : ''}`} style={{ '--c': c.color }} onPointerEnter={() => setHover({ c, p })} data-cursor="Aç">
                <span className="fx-n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="fx-name">{c.short || c.title}</span>
                <span className="fx-kind">{c.kind}</span>
                <span className="fx-thumb"><PhoneMock project={p} /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="fx-preview" ref={pv} aria-hidden="true">
        <AnimatePresence>
          {hover && (
            <motion.div key={hover.c.title} className="fx-pv" style={{ '--c': hover.c.color }} initial={{ opacity: 0, scale: .85, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: -2 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .35, ease }}>
              <BrowserMock project={hover.p} />
              <span className="fx-pv-tag">{hover.c.tagline}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/** Karışık boyutlu maket mozaiği. */
const tiles = ['t-wide', 't-phone', 't-tall', 't-sq', 't-phone2', 't-wide2', 't-sq2'];
function Bento({ list }) {
  return (
    <section className="bento-sec">
      <div className="wrap">
        <div className="bento-head"><SplitLines className="display-m" lines={['Yakından', 'bak.']} /><p className="muted">Masaüstünde üzerine gel: siteler kendini gezdirir. Telefonlarda gördüğün, sitelerin gerçek mobil görünümü.</p></div>
        <div className="bento">
          {list.map(({ c, p }, i) => {
            const t = tiles[i % tiles.length];
            const phone = t.startsWith('t-phone');
            return (
              <motion.div key={c.title} className={`bt ${t}`} style={{ '--c': c.color }} initial={{ opacity: 0, y: 50, clipPath: 'inset(10% 6% 10% 6%)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease, delay: (i % 3) * .08 }}>
                <Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele">
                  <div className="bt-media">{phone ? <PhoneMock project={p} /> : <BrowserMock project={p} hover ratio={t === 't-tall' ? '3 / 4' : '16 / 10'} />}</div>
                  <div className="bt-cap"><span className="mono">{c.kind}</span><b>{c.short || c.title}</b></div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Archive({ items }) {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [hover, setHover] = useState(null);
  const pv = useRef(null);
  const sector = params.get('sektor') || 'Tümü';
  useEffect(() => { setLimit(PAGE); }, [sector, q]);
  const counts = useMemo(() => { const c = {}; items.forEach(p => { const s = sectorOf(p); c[s] = (c[s] || 0) + 1; }); return c; }, [items]);
  const filtered = useMemo(() => {
    const qq = q.trim().toLocaleLowerCase('tr');
    return items.filter(p => (sector === 'Tümü' || sectorOf(p) === sector) && (!qq || `${p.title} ${p.url} ${sectorOf(p)}`.toLocaleLowerCase('tr').includes(qq)));
  }, [items, sector, q]);
  const setSector = (s) => { const n = new URLSearchParams(params); if (s === 'Tümü') n.delete('sektor'); else n.set('sektor', s); setParams(n, { replace: true }); };
  const move = (e) => { if (pv.current) pv.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`; };

  return (
    <section className="section archive" id="arsiv">
      <div className="wrap">
        <div className="sec-head">
          <div><CodeRule text="// arşiv" /><SplitLines className="display-l" lines={['Görev aldığım', `${items.length} proje.`]} /></div>
          <p className="lead">Ajansta ön yüz, panel ve yayın süreçlerinde çalıştığım kurumsal sitelerin tam listesi. Sektöre göre süz, ara, üzerine gelince önizle.</p>
        </div>
        <div className="pj-sectors" aria-hidden="true">
          {SECTOR_KEYS.filter(k => counts[k]).map(k => <span key={k} style={{ flex: counts[k], background: sectorColor(k) }} />)}
        </div>
        <div className="arc-tools">
          <div className="pj-filters" role="group" aria-label="Sektör filtresi">
            {['Tümü', ...SECTOR_KEYS.filter(k => counts[k])].map(s => (
              <button key={s} type="button" className="chip" aria-pressed={sector === s} onClick={() => setSector(s)} style={{ '--c': s === 'Tümü' ? 'var(--ink)' : sectorColor(s) }}>
                {s !== 'Tümü' && <i className="chip-dot" />}{s}<small>{s === 'Tümü' ? items.length : counts[s]}</small>
              </button>
            ))}
          </div>
          <label className="pj-search"><Search size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Proje ara" aria-label="Projelerde ara" /></label>
        </div>
        <p className="pj-count mono" aria-live="polite">{filtered.length} proje {sector !== 'Tümü' && `· ${sector}`}</p>
        <div className="plist" onPointerMove={move} onPointerLeave={() => setHover(null)}>
          {filtered.slice(0, limit).map((p, i) => (
            <Link key={p.title + i} to={`/projeler/${projectSlug(p)}`} className="plist-row" onPointerEnter={() => setHover(p)} style={{ '--sc': sectorColor(sectorOf(p)) }}>
              <span className="mono">{String(i + 1).padStart(3, '0')}</span>
              <ProjectLogo project={p} size={34} />
              <strong>{p.title}</strong>
              <span className="plist-sector"><i />{sectorOf(p)}</span>
              <span className="plist-domain">{domainOf(p.url)}</span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
          <div className="plist-pv" ref={pv} aria-hidden="true" style={{ opacity: hover ? 1 : 0 }}>
            {hover && <img src={screenshotUrl(hover.url, { width: 600, crop: 400 })} alt="" width="600" height="400" />}
          </div>
        </div>
        {!filtered.length && <div className="pj-empty"><strong>Sonuç yok.</strong><button type="button" className="text-link" onClick={() => { setQ(''); setSector('Tümü'); }}>Filtreleri temizle</button></div>}
        {limit < filtered.length && <div className="pj-more"><button type="button" className="btn btn-ink" onClick={() => setLimit(l => l + PAGE)}>Daha fazla göster <small>({filtered.length - limit} kaldı)</small></button></div>}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  useSeo({ ...pageSeo['/projeler'], path: '/projeler' });
  const [items, setItems] = useState(featuredProjects);
  useEffect(() => { getProjects().then(d => Array.isArray(d) && d.length && setItems(d)).catch(() => {}); }, []);
  const featured = cases.map(c => ({ c, p: items.find(p => p.title === c.title) })).filter(x => x.p);

  return (
    <div className="projects2">
      <section className="page-hero pj2-hero">
        <div className="wrap">
          <span className="kicker">Projeler</span>
          <SplitLines as="h1" immediate delay={.25} className="pj3-title" lines={['İşler.']} />
          <div className="pj2-meta">
            <Reveal delay={.5}><p className="lead">Önce yedisinin hikâyesi, sonra hepsinin listesi. Tamamı ekiplerle birlikte geliştirme ve yayın süreçlerinde görev aldığım, canlıya çıkmış projeler.</p></Reveal>
            <a href="#arsiv" className="pj2-jump"><b>{items.length}</b><span>projenin tam listesine atla ↓</span></a>
          </div>
        </div>
      </section>
      <FeaturedIndex list={featured} />
      <Bento list={featured.filter(x => !x.c.noShots)} />
      <Archive items={items} />
      <CtaBand title={['Listede bir', 'boşluk var.']} text="Sıradaki proje seninki olabilir." />
    </div>
  );
}
