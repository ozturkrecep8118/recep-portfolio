import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { Reveal, SplitLines, Magnetic, ease } from '../components/motion';
import { KineticName, SignaturePortrait } from '../components/Identity';
import { RemixControls } from '../components/Remix';
import { useClock } from '../components/Layout';
import ProjectVisual from '../components/ProjectVisual';
import { ScrollText, BriefForm } from '../components/sections';
import { areas, now, pageSeo } from '../data/site';
import { cases } from '../data/cases';
import { notes, formatDate, readingMinutes } from '../data/notes';
import { profile, featuredProjects } from '../data/profile';
import { projectSlug } from '../lib/projects';

const things = ['web siteleri', 'yönetim panelleri', 'ürün katalogları', 'küçük deneyler'];

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % things.length), 2200); return () => clearInterval(t); }, []);
  return (
    <span className="rot2">
      <span className="sr-only">{things.join(', ')}</span>
      <AnimatePresence mode="wait">
        <motion.span key={i} aria-hidden="true" className="rot2-w" initial={{ y: '90%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-80%', opacity: 0 }} transition={{ duration: .45, ease }}>{things[i]}</motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  return (
    <section className="me-hero">
      <div className="wrap me-grid">
        <div className="me-left">
          <motion.p className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>Merhaba, ben</motion.p>
          <KineticName lines={['Recep', 'Öztürk']} className="me-name" />
          <motion.p className="me-claim serif" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .8, ease }}>
            Kodla düşünür, <span className="mark" style={{ '--mc': 'var(--sun)' }}>tasarımla</span> anlatırım.
          </motion.p>
          <motion.div className="me-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .8, ease }}>
            <p>Düzce’de yaşayan bir bilgisayar mühendisiyim. Güzel görünen ve düzgün çalışan <Rotator /> yapıyorum.</p>
            <div className="me-ctas">
              <Magnetic><Link to="/projeler" className="btn btn-ink">Projelerim <ArrowUpRight size={16} /></Link></Magnetic>
              <Link to="/hakkimda" className="btn btn-ghost">Ben kimim? <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
        </div>
        <motion.div className="me-right" initial={{ opacity: 0, rotate: 3, y: 30 }} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ duration: 1.1, ease, delay: .3 }}>
          <SignaturePortrait name={profile.name} photo={import.meta.env.BASE_URL + 'recep.jpg'} />
          <p className="me-sig-note"><span className="mono">Dijital imzam</span> Bu desen adımdan üretildi — karelere dokun, dönsünler. <Link to="/laboratuvar#imza" className="text-link">Seninkini üret <ArrowUpRight size={13} /></Link></p>
        </motion.div>
      </div>
    </section>
  );
}

function NowBoard() {
  const time = useClock();
  const items = [
    { k: 'Durum', v: now.status, c: 'var(--mint)' },
    { k: 'Üzerinde çalışıyorum', v: now.building, c: 'var(--sun)' },
    { k: 'Öğreniyorum', v: now.learning, c: 'var(--blush)' },
    { k: 'Düzce’de saat', v: time, c: 'var(--paper-3)', big: true },
  ];
  return (
    <section className="nowb" aria-label="Şu an">
      <div className="wrap nowb-grid">
        <span className="nowb-tag mono">Şu an</span>
        {items.map(it => <div key={it.k} className="nowb-item" style={{ '--c': it.c }}><span>{it.k}</span><b className={it.big ? 'is-big' : ''}>{it.v}</b></div>)}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section me-introsec">
      <div className="wrap">
        <ScrollText className="mf-text" text="Üniversitede bilgisayar mühendisliği okudum, ardından bir dijital ajansta iki yıla yakın çalıştım. Sanayiden tiyatroya, belediyelerden otellere 240’tan fazla sitenin mutfağında bulundum. Oradan şunu öğrendim: iyi bir site önce düzgün çalışır, sonra güzel görünür — ikisi birden olmalı." />
      </div>
    </section>
  );
}

