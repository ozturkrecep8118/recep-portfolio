import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, ease } from '../components/motion';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';
import { featuredProjects } from '../data/profile';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf, sectorColor, screenshotUrl } from '../lib/projects';
import { storyOf } from '../lib/stories';

function LongShot({ project }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '-62%']);
  const [ok, setOk] = useState(true);
  const src = screenshotUrl(project.url, { width: 1200, crop: 2600 });
  if (!src || !ok) return null;
  return (
    <section className="section pd-long" ref={ref}>
      <div className="wrap pd-long-grid">
        <div className="pd-long-copy">
          <div className="sec-index"><b>03</b><span>Sayfa boyunca</span></div>
          <h2 className="display-s">Ana sayfanın tamamı, kaydırdıkça.</h2>
          <p className="muted">Canlı siteden otomatik alınan uzun ekran görüntüsü. Gerçek deneyim için siteyi ziyaret edin.</p>
        </div>
        <div className="pd-long-frame">
          <motion.img style={{ y }} src={src} alt={`${project.title} ana sayfasının uzun ekran görüntüsü`} loading="lazy" decoding="async" onError={() => setOk(false)} width="1200" height="2600" />
        </div>
      </div>
    </section>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [items, setItems] = useState(featuredProjects);
  useEffect(() => { getProjects().then(d => Array.isArray(d) && d.length && setItems(d)).catch(() => {}); }, []);
  const idx = useMemo(() => items.findIndex(p => projectSlug(p) === slug), [items, slug]);
  const project = items[idx];
  const story = project ? storyOf(project) : null;
  useSeo(project
    ? { title: `${project.title} — Proje Hikâyesi | Recep Öztürk`, description: `${story.summary} ${story.need}`.slice(0, 158), path: `/projeler/${slug}` }
    : { title: 'Proje bulunamadı | Recep Öztürk', description: 'Aradığınız proje bulunamadı.' });

  if (!project) {
    return (
      <section className="page-hero"><div className="wrap">
        <span className="kicker">404 · Proje</span>
        <h1 className="display-l">Bu proje arşivde yok.</h1>
        <p className="lead" style={{ margin: '24px 0' }}>Adres değişmiş olabilir. Tüm projelere göz atın.</p>
        <Link className="btn btn-ink" to="/projeler"><ArrowLeft size={16} /> Projelere dön</Link>
      </div></section>
    );
  }
  const next = items[(idx + 1) % items.length];
  const d = domainOf(project.url);
  const live = project.url && project.url !== '#';

  return (
    <article className="pdetail" style={{ '--sc': sectorColor(story.sector) }}>
      <header className="page-hero pd-hero">
        <div className="wrap">
          <div className="pd-top">
            <Link to="/projeler" className="pd-back"><ArrowLeft size={16} /> Tüm projeler</Link>
            <span className="mono">{String(idx + 1).padStart(3, '0')} / {items.length}</span>
          </div>
          <div className="pd-brand"><ProjectLogo project={project} size={56} /><span className="pd-sector"><i />{story.sector}</span></div>
          <SplitLines as="h1" immediate delay={.2} className="display-l pd-title" lines={[project.title]} />
          <div className="pd-meta">
            <div><span>Kapsam</span><b>{project.type}</b></div>
            <div><span>Adres</span><b>{d || '—'}</b></div>
            <div><span>Teknoloji</span><b>{(project.stack || []).slice(0, 3).join(' · ')}</b></div>
            <div><span>Rol</span><b>Geliştirme & yayın</b></div>
          </div>
        </div>
      </header>

      <motion.div className="wrap pd-cover" initial={{ clipPath: 'inset(30% 8% 0 8%)', opacity: 0 }} animate={{ clipPath: 'inset(0% 0% 0 0%)', opacity: 1 }} transition={{ duration: 1.3, ease, delay: .3 }}>
        <ProjectVisual project={project} eager crop={720} />
      </motion.div>

      <section className="section pd-story">
        <div className="wrap pd-chapters">
          {[['01', 'Bağlam', story.need], ['02', 'Fikir', story.idea]].map(([n, t, txt]) => (
            <Reveal key={n} className="pd-ch">
              <span className="pd-n">{n}</span>
              <h2>{t}</h2>
              <p className="pd-big">{txt}</p>
            </Reveal>
          ))}
          <Reveal className="pd-ch pd-build">
            <span className="pd-n">03</span>
            <h2>Uygulama</h2>
            <ul>{story.build.map(b => <li key={b}>{b}</li>)}</ul>
            <div className="pd-stack">{(project.stack || []).map(s => <span key={s}>{s}</span>)}</div>
          </Reveal>
          <Reveal className="pd-ch pd-live">
            <span className="pd-n">04</span>
            <h2>Canlıda</h2>
            <p>{live ? `${project.title}, ${d} adresinde yayına alındı; içerikler yönetim panelinden güncellenebilecek şekilde kurgulandı.` : 'Bu proje arşivdedir.'}</p>
            {live && <a className="btn btn-ink" href={project.url} target="_blank" rel="noopener noreferrer">Siteyi ziyaret et <ArrowUpRight size={16} /></a>}
          </Reveal>
        </div>
      </section>

      {live && <LongShot project={project} />}

      <section className="section-tight pd-ask">
        <div className="wrap pd-ask-inner">
          <p className="display-s">Sektörünüzde benzer bir şey mi düşünüyorsunuz?</p>
          <Link to="/iletisim" className="btn btn-tomato">Konuşalım <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <Link to={`/projeler/${projectSlug(next)}`} className="pd-next" data-cursor="Sonraki">
        <div className="wrap pd-next-inner">
          <span className="mono">Sıradaki proje</span>
          <strong>{next.title} <ArrowRight size={44} /></strong>
          <div className="pd-next-shot"><ProjectVisual project={next} crop={600} width={900} /></div>
        </div>
      </Link>
    </article>
  );
}
