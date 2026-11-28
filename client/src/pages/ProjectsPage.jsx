import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';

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
          {filtered.map((p) => (
            <article key={p.title + p.year} className="project-card">
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
              <p>{p.desc}</p>
              <div className="tag-row">{(p.stack || []).map((s) => <span key={s} className="tag">{s}</span>)}</div>
              {p.url && p.url !== '#' ? <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Ziyaret Et <ExternalLink size={14} /></a> : <span className="muted" style={{marginTop:20,display:'inline-block',fontSize:'.84rem'}}>Yakında</span>}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
