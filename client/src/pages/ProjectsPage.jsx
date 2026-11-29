import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, LayoutGrid, Rows3, ArrowUpRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, ease } from '../components/motion';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';
import { CtaBand } from '../components/sections';
import { featuredProjects } from '../data/profile';
import { pageSeo } from '../data/site';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf, sectorOf, sectorColor, SECTOR_KEYS, screenshotUrl } from '../lib/projects';

const PAGE = 24;

function ListView({ items }) {
  const [hover, setHover] = useState(null);
  const pv = useRef(null);
  const move = (e) => { if (pv.current) pv.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`; };
  return (
    <div className="plist" onPointerMove={move} onPointerLeave={() => setHover(null)}>
      {items.map((p, i) => (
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
  );
}

export default function ProjectsPage() {
  useSeo({ ...pageSeo['/projeler'], path: '/projeler' });
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState(featuredProjects);
  const [q, setQ] = useState('');
  const [view, setView] = useState('grid');
  const [limit, setLimit] = useState(PAGE);
  const sector = params.get('sektor') || 'Tümü';
  useEffect(() => { getProjects().then(d => Array.isArray(d) && d.length && setItems(d)).catch(() => {}); }, []);
  useEffect(() => { setLimit(PAGE); }, [sector, q]);

  const counts = useMemo(() => {
    const c = {}; items.forEach(p => { const s = sectorOf(p); c[s] = (c[s] || 0) + 1; }); return c;
  }, [items]);
  const filtered = useMemo(() => {
    const qq = q.trim().toLocaleLowerCase('tr');
    return items.filter(p => (sector === 'Tümü' || sectorOf(p) === sector) && (!qq || `${p.title} ${p.url} ${sectorOf(p)}`.toLocaleLowerCase('tr').includes(qq)));
  }, [items, sector, q]);
  const shown = filtered.slice(0, limit);
  const setSector = (s) => { const n = new URLSearchParams(params); if (s === 'Tümü') n.delete('sektor'); else n.set('sektor', s); setParams(n, { replace: true }); };

  return (
    <div className="projects">
      <section className="page-hero pj-hero">
        <div className="wrap">
          <span className="kicker">Projeler — {items.length} canlı iş</span>
          <SplitLines as="h1" immediate delay={.3} className="display-xl" lines={['İz bıraktığımız', 'yerler.']} />
          <div className="pj-sectors" aria-hidden="true">
            {SECTOR_KEYS.filter(k => counts[k]).map(k => <span key={k} style={{ flex: counts[k], background: sectorColor(k) }} title={`${k}: ${counts[k]}`} />)}
          </div>
        </div>
      </section>

      <div className="pj-toolbar">
        <div className="wrap pj-tools">
          <div className="pj-filters" role="group" aria-label="Sektör filtresi">
            {['Tümü', ...SECTOR_KEYS.filter(k => counts[k])].map(s => (
              <button key={s} type="button" className="chip" aria-pressed={sector === s} onClick={() => setSector(s)} style={{ '--c': s === 'Tümü' ? 'var(--ink)' : sectorColor(s) }}>
                {s !== 'Tümü' && <i className="chip-dot" />}{s}<small>{s === 'Tümü' ? items.length : counts[s]}</small>
              </button>
            ))}
          </div>
          <div className="pj-right">
            <label className="pj-search"><Search size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Proje ara" aria-label="Projelerde ara" /></label>
            <div className="pj-view" role="group" aria-label="Görünüm">
              <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')} aria-label="Izgara görünümü"><LayoutGrid size={18} /></button>
              <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} aria-label="Liste görünümü"><Rows3 size={18} /></button>
            </div>
          </div>
        </div>
      </div>

      <section className="section-tight">
        <div className="wrap">
          <p className="pj-count mono" aria-live="polite">{filtered.length} proje {sector !== 'Tümü' && `· ${sector}`}</p>
          {view === 'grid' ? (
            <div className="pgrid">
              <AnimatePresence>
                {shown.map((p, i) => (
                  <motion.article key={p.title + p.url} layout className={`pcard ${i % 7 === 0 ? 'is-big' : ''} ${i % 7 === 4 ? 'is-tall' : ''}`}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .5, ease, delay: Math.min((i % PAGE) * .025, .3) }}>
                    <Link to={`/projeler/${projectSlug(p)}`} data-cursor="Hikâye">
                      <div className="pcard-media"><ProjectVisual project={p} crop={i % 7 === 4 ? 1100 : 760} /></div>
                      <div className="pcard-meta">
                        <span className="pcard-sector" style={{ '--sc': sectorColor(sectorOf(p)) }}><i />{sectorOf(p)}</span>
                        <h2>{p.title}</h2>
                        <span className="pcard-domain">{domainOf(p.url)}</span>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : <ListView items={shown} />}
          {!filtered.length && <div className="pj-empty"><strong>Sonuç yok.</strong><button type="button" className="text-link" onClick={() => { setQ(''); setSector('Tümü'); }}>Filtreleri temizle</button></div>}
          {limit < filtered.length && (
            <div className="pj-more"><button type="button" className="btn btn-ink" onClick={() => setLimit(l => l + PAGE)}>Daha fazla göster <small>({filtered.length - limit} kaldı)</small></button></div>
          )}
        </div>
      </section>
      <CtaBand title={['Listede bir', 'boşluk var.']} text="Sıradaki proje sizinki olabilir. Sektörünüz ne olursa olsun, önce dinleriz." />
    </div>
  );
}
