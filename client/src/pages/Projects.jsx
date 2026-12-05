import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { useContent } from '../lib/content';
import { domainOf, useSeo } from '../lib/util';
import { Reveal, SectionHead } from '../components/Layout';
import { ProjectCard } from '../components/Cards';

const PAGE = 40;

export default function Projects() {
  const { content: c } = useContent();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Tümü');
  const [limit, setLimit] = useState(PAGE);
  useSeo({ title: `Projeler | ${c.profile.name}`, description: `${c.projects.length} proje: ${c.projects.filter(x => x.featured).map(x => x.title).join(', ')} ve diğerleri.`, path: '/projeler' });

  const featured = c.projects.filter(x => x.featured);
  const cats = useMemo(() => ['Tümü', ...Array.from(new Set(c.projects.map(x => x.category).filter(Boolean)))], [c.projects]);
  const list = useMemo(() => {
    const qq = q.trim().toLocaleLowerCase('tr');
    return c.projects.filter(x => (cat === 'Tümü' || x.category === cat) && (!qq || `${x.title} ${x.url} ${(x.tech || []).join(' ')}`.toLocaleLowerCase('tr').includes(qq)));
  }, [c.projects, q, cat]);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="mono hero-kicker">// projeler</p>
          <h1>Projeler</h1>
          <p className="hero-summary">{c.projects.length} proje{featured.length ? `, ${featured.length} tanesi öne çıkan` : ''}.</p>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section section-tight">
          <div className="wrap">
            <SectionHead index="01" title="Öne çıkanlar" />
            <div className="pgrid">{featured.map((x, i) => <Reveal key={x.id} delay={i * 80}><ProjectCard project={x} eager={i < 2} /></Reveal>)}</div>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="wrap">
          <SectionHead index="02" title="Tüm projeler" />
          <div className="toolbar">
            <label className="search"><Search size={16} /><input value={q} onChange={e => { setQ(e.target.value); setLimit(PAGE); }} placeholder="Proje veya teknoloji ara" aria-label="Projelerde ara" /></label>
            {cats.length > 2 && (
              <div className="chips" role="group" aria-label="Kategori">
                {cats.map(x => <button key={x} type="button" className={`chip ${cat === x ? 'is-on' : ''}`} aria-pressed={cat === x} onClick={() => { setCat(x); setLimit(PAGE); }}>{x}</button>)}
              </div>
            )}
            <span className="mono muted" aria-live="polite">{list.length} sonuç</span>
          </div>
          <ol className="plist">
            {list.slice(0, limit).map((x, i) => (
              <li key={x.id}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="plist-row">
                  <span className="mono muted">{String(i + 1).padStart(3, '0')}</span>
                  <strong>{x.title}{x.featured && <em className="badge">öne çıkan</em>}</strong>
                  <span className="mono plist-domain">{domainOf(x.url)}</span>
                  <span className="plist-tech">{(x.tech || []).slice(0, 3).join(' · ')}</span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ol>
          {!list.length && <p className="muted">Sonuç bulunamadı.</p>}
          {limit < list.length && <div className="more"><button type="button" className="btn" onClick={() => setLimit(l => l + PAGE)}>Daha fazla göster ({list.length - limit})</button></div>}
        </div>
      </section>
    </>
  );
}
