import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, ease } from '../components/motion';
import { slugify } from '../lib/projects';
import { notes, readingMinutes, formatDate } from '../data/notes';
import { profile } from '../data/profile';

function Block({ b }) {
  if (b.h) return <h2 id={slugify(b.h)}>{b.h}</h2>;
  if (b.ul) return <ul>{b.ul.map(x => <li key={x}>{x}</li>)}</ul>;
  if (b.quote) return <blockquote className="serif">{b.quote}</blockquote>;
  if (b.tip) return <aside className="note-tip"><b>Not:</b> {b.tip}</aside>;
  return <p>{b.p}</p>;
}

export default function NotePage() {
  const { slug } = useParams();
  const i = notes.findIndex(n => n.slug === slug);
  const n = notes[i];
  useSeo(n ? { title: `${n.title} | Notlar — Recep Öztürk`, description: n.excerpt, path: `/notlar/${slug}` } : { title: 'Not bulunamadı | Recep Öztürk', description: 'Aradığınız not bulunamadı.' });
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  if (!n) return (
    <section className="page-hero"><div className="wrap">
      <span className="kicker">404 · Not</span><h1 className="display-l">Bu not bulunamadı.</h1>
      <p className="lead" style={{ margin: '24px 0' }}><Link className="text-link" to="/notlar">Tüm notlara dön</Link></p>
    </div></section>
  );
  const heads = n.body.filter(b => b.h);
  const prev = notes[i + 1], next = notes[i - 1];

  return (
    <article className="note" style={{ '--c': n.color }}>
      <motion.div className="note-progress" style={{ scaleX: prog }} aria-hidden="true" />
      <header className="page-hero note-head">
        <div className="wrap note-narrow">
          <Link to="/notlar" className="pd-back"><ArrowLeft size={16} /> Notlar</Link>
          <div className="nf-tags">{n.tags.map(t => <span key={t}>{t}</span>)}</div>
          <SplitLines as="h1" immediate delay={.2} className="display-m note-title" lines={[n.title]} />
          <motion.p className="note-lead serif" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6, duration: .8, ease }}>{n.excerpt}</motion.p>
          <div className="note-by">
            <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="" width="40" height="40" />
            <span><b>{profile.name}</b><small>{formatDate(n.date)} · {readingMinutes(n)} dk okuma</small></span>
          </div>
        </div>
      </header>
      <div className="wrap note-layout">
        {heads.length > 0 && (
          <nav className="note-toc" aria-label="İçindekiler">
            <span className="mono">İçindekiler</span>
            {heads.map(h => <a key={h.h} href={`#${slugify(h.h)}`}>{h.h}</a>)}
          </nav>
        )}
        <div className="note-body">{n.body.map((b, k) => <Block key={k} b={b} />)}</div>
      </div>
      <nav className="wrap note-nav" aria-label="Diğer notlar">
        {prev ? <Link to={`/notlar/${prev.slug}`} className="note-adj"><span className="mono"><ArrowLeft size={13} /> Önceki not</span><b>{prev.title}</b></Link> : <span />}
        {next ? <Link to={`/notlar/${next.slug}`} className="note-adj is-next"><span className="mono">Sonraki not <ArrowRight size={13} /></span><b>{next.title}</b></Link> : <span />}
      </nav>
    </article>
  );
}
