import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Globe, Calendar, Layers, Code2 } from 'lucide-react';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf } from '../lib/projects';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [items, setItems] = useState(featuredProjects);
  useEffect(() => { getProjects().then(setItems).catch(()=>{}); }, []);
  const project = useMemo(() => items.find(p => projectSlug(p) === slug), [items, slug]);

  if (!project) {
    return <div className="page"><section className="section"><div className="panel panel-pad"><h1 style={{fontSize:'2.5rem'}}>Proje bulunamadı</h1><p className="lead">Aradığın proje mevcut değil.</p><div className="cta-row"><Link className="btn primary" to="/projeler"><ArrowLeft size={16}/> Projelere Dön</Link></div></div></section></div>;
  }

  const d = domainOf(project.url);
  return (
    <div className="page">
      <section className="section">
        <Link to="/projeler" className="btn" style={{marginBottom:24,padding:'10px 14px'}}><ArrowLeft size={16}/> Projeler</Link>
        <div className="detail-hero">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
            <div className="eyebrow">Proje Detayı</div>
            <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:16}}>
              <ProjectLogo project={project} size={56} />
              <div><h1 style={{fontSize:'clamp(2.4rem,5vw,4.4rem)',margin:0}}>{project.title}</h1><div className="muted" style={{marginTop:6}}>{d}</div></div>
            </div>
            <p className="lead" style={{marginTop:0}}>{project.desc}</p>
            <div className="cta-row">
              {project.url && project.url !== '#' && <a className="btn primary" href={project.url} target="_blank" rel="noopener noreferrer">Canlı Siteyi Aç <ExternalLink size={16}/></a>}
              <Link className="btn" to="/iletisim">Benzer Proje İstiyorum</Link>
            </div>
            <div className="detail-meta">
              <div className="meta-card"><span>Tür</span><strong>{project.type}</strong></div>
              <div className="meta-card"><span>Yıl</span><strong>{project.year}</strong></div>
              <div className="meta-card"><span>Domain</span><strong>{d || '—'}</strong></div>
              <div className="meta-card"><span>Durum</span><strong>{project.url && project.url !== '#' ? 'Canlı Yayında' : 'Arşiv'}</strong></div>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.45,delay:.08}}>
            <ProjectVisual project={project} eager />
          </motion.div>
        </div>

        <div className="detail-grid">
          <div className="panel detail-panel">
            <div className="eyebrow">Proje Özeti</div>
            <h2 style={{fontSize:'2rem',marginBottom:12}}>Ne yapıldı?</h2>
            <p className="muted">{project.desc} Bu çalışma kapsamında kurumsal web görünümü, responsive yapı, içerik yerleşimi ve kullanıcıya net ulaşan bir arayüz hedeflendi.</p>
            <ul className="detail-list">
              <li>Kurumsal kimliğe uygun modern arayüz tasarımı</li>
              <li>Mobil ve masaüstü uyumlu responsive yerleşim</li>
              <li>Hızlı erişilen içerik bölümleri ve net CTA akışı</li>
              <li>SEO ve yayın sürecine uygun temel teknik yapı</li>
            </ul>
          </div>
          <div className="panel detail-panel">
            <div className="eyebrow">Teknik Bilgi</div>
            <h3 style={{marginBottom:14}}>Kullanılan teknolojiler</h3>
            <div className="tag-row">{(project.stack||[]).map(s=><span key={s} className="tag">{s}</span>)}</div>
            <div style={{marginTop:24,display:'grid',gap:12}}>
              <div className="meta-card" style={{padding:16,borderRadius:14,background:'rgba(255,255,255,.02)',border:'1px solid var(--line)'}}><span style={{display:'block',fontSize:'.72rem',color:'var(--muted)',fontWeight:700,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:6}}><Globe size={13} style={{verticalAlign:'-2px'}}/> Site</span><strong style={{fontSize:.92}}>{project.url || '—'}</strong></div>
              <div className="meta-card" style={{padding:16,borderRadius:14,background:'rgba(255,255,255,.02)',border:'1px solid var(--line)'}}><span style={{display:'block',fontSize:'.72rem',color:'var(--muted)',fontWeight:700,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:6}}><Code2 size={13} style={{verticalAlign:'-2px'}}/> Kapsam</span><strong style={{fontSize:.92}}>Frontend, UI, içerik yerleşimi, yayın</strong></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
