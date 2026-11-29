import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { BrowserMock, PhoneMock } from './Mockups';
import { ease } from './motion';
import { cases } from '../data/cases';
import { featuredProjects } from '../data/profile';
import { projectSlug } from '../lib/projects';

/** Görünüme girince maskesi açılan sarmalayıcı. */
function MaskIn({ children, className = '', from = 'inset(14% 10% 14% 10%)', delay = 0 }) {
  return (
    <motion.div className={className} initial={{ clipPath: from, opacity: 0 }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 1.25, ease, delay }}>
      {children}
    </motion.div>
  );
}

/** Kaydırmaya bağlı hafif dikey kayma. */
function useParallax(ref, amount = 60) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return useTransform(scrollYProgress, [0, 1], [amount, -amount]);
}

function Info({ c, p, n, light = false, big = false }) {
  const slug = projectSlug(p);
  return (
    <motion.div className={`gl-info ${light ? 'is-light' : ''} ${big ? 'is-big' : ''}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .9, ease }}>
      <span className="gl-meta mono"><b>{String(n).padStart(2, '0')}</b> {c.kind}</span>
      <h3 className="gl-title"><Link to={`/projeler/${slug}`}>{c.short || c.title}</Link></h3>
      <p className="gl-desc">{c.tagline}</p>
      <p className="gl-stack mono">{c.stack.join(' · ')}</p>
      <div className="gl-links">
        <Link to={`/projeler/${slug}`} className="gl-more">Projeyi incele <ArrowRight size={16} /></Link>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="gl-live">Canlı site <ArrowUpRight size={14} /></a>
      </div>
    </motion.div>
  );
}

function Full({ c, p, n }) {
  const ref = useRef(null); const y = useParallax(ref, 50);
  return (
    <section ref={ref} className="gl gl-full" style={{ '--c': c.color }}>
      <div className="wrap gl-full-grid">
        <Info c={c} p={p} n={n} big />
        <div className="gl-full-stage">
          <MaskIn className="gl-full-browser"><Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele"><BrowserMock project={p} hover /></Link></MaskIn>
          <motion.div className="gl-full-phone" style={{ y }}><MaskIn from="inset(30% 0% 0% 0%)" delay={.25}><PhoneMock project={p} /></MaskIn></motion.div>
        </div>
      </div>
    </section>
  );
}

function Split({ c, p, n }) {
  const ref = useRef(null); const y = useParallax(ref, 40);
  return (
    <section ref={ref} className="gl gl-split" style={{ '--c': c.color }}>
      <div className="wrap gl-split-grid">
        <div className="gl-split-side"><Info c={c} p={p} n={n} /></div>
        <motion.div className="gl-split-media" style={{ y }}>
          <span className="gl-split-block" aria-hidden="true" />
          <MaskIn><Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele"><BrowserMock project={p} hover ratio="16 / 11" /></Link></MaskIn>
        </motion.div>
      </div>
    </section>
  );
}

function Dark({ c, p, n }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [.86, 1]);
  return (
    <section ref={ref} className="gl gl-dark" style={{ '--c': c.color }}>
      <div className="wrap">
        <motion.div className="gl-dark-stage" style={{ scale }}>
          <Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele"><BrowserMock project={p} hover ratio="16 / 9" /></Link>
          <div className="gl-dark-phone"><PhoneMock project={p} /></div>
        </motion.div>
        <Info c={c} p={p} n={n} light big />
      </div>
    </section>
  );
}

function Pair({ items }) {
  const ref = useRef(null); const y = useParallax(ref, 70);
  return (
    <section ref={ref} className="gl gl-pair">
      <div className="wrap gl-pair-grid">
        {items.map(({ c, p, n }, i) => (
          <motion.article key={c.title} className={`gl-pair-item ${i ? 'is-low' : ''}`} style={i ? { y } : undefined}>
            <MaskIn className="gl-pair-media" delay={i * .12}>
              <Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele" className="gl-pair-link" style={{ '--c': c.color }}>
                {i === 0
                  ? <div className="gl-pair-phones"><PhoneMock project={p} /><BrowserMock project={p} /></div>
                  : <BrowserMock project={p} hover ratio="4 / 5" />}
              </Link>
            </MaskIn>
            <Info c={c} p={p} n={n} />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Wide({ c, p, n }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const pos = useTransform(scrollYProgress, [0, 1], ['10%', '60%']);
  return (
    <section ref={ref} className="gl gl-wide" style={{ '--c': c.color }}>
      <MaskIn from="inset(0% 8% 0% 8%)" className="gl-wide-media">
        <Link to={`/projeler/${projectSlug(p)}`} data-cursor="İncele" className="gl-wide-link">
          <WideImage p={p} pos={pos} />
        </Link>
      </MaskIn>
      <div className="wrap gl-wide-info"><Info c={c} p={p} n={n} /></div>
    </section>
  );
}
function WideImage({ p, pos }) {
  const src = `https://image.thum.io/get/width/1600/crop/1000/noanimate/${p.url}`;
  return (
    <div className="gl-wide-frame">
      <div className="mk-poster" aria-hidden="true"><b>{p.title.slice(0, 2).toUpperCase()}</b></div>
      <motion.img src={src} alt={`${p.title} sayfa görünümü`} loading="lazy" decoding="async" style={{ objectPosition: useTransform(pos, v => `50% ${v}`) }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
    </div>
  );
}

/** Öne çıkan projelerin galerisi: her proje farklı bir sahnede. */
export default function Gallery({ startAt = 1 }) {
  const list = cases.map((c, i) => ({ c, p: featuredProjects.find(x => x.title === c.title), n: startAt + i })).filter(x => x.p);
  const [a, b, d, e, f, g] = list;
  return (
    <div className="gallery">
      {a && <Full {...a} />}
      {b && <Split {...b} />}
      {d && <Dark {...d} />}
      {e && f && <Pair items={[e, f]} />}
      {g && <Wide {...g} />}
    </div>
  );
}
