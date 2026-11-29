import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ArrowRight, Check, Monitor, Smartphone, Tablet } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, ease } from '../components/motion';
import { ProjectLogo } from '../components/ProjectVisual';
import { BrowserMock, PhoneMock, TabletMock } from '../components/Mockups';
import { CodeRule, TechNote } from '../components/CodeTexture';
import { featuredProjects } from '../data/profile';
import { cases, caseByTitle } from '../data/cases';
import { getProjects } from '../lib/api';
import { projectSlug, domainOf, sectorColor } from '../lib/projects';
import { storyOf } from '../lib/stories';

const VARIANTS = ['stage', 'split', 'dark'];

/* ---------- Kahraman alanı: üç farklı sahne ---------- */
function Hero({ v, p, cs, story, color, idx, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  // Koyu sahnede, sahne görünür kaldıkça üst menü açık tonda yazılır.
  useEffect(() => {
    if (v !== 'dark' || !ref.current) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => { root.dataset.header = e.isIntersecting ? 'light' : ''; }, { rootMargin: '0px 0px -92% 0px' });
    io.observe(ref.current);
    return () => { io.disconnect(); delete root.dataset.header; };
  }, [v]);
  const top = (
    <div className="pd2-top">
      <Link to="/projeler" className="pd-back"><ArrowLeft size={16} /> Projeler</Link>
      <span className="mono">{String(idx + 1).padStart(3, '0')} / {total}</span>
    </div>
  );
  const title = (
    <>
      <div className="pd-brand"><ProjectLogo project={p} size={48} /><span className="pd-sector"><i />{cs?.kind || story.sector}</span></div>
      <SplitLines as="h1" immediate delay={.2} className="pd2-title" lines={[cs?.short || p.title]} />
      <motion.p className="pd2-tag serif" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: .8, ease }}>{cs ? cs.tagline : story.summary}</motion.p>
      <motion.div className="pd2-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
        {p.url && p.url !== '#' && <a className="btn btn-ink" href={p.url} target="_blank" rel="noopener noreferrer">Canlı siteyi aç <ArrowUpRight size={16} /></a>}
        <a className="btn btn-ghost" href="#gorunumler">Görünümleri incele</a>
      </motion.div>
    </>
  );

  if (v === 'split') return (
    <header ref={ref} className="pd2-hero pd2-split" style={{ '--c': color }}>
      <div className="wrap">{top}
        <div className="pd2-split-grid">
          <div>{title}</div>
          <motion.div className="pd2-split-media" style={{ y }} initial={{ clipPath: 'inset(20% 0% 20% 20%)', opacity: 0 }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }} transition={{ duration: 1.3, ease, delay: .3 }}>
            <span className="pd2-block" aria-hidden="true" />
            <BrowserMock project={p} eager ratio="16 / 11" />
          </motion.div>
        </div>
      </div>
    </header>
  );
  if (v === 'dark') return (
    <header ref={ref} className="pd2-hero pd2-dark" style={{ '--c': color }}>
      <div className="wrap">{top}<div className="pd2-dark-copy">{title}</div></div>
      <motion.div className="wrap pd2-dark-stage" style={{ y }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: .4 }}>
        <BrowserMock project={p} eager ratio="16 / 8" />
        <div className="pd2-dark-phone"><PhoneMock project={p} eager /></div>
      </motion.div>
    </header>
  );
  return (
    <header ref={ref} className="pd2-hero pd2-stage" style={{ '--c': color }}>
      <div className="wrap">{top}{title}</div>
      <div className="wrap pd2-stage-comp">
        <motion.div className="pd2-stage-browser" style={{ y }} initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.3, ease, delay: .35 }}>
          <BrowserMock project={p} eager />
        </motion.div>
        <motion.div className="pd2-stage-phone" initial={{ opacity: 0, y: 120, rotate: 8 }} animate={{ opacity: 1, y: 0, rotate: 4 }} transition={{ duration: 1.2, ease, delay: .7 }}>
          <PhoneMock project={p} eager />
        </motion.div>
      </div>
    </header>
  );
}

