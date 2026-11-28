import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Search } from 'lucide-react';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';

function ProjectThumb({ p }) {
  const [err, setErr] = useState(false);
  const img = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=800`;
  return (
    <div className="thumb">
      {!err && p.url && p.url !== '#' ? <img src={img} alt={p.title} loading="lazy" onError={() => setErr(true)} /> : <div className="thumb-fallback">{'</>'}</div>}
      <div className="thumb-overlay"></div>
      <div className="thumb-badge">{p.type}</div>
    </div>
  );
}

export default function ProjectsPage() {
  const [items, setItems] = useState(featuredProjects);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('Tümü');
  useEffect(() => { getProjects().then(setItems).catch(() => {}); }, []);
  const filters = useMemo(() => ['Tümü', ...Array.from(new Set(items.map((i) => i.type)))], [items]);
  const filtered = items.filter((p) => (filter === 'Tümü' || p.type === filter) && [p.title, p.desc, p.type, ...(p.stack || [])].join(' ').toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="page">
      <section className="section">
        <div className="eyebrow">Projeler</div>
        <div className="section-head">
          <div><h1>Üretilen işler,<br/><span className="gradient-text">gerçek çıktılar.</span></h1></div>
          <p>CV, iş deneyimi ve proje arşivinden derlenen çalışmalar. Arayın, filtreleyin, inceleyin.</p>
        </div>
        <div className="projects-toolbar">
          <div className="search-wrap"><Search size={16}/><input className="search-input" placeholder="Proje ara..." value={q} onChange={(e)=>setQ(e.target.value)} /></div>
          <div className="filters">
            {filters.slice(0, 8).map((f) => <button key={f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
        </div>
        <div className="muted" style={{ marginBottom: 20, fontSize: '.84rem' }}>{filtered.length} proje</div>
        <div className="projects-grid">
          {filtered.map((p, i) => (
            <motion.article key={p.title + p.year} className="project-card" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.45,delay:Math.min(i*0.03,0.2)}}>
              <ProjectThumb p={p} />
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
              <p>{p.desc}</p>
              <div className="tag-row">{(p.stack || []).map((s) => <span key={s} className="tag">{s}</span>)}</div>
              {p.url && p.url !== '#' ? <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Ziyaret Et <ExternalLink size={14} /></a> : <span className="muted" style={{marginTop:20,display:'inline-block',fontSize:'.84rem'}}>Yakında</span>}
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
