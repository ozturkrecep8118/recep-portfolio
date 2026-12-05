import React, { useState } from 'react';
import { ArrowUpRight, Star, GitFork, Github } from 'lucide-react';
import { asset, domainOf, initials, projectImage, timeAgo } from '../lib/util';
import { usePointerFx } from '../lib/motion';

/** Proje görseli: panelden yüklenen/depodaki görsel, yoksa canlı sitenin ilk ekranı, o da yoksa yer tutucu. */
export function ProjectImage({ project, eager = false }) {
  const [state, setState] = useState('load');
  const src = projectImage(project);
  return (
    <div className="pimg">
      <div className="pimg-bar" aria-hidden="true"><i /><i /><i /><span className="mono">{domainOf(project.url) || project.title}</span></div>
      <div className={`pimg-screen ${state === 'ok' ? 'is-ok' : ''}`}>
        <div className="pimg-ph" aria-hidden="true"><b>{initials(project.title)}</b></div>
        {src && state !== 'err' && <img src={src} alt={`${project.title} ana sayfa görünümü`} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1200" height="750" onLoad={() => setState('ok')} onError={() => setState('err')} />}
      </div>
    </div>
  );
}

export function ProjectCard({ project, eager, index }) {
  const fx = usePointerFx({ tilt: 7 });
  return (
    <article className="pcard fx-card" {...fx}>
      <span className="fx-glow" aria-hidden="true" />
      {index != null && <span className="pcard-num mono" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="pcard-media" aria-label={`${project.title} sitesini aç`}><ProjectImage project={project} eager={eager} /></a>
      <div className="pcard-body">
        <span className="mono pcard-cat">{project.category}</span>
        <h3>{project.title}{project.subtitle && <small>{project.subtitle}</small>}</h3>
        {project.description && <p>{project.description}</p>}
        <ul className="tags" aria-label="Teknolojiler">{(project.tech || []).map(t => <li key={t}>{t}</li>)}</ul>
        <div className="pcard-links">
          {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="link">{domainOf(project.url)} <ArrowUpRight size={14} /></a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link"><Github size={14} /> Kaynak kod</a>}
        </div>
      </div>
    </article>
  );
}

/** Vitrin karesi: yalnızca ekran görüntüsü + ad. */
export function ShotTile({ project }) {
  return (
    <a className="shot" href={project.url} target="_blank" rel="noopener noreferrer">
      <img src={asset(project.image)} alt={`${project.title} ana sayfa görünümü`} loading="lazy" decoding="async" width="1200" height="750" />
      <span className="shot-cap"><b>{project.title}</b><span className="mono">{domainOf(project.url)}</span></span>
    </a>
  );
}

const LANG = { JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#663399', Python: '#3572A5', 'C#': '#178600', Swift: '#F05138', C: '#555555', PHP: '#4F5D95' };

export function RepoCard({ repo }) {
  const fx = usePointerFx();
  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo fx-card" {...fx}>
      <span className="fx-glow" aria-hidden="true" />
      <div className="repo-top"><Github size={16} /><strong>{repo.name}</strong><ArrowUpRight size={15} className="repo-arrow" /></div>
      <p>{repo.description || <span className="muted">Açıklama eklenmemiş.</span>}</p>
      <div className="repo-meta mono">
        {repo.language && <span><i style={{ background: LANG[repo.language] || '#999' }} />{repo.language}</span>}
        <span><Star size={13} />{repo.stargazers_count}</span>
        <span><GitFork size={13} />{repo.forks_count}</span>
        <span>{timeAgo(repo.pushed_at || repo.updated_at)}</span>
      </div>
      {repo.homepage && <span className="repo-home mono">{repo.homepage.replace(/^https?:\/\//, '')}</span>}
    </a>
  );
}
