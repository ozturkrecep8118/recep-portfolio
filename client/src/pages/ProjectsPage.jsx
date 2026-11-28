import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf } from '../lib/projects';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';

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
          <p>Kurumsal web projeleri. Her kartta önizleme, logo, stack ve detay sayfası bağlantısı bulunur.</p>
        </div>
        <div className="projects-toolbar">
          <div className="search-wrap"><Search size={16}/><input className="search-input" placeholder="Proje ara..." value={q} onChange={(e)=>setQ(e.target.value)} /></div>
          <div className="filters">
            {filters.slice(0, 8).map((f) => <button key={f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
        </div>
        <div className="muted" style={{ marginBottom: 20, fontSize: '.84rem' }}>{filtered.length} proje</div>
        <div className="projects-grid">
          {filtered.map((p, i) => {
            const slug = projectSlug(p);
            return (
              <motion.article key={p.title + p.url} className="project-card" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.45,delay:Math.min(i*0.03,0.2)}}>
                <Link to={`/projeler/${slug}`} className="thumb" aria-label={`${p.title} detayları`}>
                  <ProjectVisual project={p} />
                </Link>
                <div className="head-row">
                  <ProjectLogo project={p} />
                  <div className="top" style={{flex:1}}>
                    <div><h3>{p.title}</h3><div className="muted">{domainOf(p.url)}</div></div>
                    <span className="year">{p.year}</span>
                  </div>
                </div>
                <p>{p.desc}</p>
                <div className="tag-row">{(p.stack || []).slice(0,5).map((s) => <span key={s} className="tag">{s}</span>)}</div>
                <div className="meta-line"><span>{p.type}</span><span>{p.year}</span>{p.url && p.url!=='#' && <span>Canlı</span>}</div>
                <Link className="project-link" to={`/projeler/${slug}`}>Detayları Gör <ArrowRight size={14} /></Link>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