/* Seçili işler: masaüstünde dikey kaydırma yatay bir şeride dönüşür. */
function Showcase() {
  const outer = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [pin, setPin] = useState(true);
  useLayoutEffect(() => {
    const measure = () => {
      setPin(window.matchMedia('(min-width: 900px)').matches);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure); if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const list = cases.map(c => ({ ...c, p: featuredProjects.find(p => p.title === c.title) })).filter(c => c.p);

  return (
    <section className="show" ref={outer} style={{ height: pin ? `calc(100vh + ${dist}px)` : 'auto' }}>
      <div className={pin ? 'show-sticky' : ''}>
        <motion.div className="show-track" ref={track} style={pin ? { x } : undefined}>
          <div className="show-intro">
            <div className="sec-index"><b>01</b><span>Seçili işler</span></div>
            <SplitLines className="display-l" lines={['Elimden', 'geçenler.']} />
            <p className="muted">Ajansta geliştirme ve yayın süreçlerinde görev aldığım projelerden altısı.{pin && <b> Kaydırmaya devam et →</b>}</p>
          </div>
          {list.map((c, i) => (
            <article key={c.title} className="show-card" style={{ '--c': c.color }}>
              <Link to={`/projeler/${projectSlug(c.p)}`} className="show-media" data-cursor="Hikâye">
                <ProjectVisual project={c.p} crop={760} width={1200} />
                <span className="show-no">{String(i + 1).padStart(2, '0')}</span>
              </Link>
              <div className="show-info">
                <span className="mono">{c.kind}</span>
                <h3>{c.short || c.title}</h3>
                <p>{c.tagline}</p>
                <div className="show-tags">{c.stack.slice(0, 4).map(s => <span key={s}>{s}</span>)}</div>
                <div className="show-links">
                  <Link to={`/projeler/${projectSlug(c.p)}`} className="text-link">Hikâyesi <ArrowRight size={14} /></Link>
                  <a href={c.p.url} target="_blank" rel="noopener noreferrer" className="text-link">Canlı site <ArrowUpRight size={14} /></a>
                </div>
              </div>
            </article>
          ))}
          <Link to="/projeler" className="show-end" data-cursor="Tümü">
            <span className="mono">ve {featuredProjects.length - list.length} proje daha</span>
            <strong>Tüm<br />projelerim</strong>
            <ArrowUpRight size={40} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function Doings() {
  const [on, setOn] = useState(null);
  return (
    <section className="section doings">
      <div className="wrap">
        <div className="sec-index"><b>02</b><span>Neler yapıyorum?</span></div>
        <p className="doings-ben serif">Ben…</p>
        <div className="doings-list" onMouseLeave={() => setOn(null)}>
          {areas.map(a => (
            <Link key={a.id} to={`/uzmanlik#${a.id}`} className={`doing ${on === a.id ? 'is-on' : ''} ${on && on !== a.id ? 'is-off' : ''}`} style={{ '--c': a.color }}
              onMouseEnter={() => setOn(a.id)} onFocus={() => setOn(a.id)} data-cursor="Demo">
              <span className="doing-verb">{a.verb}<i>.</i></span>
              <span className="doing-more">
                <small className="mono">{a.no} · {a.name}</small>
                <span>{a.did[0]}</span>
                <span className="doing-cta">Çalışan demosunu gör <ArrowUpRight size={14} /></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function RemixSection() {
  return (
    <section className="section remix-sec">
      <div className="wrap remix-grid">
        <div>
          <div className="sec-index"><b>03</b><span>Bu site senin de</span></div>
          <SplitLines className="display-m" lines={['Beğenmedin mi?', 'Değiştir.']} />
          <p className="lead remix-lead">Bu sitenin bütün renkleri, zemini ve başlık yazısı birkaç tasarım değişkenine bağlı. Buradan oynadığında <b>sitenin tamamı</b> anında değişir; sayfalar arasında gezerken seçimin seninle gelir.</p>
          <p className="muted">Sağ alttaki <b>Remix</b> düğmesiyle her sayfadan ulaşabilirsin.</p>
        </div>
        <Reveal className="remix-box"><RemixControls /></Reveal>
      </div>
    </section>
  );
}

function Path() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
  const len = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const stops = [
    { y: '2020', t: 'Bilgisayar mühendisliğine başladım', s: 'Düzce Üniversitesi' },
    { y: '2023', t: 'Swift stajı', s: 'Düzce Üniversitesi' },
    { y: '2024', t: 'Mezuniyet · GNO 3.52', s: 'Bilgisayar Mühendisliği' },
    { y: '2024', t: 'Web geliştirme stajı', s: 'Serbay Interactive' },
    { y: '2024–26', t: 'Bilgisayar mühendisi', s: '240+ proje · Serbay Interactive' },
    { y: 'Bugün', t: 'Kendi yolumda', s: now.status },
  ];
  return (
    <section className="section path" ref={ref}>
      <div className="wrap">
        <div className="path-head">
          <div><div className="sec-index"><b>04</b><span>Yol</span></div><SplitLines className="display-m" lines={['Buraya', 'nasıl geldim?']} /></div>
          <Link to="/hakkimda" className="text-link">Hikâyenin tamamı <ArrowUpRight size={14} /></Link>
        </div>
        <div className="path-line">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M0 60 C 100 10, 200 110, 300 60 S 500 10, 600 60 S 800 110, 900 60 S 1100 10, 1200 60" style={{ pathLength: len }} /></svg>
          <ol>
            {stops.map((s, i) => (
              <Reveal as="li" key={i} delay={i * .06} className="path-stop">
                <span className="path-y">{s.y}</span><b>{s.t}</b><small>{s.s}</small>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function LatestNotes() {
  return (
    <section className="section latest">
      <div className="wrap">
        <div className="path-head">
          <div><div className="sec-index"><b>05</b><span>Notlar</span></div><SplitLines className="display-m" lines={['Defterimden.']} /></div>
          <Link to="/notlar" className="text-link">Tüm notlar <ArrowUpRight size={14} /></Link>
        </div>
        <div className="latest-list">
          {notes.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * .06}>
              <Link to={`/notlar/${n.slug}`} className="latest-row" style={{ '--c': n.color }}>
                <span className="mono">{formatDate(n.date)} · {readingMinutes(n)} dk</span>
                <strong>{n.title}</strong>
                <span className="latest-ex">{n.excerpt}</span>
                <ArrowUpRight size={22} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hello() {
  return (
    <section className="section hello" id="merhaba">
      <div className="wrap hcon-grid">
        <div>
          <div className="sec-index"><b>06</b><span>İletişim</span></div>
          <SplitLines className="display-xl" lines={['Merhaba', 'de.']} />
          <div className="hcon-direct">
            <a href={`mailto:${profile.email}`} className="hcon-mail">{profile.email}</a>
            <span className="muted">Bir proje, bir iş fırsatı ya da sadece bir soru — hepsine dönüş yaparım.</span>
          </div>
        </div>
        <Reveal className="hcon-form"><BriefForm compact /></Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  useSeo({ ...pageSeo['/'], path: '/' });
  return (
    <>
      <Hero />
      <NowBoard />
      <Intro />
      <Showcase />
      <Doings />
      <RemixSection />
      <Path />
      <LatestNotes />
      <Hello />
    </>
  );
}
