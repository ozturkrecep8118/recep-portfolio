import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { Reveal, SplitLines, Magnetic, Marquee, ease } from '../components/motion';
import HeroComposition from '../components/HeroComposition';
import ProjectVisual from '../components/ProjectVisual';
import { FAQ, BriefForm, Vignette, CompareSlider, ScrollText, Testimonials } from '../components/sections';
const SiteBuilder = lazy(() => import('../components/demos/SiteBuilder'));
const ProductCustomizer = lazy(() => import('../components/demos/ProductCustomizer'));
const AppPrototype = lazy(() => import('../components/demos/AppPrototype'));
const AdminDemo = lazy(() => import('../components/demos/AdminDemo'));
import { services, process, tools, pageSeo } from '../data/site';
import { profile, featuredProjects } from '../data/profile';
import { projectSlug, sectorOf } from '../lib/projects';
import { storyOf } from '../lib/stories';

const words = [
  { w: 'web siteleri', c: 'var(--tomato)' }, { w: 'mağazalar', c: 'var(--sun)' }, { w: 'paneller', c: 'var(--cobalt)' },
  { w: 'uygulamalar', c: 'var(--mint)' }, { w: 'kampanyalar', c: 'var(--blush)' },
];
const FEATURED = ['Çabuk Tedarik', 'Kefeli Sanat', 'Esmak Makine', 'Sofort Kueche', 'DMall Alışveriş ve Yaşam Merkezi', 'Aluform Pekintaş'];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % words.length), 2400); return () => clearInterval(t); }, []);
  return (
    <span className="rot" aria-live="off">
      <span className="sr-only">web siteleri, mağazalar, paneller, uygulamalar</span>
      <AnimatePresence mode="wait">
        <motion.span key={i} className="rot-word serif" style={{ '--mc': words[i].c }} aria-hidden="true"
          initial={{ y: '100%', rotate: 4, opacity: 0 }} animate={{ y: '0%', rotate: 0, opacity: 1 }} exit={{ y: '-90%', rotate: -3, opacity: 0 }} transition={{ duration: .6, ease }}>
          <span className="mark">{words[i].w}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  const hero = featuredProjects.find(p => p.title === 'Kefeli Sanat') || featuredProjects[0];
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-top">
          <motion.span className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>Merhaba, ben Recep — bilgisayar mühendisi, Düzce</motion.span>
          <motion.span className="hero-avail mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}><span className="pulse" /> Yeni projelere açığım</motion.span>
        </div>
        <h1 className="hero-title display-xl">
          <SplitLines as="span" immediate delay={.35} lines={['Ekranda', 'iz bırakan']} />
          <span className="split-line"><RotatingWord /></span>
        </h1>
        <div className="hero-bottom">
          <Reveal className="hero-copy" delay={.8}>
            <p className="lead">Tasarımı, kodu ve yayını tek elden düşünen bir web geliştiricisiyim. Ajansta sanayiden yeme-içmeye <b>{featuredProjects.length}+ canlı projede</b> görev aldım; hazır tema kullanmadan.</p>
            <div className="hero-me"><img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="" width="48" height="48" /><div><b>{profile.name}</b><span>{profile.title} · {profile.location}</span></div></div>
            <div className="hero-ctas">
              <Magnetic><Link to="/projeler" className="btn btn-ink">İşlerime göz atın <ArrowUpRight size={16} /></Link></Magnetic>
              <a href="#hizmetler" className="btn btn-ghost">Neler yapıyorum <ArrowDownRight size={16} /></a>
            </div>
          </Reveal>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease, delay: .5 }}>
            <HeroComposition project={hero} />
          </motion.div>
        </div>
      </div>
      <div className="hero-ticker">
        <Marquee speed={60}>
          {featuredProjects.slice(0, 40).map(p => <span key={p.title} className="ht-item">{p.title}<i>✺</i></span>)}
        </Marquee>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="section manifesto">
      <div className="wrap mf-grid">
        <div className="sec-index"><b>01</b><span>Yaklaşımım</span></div>
        <ScrollText className="mf-text" text="Bir web sitesi broşür değildir. Gece yarısı da çalışan en iyi satış temsilcinizdir. Ben onu öyle tasarlıyor, öyle kodluyor ve öyle yayına alıyorum — hazır tema yok, kopyala-yapıştır yok, ölçmeden karar yok." />
        <div className="mf-principles">
          {[['Önce dinlerim', 'Renk seçmeden önce işinizi, müşterinizi ve rakibinizi anlarım.'], ['Sonra çizerim', 'Her proje markaya özel tipografi, renk ve hareket diliyle sıfırdan tasarlanır.'], ['En son kodlarım', 'Hızlı, erişilebilir ve sizin yönetebileceğiniz temiz bir altyapıyla.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * .1} className="mf-p"><span className="mf-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceIndex() {
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(null);
  const preview = useRef(null);
  const listRef = useRef(null);
  const move = (e) => {
    const p = preview.current, l = listRef.current; if (!p || !l) return;
    const r = l.getBoundingClientRect();
    p.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
  };
  const cur = services.find(s => s.slug === hover);
  return (
    <section className="section services" id="hizmetler">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>02</b><span>Hizmet endeksi</span></div><SplitLines className="display-l" lines={['Beş disiplin,', 'tek kişi.']} /></div>
          <p className="lead">Her biri ayrı bir zanaat; hepsini aynı dilde ve birbirine bağlı düşünüyorum. Üzerine gelin, ne yaptığımı izleyin.</p>
        </div>
        <div className="svc-list" ref={listRef} onPointerMove={move} onPointerLeave={() => setHover(null)}>
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * .05} className={`svc-row ${open === s.slug ? 'is-open' : ''}`} style={{ '--c': s.color, '--ink-on': s.ink }}>
              <Link to={s.path} className="svc-link" onPointerEnter={() => setHover(s.slug)} onFocus={() => setHover(s.slug)} data-cursor="Keşfet">
                <span className="svc-no mono">{s.no}</span>
                <span className="svc-name">{s.name}</span>
                <span className="svc-line">{s.line}</span>
                <span className="svc-arrow" aria-hidden="true"><ArrowUpRight size={26} /></span>
              </Link>
              <button type="button" className="svc-toggle" aria-expanded={open === s.slug} aria-label={`${s.name} önizlemesini ${open === s.slug ? 'kapat' : 'aç'}`} onClick={() => setOpen(open === s.slug ? null : s.slug)}>{open === s.slug ? '–' : '+'}</button>
              <div className="svc-mobile-vg"><Vignette slug={s.slug} /><div className="svc-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></div>
            </Reveal>
          ))}
          <div className={`svc-preview ${cur ? 'is-on' : ''}`} ref={preview} style={{ '--c': cur?.color }} aria-hidden="true">
            {services.map(s => <div key={s.slug} className={`svc-pv ${hover === s.slug ? 'is-on' : ''}`}><Vignette slug={s.slug} /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  const list = FEATURED.map(t => featuredProjects.find(p => p.title === t)).filter(Boolean);
  return (
    <section className="section work">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>03</b><span>Seçili işler</span></div><SplitLines className="display-l" lines={['Canlıda,', 'çalışıyor.']} /></div>
          <div className="work-head-side">
            <p className="lead">Ajansta geliştirme ve yayın süreçlerinde görev aldığım kurumsal sitelerden seçmeler. Her birinin arkasında panelden yönetilen bir altyapı var.</p>
            <Link to="/projeler" className="text-link">Tüm {featuredProjects.length} projeyi görün <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="work-grid">
          {list.map((p, i) => {
            const st = storyOf(p);
            return (
              <motion.article key={p.title} className={`work-card w${i + 1}`} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .9, ease, delay: (i % 2) * .08 }}>
                <Link to={`/projeler/${projectSlug(p)}`} data-cursor="Hikâye">
                  <motion.div className="work-media" initial={{ clipPath: 'inset(18% 10% 18% 10%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.2, ease }}>
                    <ProjectVisual project={p} crop={i === 0 || i === 3 ? 760 : 900} width={1200} />
                  </motion.div>
                  <div className="work-meta">
                    <span className="mono">{String(i + 1).padStart(2, '0')} · {st.sector}</span>
                    <h3>{p.title}</h3>
                    <p>{st.summary}</p>
                    <div className="work-tags">{p.stack.slice(0, 4).map(s => <span key={s}>{s}</span>)}</div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const labTabs = [
  { id: 'site', name: 'Site kurucu', hint: 'Renk, stil ve tipografiyi değiştirin', path: '/web-tasarim', svc: 'Web Tasarım' },
  { id: 'shop', name: 'Ürün atölyesi', hint: 'Çantayı kişiselleştirin, sepete ekleyin', path: '/e-ticaret', svc: 'E-Ticaret' },
  { id: 'app', name: 'Mobil prototip', hint: 'Dokunun, kaydedin, temayı değiştirin', path: '/mobil-uygulama', svc: 'Mobil Uygulama' },
  { id: 'panel', name: 'Yönetim paneli', hint: 'Sipariş ekleyin, durum değiştirin', path: '/ozel-yazilim', svc: 'Özel Yazılım' },
];
function Lab() {
  const [tab, setTab] = useState('site');
  const t = labTabs.find(x => x.id === tab);
  return (
    <section className="section lab" id="laboratuvar">
      <div className="wrap">
        <div className="lab-head">
          <div><div className="sec-index"><b>04</b><span>Deneyim alanı</span></div><SplitLines className="display-l" lines={['Anlatmayalım,', 'deneyin.']} /></div>
          <p className="lead">Yaptığım işin küçük ama gerçekten çalışan örnekleri. Kurcalayın — bozamazsınız.</p>
        </div>
        <div className="lab-tabs" role="tablist" aria-label="Demolar">
          {labTabs.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} aria-controls="lab-panel" className={`lab-tab ${tab === x.id ? 'is-on' : ''}`} onClick={() => setTab(x.id)}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><strong>{x.name}</strong><small>{x.hint}</small>
            </button>
          ))}
        </div>
        <div className="lab-panel" id="lab-panel" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .4, ease }}>
              <Suspense fallback={<div className="page-loading lab-loading"><span>Demo yükleniyor</span></div>}>
              {tab === 'site' && <SiteBuilder compact />}
              {tab === 'shop' && <ProductCustomizer />}
              {tab === 'app' && <div className="lab-app"><AppPrototype /><div className="lab-app-note"><h3 className="display-s">Başparmakla<br />test edildi.</h3><p className="muted">Su takibi uygulaması prototipi: dört ekran, gerçek durum yönetimi, koyu tema ve dokunsal geri bildirim. Mobilde açarsanız titreşimi de hissedersiniz.</p></div></div>}
              {tab === 'panel' && <AdminDemo />}
              </Suspense>
            </motion.div>
          </AnimatePresence>
          <Link to={t.path} className="lab-more text-link">{t.svc} hizmetini inceleyin <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section className="section process" ref={ref}>
      <div className="wrap pr-grid">
        <div className="pr-side">
          <div className="sec-index"><b>05</b><span>Süreç</span></div>
          <SplitLines className="display-l" lines={['Fikirden', 'yayına', 'beş durak.']} />
          <p className="muted pr-note">Tipik bir kurumsal site 3–6 hafta, e-ticaret ve özel yazılım 6–10 hafta sürer. Her durağın sonunda elinizde somut bir çıktı olur.</p>
        </div>
        <div className="pr-steps">
          <div className="pr-line" aria-hidden="true"><motion.i style={{ height: h }} /></div>
          {process.map((s, i) => (
            <Reveal key={s.no} className="pr-step">
              <span className="pr-no" aria-hidden="true">{s.no}</span>
              <div className="pr-body">
                <div className="pr-top"><h3>{s.name}</h3><span className="mono">{s.time}</span></div>
                <p>{s.text}</p>
                <span className="pr-out">Çıktı → {s.out}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const sectors = new Set(featuredProjects.map(sectorOf)).size;
  const facts = [
    { n: `${featuredProjects.length}+`, t: 'canlı proje', d: 'Ajans temposunda, farklı sektörlerde geliştirme ve yayın süreçlerinde görev aldığım siteler.' },
    { n: `${sectors}`, t: 'farklı sektör', d: 'Sanayiden belediyelere, otellerden diyetisyenlere — her birinin dili ayrı.' },
    { n: '0', t: 'hazır tema', d: 'Her proje sıfırdan tasarlanır. Rakibinizin sitesine benzemez.' },
    { n: '1', t: 'muhatap', d: 'Tasarım, kod ve yayın aynı kişide: bende. Bilgi el değiştirirken kaybolmaz.' },
  ];
  return (
    <section className="section why">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>06</b><span>Neden ben</span></div><SplitLines className="display-l" lines={['Farkı', 'kaydırarak görün.']} /></div>
          <p className="lead">Soldaki tanıdık geldiyse yalnız değilsiniz. Aynı içerik, iki farklı yaklaşım — tutamacı sürükleyin.</p>
        </div>
        <Reveal><CompareSlider /></Reveal>
        <div className="why-facts">
          {facts.map((f, i) => (
            <Reveal key={f.t} delay={i * .08} className="why-fact"><strong>{f.n}</strong><h3>{f.t}</h3><p>{f.d}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const groups = ['Tümü', 'Arayüz', 'Sunucu', 'Veri', 'Mobil', 'Tasarım', 'Büyüme'];
const gColor = { 'Arayüz': 'var(--tomato)', 'Sunucu': 'var(--cobalt)', 'Veri': 'var(--sun)', 'Mobil': 'var(--mint)', 'Tasarım': 'var(--blush)', 'Büyüme': 'var(--paper-3)' };
function Toolbox() {
  const box = useRef(null);
  const [g, setG] = useState('Tümü');
  return (
    <section className="section toolbox">
      <div className="wrap tb-grid">
        <div className="tb-side">
          <div className="sec-index"><b>07</b><span>Alet çantası</span></div>
          <SplitLines className="display-m" lines={['Doğru iş için', 'doğru alet.']} />
          <p className="muted">Teknolojiyi moda diye değil, işinize yaradığı için seçerim. Etiketleri sürükleyip karıştırabilirsiniz.</p>
          <div className="tb-filters" role="group" aria-label="Kategori">
            {groups.map(x => <button key={x} type="button" className="chip" aria-pressed={g === x} onClick={() => setG(x)}>{x}</button>)}
          </div>
          <div className="tb-skills">
            {profile.skills.slice(0, 6).map(s => (
              <div key={s.name} className="tb-skill"><span>{s.name}</span><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: s.level / 100 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} /></div>
            ))}
          </div>
        </div>
        <div className="tb-pile" ref={box}>
          {tools.map((t, i) => (
            <motion.button type="button" key={t.name} className={`tb-chip ${g !== 'Tümü' && g !== t.group ? 'is-dim' : ''}`} style={{ '--c': gColor[t.group], '--r': `${(i * 37 % 24) - 12}deg` }}
              drag dragConstraints={box} dragElastic={.2} whileDrag={{ scale: 1.12, zIndex: 5, rotate: 0 }} whileHover={{ scale: 1.05 }}
              onClick={() => setG(t.group)} aria-label={`${t.name} — ${t.group}`}>
              {t.name}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section home-contact" id="iletisim">
      <div className="wrap hcon-grid">
        <div>
          <div className="sec-index"><b>11</b><span>İletişim</span></div>
          <SplitLines className="display-xl" lines={['Merhaba', 'demek', 'bedava.']} />
          <div className="hcon-direct">
            <a href={`mailto:${profile.email}`} className="hcon-mail">{profile.email}</a>
            <a href="tel:+905345206939">{profile.phone}</a>
            <span className="muted">{profile.location}</span>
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
      <Manifesto />
      <ServiceIndex />
      <FeaturedWork />
      <Lab />
      <Process />
      <WhyUs />
      <Toolbox />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
