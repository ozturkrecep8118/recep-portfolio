import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, ease } from '../components/motion';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';
import { CtaBand } from '../components/sections';
import { featuredProjects } from '../data/profile';
import { cases } from '../data/cases';
import { pageSeo } from '../data/site';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf, sectorOf, sectorColor, SECTOR_KEYS, screenshotUrl } from '../lib/projects';

const PAGE = 30;

function CaseRow({ c, p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <article ref={ref} className={`case ${i % 2 ? 'is-flip' : ''}`} style={{ '--c': c.color }}>
      <Link to={`/projeler/${projectSlug(p)}`} className="case-media" data-cursor="Hikâye">
        <span className="case-block" aria-hidden="true" />
        <motion.div className="case-img" style={{ y }}><ProjectVisual project={p} crop={800} width={1200} /></motion.div>
      </Link>
      <div className="case-text">
        <span className="case-no mono">{String(i + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')} · {c.kind}</span>
        <h2>{c.title}</h2>
        <p className="case-tag serif">{c.tagline}</p>
        <p className="case-purpose"><b>Amaç.</b> {c.purpose}</p>
        <ul className="case-feats">{c.features.slice(0, 3).map(f => <li key={f}>{f}</li>)}</ul>
        <div className="show-tags">{c.stack.map(s => <span key={s}>{s}</span>)}</div>
        <div className="case-links">
          <Link to={`/projeler/${projectSlug(p)}`} className="btn btn-ink btn-sm">Hikâyesini oku <ArrowRight size={14} /></Link>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">Canlı site <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </article>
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
          <div><div className="sec-index"><b>02</b><span>Arşiv</span></div><SplitLines className="display-l" lines={['Görev aldığım', `${items.length} proje.`]} /></div>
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
          <span className="kicker">Projelerim</span>
          <SplitLines as="h1" immediate delay={.25} className="display-xl" lines={['Ekranda', 'bıraktığım izler.']} />
          <div className="pj2-meta">
            <Reveal delay={.5}><p className="lead">Önce altı tanesinin hikâyesi, sonra hepsinin listesi. Tamamı ajans ekibinde geliştirme ve yayın süreçlerinde görev aldığım, canlıya çıkmış projeler.</p></Reveal>
            <a href="#arsiv" className="pj2-jump"><b>{items.length}</b><span>projenin tam listesine atla ↓</span></a>
          </div>
        </div>
      </section>
      <section className="cases">
        <div className="wrap">
          <div className="sec-index"><b>01</b><span>Öne çıkanlar</span></div>
          {featured.map(({ c, p }, i) => <CaseRow key={c.title} c={c} p={p} i={i} />)}
        </div>
      </section>
      <Archive items={items} />
      <CtaBand title={['Listede bir', 'boşluk var.']} text="Sıradaki proje seninki olabilir." />
    </div>
  );
}
