import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { featuredProjects } from '../data/profile';

export default function ProjectsPage() {
  const [items, setItems] = useState(featuredProjects);
  const [filter, setFilter] = useState('Tümü');
  const [q, setQ] = useState('');

  useEffect(() => {
    fetch('/api/projects').then((r) => (r.ok ? r.json() : [])).then((d) => {
      if (Array.isArray(d) && d.length) {
        const mapped = d.map((p) => ({ title: p.title, url: p.extra?.url || '#', year: p.extra?.year || 'Web', type: p.extra?.type || 'Kurumsal Web Sitesi', desc: p.extra?.desc || '', stack: p.extra?.stack || [] }));
        setItems([...featuredProjects.filter((f) => !mapped.some((m) => m.title === f.title)), ...mapped]);
      }
    }).catch(() => {});
  }, []);

  const filters = useMemo(() => ['Tümü', ...Array.from(new Set(items.map((i) => i.type)))], [items]);
  const filtered = items.filter((i) => (filter === 'Tümü' || i.type === filter) && (!q || i.title.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="page">
      <section className="panel glass page-hero">
        <div className="eyebrow">Portfolyo</div>
        <h1>Gerçek projeler, <span className="gradient-text">gerçek sonuçlar.</span></h1>
        <p className="lead">CV, proje geçmişi ve siteler listesinden derlenen çalışmalar. Toplam <strong>{items.length}</strong> proje.</p>
        <div className="projects-toolbar">
          <div className="search-wrap"><Search size={16}/><input className="input search-input" placeholder="Proje ara..." value={q} onChange={(e)=>setQ(e.target.value)} /></div>
          <div className="filters">
            {filters.slice(0,6).map((f) => <button key={f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
        </div>
      </section>
      <section className="projects-grid">
        {filtered.map((p) => (
          <article key={p.title + p.url} className="card project-card">
            <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
            <p>{p.desc || 'Kurumsal web projesi geliştirme ve yayın süreci.'}</p>
            <div className="tag-row">{(p.stack || []).slice(0,5).map((s) => <span key={s} className="tag">{s}</span>)}</div>
            {p.url && p.url !== '#' ? <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Ziyaret Et <ExternalLink size={15} /></a> : <span className="muted" style={{marginTop:14,display:'inline-block'}}>Link yakında</span>}
          </article>
        ))}
      </section>
    </div>
  );
}
