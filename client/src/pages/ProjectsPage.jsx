import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { featuredProjects } from '../data/profile';

export default function ProjectsPage() {
  const [items, setItems] = useState(featuredProjects);
  const [filter, setFilter] = useState('Tümü');

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        if (Array.isArray(d) && d.length) {
          const mapped = d.map((p) => ({
            title: p.title,
            url: p.extra?.url || '#',
            year: p.extra?.year || '2026',
            type: p.extra?.type || 'Proje',
            desc: p.extra?.desc || '',
            stack: p.extra?.stack || []
          }));
          setItems([...featuredProjects.filter((f) => !mapped.some((m) => m.title === f.title)), ...mapped]);
        }
      })
      .catch(() => {});
  }, []);

  const filters = useMemo(() => ['Tümü', ...Array.from(new Set(items.map((i) => i.type)))], [items]);
  const filtered = filter === 'Tümü' ? items : items.filter((i) => i.type === filter);

  return (
    <div className="page">
      <section className="panel glass">
        <div className="eyebrow">Projeler</div>
        <h1>Gerçek işler, <span className="gradient-text">canlı sonuçlar.</span></h1>
        <p className="lead">CV’deki öne çıkan projeler ve siteler listesinden tespit edilen Recep Öztürk katkılı çalışmalar burada listelenir. Projeler veritabanından da yönetilebilir.</p>
        <div className="filters" style={{ marginTop: 18 }}>
          {filters.map((f) => (
            <button key={f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map((p) => (
            <article key={p.title + p.url} className="card project-card">
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
              <p>{p.desc}</p>
              <div className="tag-row">{(p.stack || []).map((s) => <span key={s} className="tag">{s}</span>)}</div>
              {p.url && p.url !== '#' ? (
                <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Ziyaret Et <ExternalLink size={15} /></a>
              ) : (
                <span className="muted" style={{ marginTop: 16, display: 'inline-block' }}>Link yakında</span>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
