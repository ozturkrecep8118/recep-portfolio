import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { useContent } from '../lib/content';
import { asset, domainOf, useSeo } from '../lib/util';
import { Reveal, SectionHead } from '../components/Layout';
import { ProjectCard, ShotTile } from '../components/Cards';

const PAGE = 40;

/** Liste satırının üzerine gelince imleci izleyen küçük ekran görüntüsü (yalnızca fareli cihazlarda). */
function useHoverPreview() {
  const box = useRef(null);
  const [item, setItem] = useState(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  useEffect(() => {
    let raf;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.18; p.y += (p.ty - p.y) * 0.18;
      if (box.current) box.current.style.transform = `translate3d(${p.x + 24}px, ${p.y - 90}px, 0) rotate(${Math.max(-6, Math.min(6, (p.tx - p.x) * 0.08))}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const fine = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  const bind = (x) => fine && x.image ? {
    onPointerEnter: (e) => { const p = pos.current; if (!item) { p.x = p.tx = e.clientX; p.y = p.ty = e.clientY; } setItem(x); },
    onPointerMove: (e) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; },
    onPointerLeave: () => setItem(null),
  } : {};
  const node = (
    <div ref={box} className={`hover-preview ${item ? 'is-on' : ''}`} aria-hidden="true">
      {item && <img src={asset(item.image)} alt="" />}
    </div>
  );
  return [bind, node];
}

export default function Projects() {
  const { content: c } = useContent();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Tümü');
  const [limit, setLimit] = useState(PAGE);
  const [bind, preview] = useHoverPreview();
  useSeo({ title: `Projeler | ${c.profile.name}`, description: `${c.projects.length} proje: ${c.projects.filter(x => x.featured).map(x => x.title).join(', ')} ve diğerleri.`, path: '/projeler' });

  const featured = c.projects.filter(x => x.featured);
  const gallery = c.projects.filter(x => x.image && !x.featured);
  const cats = useMemo(() => ['Tümü', ...Array.from(new Set(c.projects.map(x => x.category).filter(Boolean)))], [c.projects]);
  const list = useMemo(() => {
    const qq = q.trim().toLocaleLowerCase('tr');
    return c.projects.filter(x => (cat === 'Tümü' || x.category === cat) && (!qq || `${x.title} ${x.url} ${(x.tech || []).join(' ')}`.toLocaleLowerCase('tr').includes(qq)));
  }, [c.projects, q, cat]);

  return (
    <>
      <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
        <div className="wrap">
          <p className="mono hero-kicker anim-up">// projeler</p>
          <h1 className="anim-up" style={{ '--d': '80ms' }}>Projeler</h1>
          <p className="hero-summary anim-up" style={{ '--d': '160ms' }}>{c.projects.length} proje{featured.length ? `, ${featured.length} tanesi öne çıkan` : ''}.</p>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section section-tight">
          <div className="wrap">
            <SectionHead index="01" title="Öne çıkanlar" />
            <div className="pgrid">{featured.map((x, i) => <Reveal key={x.id} delay={i * 100} className="pgrid-item"><ProjectCard project={x} index={i} eager={i < 2} /></Reveal>)}</div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <SectionHead index="02" title="Galeri">Ekran görüntüsü eklenmiş {gallery.length} proje.</SectionHead>
            <div className="gallery">
              {gallery.map((x, i) => <Reveal key={x.id} delay={(i % 3) * 80}><ShotTile project={x} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead index="03" title="Tüm projeler" />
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
              <li key={x.id} style={{ '--i': i % PAGE }}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="plist-row" {...bind(x)}>
                  <span className="mono muted">{String(i + 1).padStart(3, '0')}</span>
                  <strong>{x.title}{x.featured && <em className="badge">öne çıkan</em>}{x.image && !x.featured && <em className="badge badge-soft" title="Ekran görüntüsü var">görsel</em>}</strong>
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
      {preview}
    </>
  );
}
