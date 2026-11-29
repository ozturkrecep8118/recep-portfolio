import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { services } from '../data/site';
import { featuredProjects } from '../data/profile';
import { projectSlug } from '../lib/projects';
import { storyOf } from '../lib/stories';
import ProjectVisual from './ProjectVisual';
import { Reveal, SplitLines } from './motion';

export function ServiceIntro({ svc, title, lead, children, className = '' }) {
  return (
    <section className={`page-hero svc-hero ${className}`} style={{ '--c': svc.color }}>
      <div className="wrap">
        <div className="svc-hero-top">
          <span className="kicker">Hizmet {svc.no} — {svc.name}</span>
          <div className="svc-hero-tags">{svc.tags.map(t => <span key={t}>{t}</span>)}</div>
        </div>
        <SplitLines as="h1" immediate delay={.3} className="display-l svc-title" lines={title} />
        {lead && <Reveal delay={.6}><p className="lead svc-lead">{lead}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}

export function RelatedWork({ titles, heading = ['Bu alanda', 'yaptıklarımız.'], index = '05' }) {
  const list = titles.map(t => featuredProjects.find(p => p.title === t)).filter(Boolean);
  return (
    <section className="section related">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>{index}</b><span>İlgili işler</span></div><SplitLines className="display-m" lines={heading} /></div>
          <Link to="/projeler" className="text-link">Tüm projeler <ArrowUpRight size={15} /></Link>
        </div>
        <div className="rel-strip">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={i * .08} className="rel-card">
              <Link to={`/projeler/${projectSlug(p)}`} data-cursor="Hikâye">
                <div className="rel-media"><ProjectVisual project={p} crop={820} /></div>
                <span className="mono">{storyOf(p).sector}</span>
                <h3>{p.title}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NextService({ current }) {
  const i = services.findIndex(s => s.slug === current);
  const next = services[(i + 1) % services.length];
  return (
    <Link to={next.path} className="next-svc" style={{ '--c': next.color, '--ink-on': next.ink }} data-cursor="Sonraki">
      <div className="wrap next-inner">
        <span className="mono">Sıradaki hizmet — {next.no}</span>
        <strong>{next.name} <ArrowRight size={48} /></strong>
        <span className="next-line">{next.line}</span>
      </div>
    </Link>
  );
}

export function Deliverables({ items, index = '01', title }) {
  return (
    <section className="section deliver">
      <div className="wrap dl-grid">
        <div className="dl-side">
          <div className="sec-index"><b>{index}</b><span>Ne teslim ediyoruz</span></div>
          <SplitLines className="display-m" lines={title} />
        </div>
        <ol className="dl-list">
          {items.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * .04} className="dl-item">
              <span className="dl-n">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
