import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Search, Globe, Calendar, Layers } from 'lucide-react';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';

function domainOf(url=''){ try { return new URL(url).hostname.replace('www.',''); } catch { return ''; } }
function ProjectLogo({ p }) {
  const [err, setErr] = useState(false);
  const d = domainOf(p.url);
  const src = d ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64` : '';
  const initials = (p.title||'?').split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  return <div className="project-logo">{!err && src ? <img src={src} alt="" loading="lazy" onError={()=>setErr(true)} /> : <div className="logo-fallback">{initials}</div>}</div>;
}
function ProjectThumb({ p }) {
  const [err, setErr] = useState(false);
  const img = p.url && p.url !== '#' ? `https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=900` : '';
  return (
    <div className="thumb">
      {!err && img ? <img src={img} alt={p.title} loading="lazy" onError={() => setErr(true)} /> : <div className="thumb-fallback">{'</>'}</div>}
      <div className="thumb-overlay"></div>
      <div className="thumb-badge">{domainOf(p.url) || p.type}</div>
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
          <p>Kurumsal web projeleri, canlı siteler ve geliştirme çalışmaları. Logo, önizleme ve detaylarla keşfet.</p>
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
            <motion.article key={p.title + p.url} className="project-card" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.45,delay:Math.min(i*0.03,0.2)}}>
              <ProjectThumb p={p} />
              <div className="head-row">
                <ProjectLogo p={p} />
                <div className="top" style={{flex:1}}>
                  <div><h3>{p.title}</h3><div className="muted">{domainOf(p.url)}</div></div>
                  <span className="year">{p.year}</span>
                </div>
              </div>
              <p>{p.desc}</p>
              <div className="tag-row">{(p.stack || []).slice(0,5).map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <div className="meta-line">
                <span><Layers size={13}/> {p.type}</span>
                <span><Calendar size={13}/> {p.year}</span>
                {p.url && p.url !== '#' && <span><Globe size={13}/> Canlı</span>}
              </div>
              {p.url && p.url !== '#' ? <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Siteyi Ziyaret Et <ExternalLink size={14} /></a> : <span className="muted" style={{marginTop:18,display:'inline-block',fontSize:'.84rem'}}>Yakında</span>}
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
