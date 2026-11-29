import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, ease } from '../components/motion';
import { notes, readingMinutes, formatDate } from '../data/notes';
import { pageSeo } from '../data/site';

export default function NotesPage() {
  useSeo({ ...pageSeo['/notlar'], path: '/notlar' });
  const tags = useMemo(() => ['Tümü', ...Array.from(new Set(notes.flatMap(n => n.tags)))], []);
  const [tag, setTag] = useState('Tümü');
  const [q, setQ] = useState('');
  const list = notes.filter(n => (tag === 'Tümü' || n.tags.includes(tag)) && (!q.trim() || `${n.title} ${n.excerpt}`.toLocaleLowerCase('tr').includes(q.trim().toLocaleLowerCase('tr'))));
  const [first, ...rest] = list;

  return (
    <div className="notes">
      <section className="page-hero notes-hero">
        <div className="wrap notes-hero-grid">
          <div>
            <span className="kicker">Notlar</span>
            <SplitLines as="h1" immediate delay={.25} className="display-xl" lines={['Defterimden', 'sayfalar.']} />
          </div>
          <Reveal delay={.5} className="notes-hero-side">
            <p className="lead">Çalışırken öğrendiklerimi, kendime aldığım notları ve tekrar tekrar baktığım listeleri burada topluyorum. Kısa, pratik, laf kalabalığı yok.</p>
            <span className="mono">{notes.length} not · son güncelleme {formatDate(notes[0].date)}</span>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <div className="notes-tools">
            <div className="pj-filters" role="group" aria-label="Etiket">
              {tags.map(t => <button key={t} type="button" className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>)}
            </div>
            <label className="pj-search"><Search size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Notlarda ara" aria-label="Notlarda ara" /></label>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tag + q} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .35, ease }}>
              {first ? (
                <Link to={`/notlar/${first.slug}`} className="note-feature" style={{ '--c': first.color }} data-cursor="Oku">
                  <div className="nf-meta"><span className="mono">{formatDate(first.date)} · {readingMinutes(first)} dk okuma</span><div className="nf-tags">{first.tags.map(t => <span key={t}>{t}</span>)}</div></div>
                  <h2>{first.title}</h2>
                  <p>{first.excerpt}</p>
                  <span className="nf-go">Okumaya başla <ArrowUpRight size={18} /></span>
                </Link>
              ) : <p className="pj-empty"><strong>Bu filtreye uyan not yok.</strong></p>}
              <ol className="note-list">
                {rest.map((n, i) => (
                  <li key={n.slug}>
                    <Link to={`/notlar/${n.slug}`} className="note-row" style={{ '--c': n.color }}>
                      <span className="note-num serif">{String(i + 2).padStart(2, '0')}</span>
                      <div><strong>{n.title}</strong><p>{n.excerpt}</p></div>
                      <span className="mono note-date">{formatDate(n.date)}<br />{readingMinutes(n)} dk</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