/* ---------- Masaüstü / mobil görüntüleyici ---------- */
function Views({ p }) {
  const [mode, setMode] = useState('desk');
  return (
    <section className="section pd2-views" id="gorunumler">
      <div className="wrap">
        <div className="sec-head">
          <div><CodeRule text="// görünümler" /><SplitLines className="display-m" lines={['Masaüstünde', 've cepte.']} /></div>
          <div className="pd2-views-side">
            <p className="lead">Sitenin canlı hâlinden alınmış gerçek ilk ekranlar — aynı tasarımın üç farklı genişlikte nasıl davrandığını karşılaştır.</p>
            <div className="pd2-toggle" role="tablist" aria-label="Görünüm">
              <button type="button" role="tab" aria-selected={mode === 'desk'} className={mode === 'desk' ? 'is-on' : ''} onClick={() => setMode('desk')}><Monitor size={16} /> Masaüstü</button>
              <button type="button" role="tab" aria-selected={mode === 'tab'} className={mode === 'tab' ? 'is-on' : ''} onClick={() => setMode('tab')}><Tablet size={16} /> Tablet</button>
              <button type="button" role="tab" aria-selected={mode === 'mob'} className={mode === 'mob' ? 'is-on' : ''} onClick={() => setMode('mob')}><Smartphone size={16} /> Mobil</button>
            </div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={mode} className={`pd2-viewer is-${mode}`} initial={{ opacity: 0, y: 30, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .45, ease }}>
            {mode === 'desk' ? <BrowserMock project={p} ratio="16 / 10" /> : mode === 'tab' ? <TabletMock project={p} /> : <PhoneMock project={p} />}
            <span className="pd2-viewer-cap mono">{mode === 'desk' ? '1200 px' : mode === 'tab' ? '820 px' : '390 px'} · {domainOf(p.url)}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- Üç cihaz bir arada ---------- */
function Trio({ p }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yT = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const yP = useTransform(scrollYProgress, [0, 1], [140, -80]);
  return (
    <section ref={ref} className="section pd2-trio">
      <div className="wrap">
        <div className="sec-head">
          <div><CodeRule text="// her ekranda" /><SplitLines className="display-m" lines={['Tek tasarım,', 'üç ekran.']} /></div>
          <p className="lead">Masaüstünde geniş, tablette sıkışmadan, telefonda tek elle kullanılabilir.</p>
        </div>
        <div className="pd2-trio-stage">
          <motion.div className="pd2-trio-desk" initial={{ opacity: 0, clipPath: 'inset(10% 6% 10% 6%)' }} whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.2, ease }}>
            <BrowserMock project={p} />
          </motion.div>
          <motion.div className="pd2-trio-tab" style={{ y: yT }}><TabletMock project={p} /></motion.div>
          <motion.div className="pd2-trio-phone" style={{ y: yP }}><PhoneMock project={p} /></motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Amaç + özellikler + teknik not ---------- */
function Story({ p, cs, story }) {
  const features = cs?.features || story.build;
  const d = domainOf(p.url);
  return (
    <section className="section pd2-story">
      <div className="wrap pd2-story-grid">
        <div className="pd2-purpose">
          <CodeRule text="// amaç" />
          <p className="pd2-big">{cs ? cs.purpose : story.need}</p>
          <p className="muted">{cs ? `${cs.role}.` : 'Serbay Interactive ekibinde, sitenin geliştirme ve yayın süreçlerinde görev aldım.'} {story.idea}</p>
          <TechNote rows={[['proje', d || p.title], ['yığın', p.stack || []], ['rol', 'geliştirme + yayın'], ['dönem', '2024–2026'], ['yönetim', 'panelden']]} />
        </div>
        <div className="pd2-feats-wrap">
          <h2 className="display-s">Geliştirilen özellikler</h2>
          <ul className="pd-feats">
            {features.map((f, i) => (
              <motion.li key={f} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .5, ease, delay: i * .08 }}>
                <motion.span className="pd-check" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 400, damping: 14, delay: .2 + i * .08 }}><Check size={14} /></motion.span>{f}
              </motion.li>
            ))}
          </ul>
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
  const p = items[idx];
  const story = p ? storyOf(p) : null;
  const cs = p ? caseByTitle[p.title] : null;
  useSeo(p
    ? { title: `${p.title} — Proje | Recep Öztürk`, description: (cs ? `${cs.tagline} ${cs.purpose}` : `${story.summary} ${story.need}`).slice(0, 158), path: `/projeler/${slug}` }
    : { title: 'Proje bulunamadı | Recep Öztürk', description: 'Aradığınız proje bulunamadı.' });

  if (!p) {
    return (
      <section className="page-hero"><div className="wrap">
        <span className="kicker">404 · Proje</span>
        <h1 className="display-l">Bu proje arşivde yok.</h1>
        <p className="lead" style={{ margin: '24px 0' }}>Adres değişmiş olabilir. Tüm projelere göz at.</p>
        <Link className="btn btn-ink" to="/projeler"><ArrowLeft size={16} /> Projelere dön</Link>
      </div></section>
    );
  }
  const caseIdx = cs ? cases.indexOf(cs) : -1;
  const v = VARIANTS[(caseIdx >= 0 ? caseIdx : idx) % VARIANTS.length];
  const color = cs?.color || sectorColor(story.sector);
  const shots = !cs?.noShots;
  // Sonraki proje: öne çıkanlarda sıradaki hikâye, arşivde sıradaki kayıt.
  const next = caseIdx >= 0 ? featuredProjects.find(x => x.title === cases[(caseIdx + 1) % cases.length].title) : items[(idx + 1) % items.length];
  const blocks = v === 'split' ? ['story', 'views', 'slices'] : v === 'dark' ? ['slices', 'views', 'story'] : ['views', 'story', 'slices'];

  return (
    <article className={`pd2 pd2-v-${v}`} style={{ '--sc': color }}>
      <Hero v={v} p={p} cs={cs} story={story} color={color} idx={idx} total={items.length} />
      {blocks.map(b => b === 'views' ? <Views key={b} p={p} /> : b === 'slices' ? (shots && <Trio key={b} p={p} />) : <Story key={b} p={p} cs={cs} story={story} />)}
      <Link to={`/projeler/${projectSlug(next)}`} className="pd-next" data-cursor="Sonraki">
        <div className="wrap pd-next-inner">
          <span className="mono">Sıradaki proje</span>
          <strong>{caseByTitle[next.title]?.short || next.title} <ArrowRight size={44} /></strong>
          <div className="pd-next-shot"><BrowserMock project={next} /></div>
        </div>
      </Link>
    </article>
  );
}
