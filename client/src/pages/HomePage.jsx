import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { Reveal, SplitLines, Magnetic, Marquee, ease } from '../components/motion';
import { KineticName, SignaturePortrait } from '../components/Identity';
import { BrowserMock, PhoneMock } from '../components/Mockups';
import { CodeBg, CodeRule } from '../components/CodeTexture';
import Gallery from '../components/Gallery';
import { BriefForm } from '../components/sections';
import { areas, techs, now, pageSeo } from '../data/site';
import { cases } from '../data/cases';
import { notes, formatDate, readingMinutes } from '../data/notes';
import { profile, featuredProjects } from '../data/profile';

const pick = (t) => featuredProjects.find(p => p.title === t);

/* ---------- Hero: büyük ifade + gerçek projelerden kompozisyon ---------- */
function HeroStage() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer:fine)').matches) return;
    let raf, tx = 0, ty = 0, x = 0, y = 0;
    const move = (e) => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; };
    const loop = () => { x += (tx - x) * .06; y += (ty - y) * .06; el.style.setProperty('--mx', x.toFixed(3)); el.style.setProperty('--my', y.toFixed(3)); raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive: true }); loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); };
  }, []);
  const a = pick('Kefeli Sanat'), b = pick('Esmak Makine'), c = pick('Pronom Makine');
  return (
    <div className="hs" ref={ref}>
      <motion.div className="hs-layer hs-a" style={{ '--d': 18 }} initial={{ opacity: 0, y: 60, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: -2 }} transition={{ duration: 1.2, ease, delay: .45 }}>
        <Link to="/projeler/esmak-makine" data-cursor="İncele"><BrowserMock project={b} eager /></Link>
        <span className="hs-tag">Esmak Makine</span>
      </motion.div>
      <motion.div className="hs-layer hs-b" style={{ '--d': 34 }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: .65 }}>
        <Link to="/projeler/kefeli-sanat" data-cursor="İncele"><BrowserMock project={a} eager /></Link>
        <span className="hs-tag">Kefeli Sanat</span>
      </motion.div>
      <motion.div className="hs-layer hs-c" style={{ '--d': 58 }} initial={{ opacity: 0, y: 100, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 6 }} transition={{ duration: 1.2, ease, delay: .85 }}>
        <Link to="/projeler/pronom-makine" data-cursor="İncele"><PhoneMock project={c} eager /></Link>
        <span className="hs-tag">Pronom · mobil</span>
      </motion.div>
      <span className="hs-dot" aria-hidden="true" />
    </div>
  );
}

function Hero() {
  return (
    <section className="sc-hero">
      <CodeBg lines={18} />
      <div className="wrap sc-hero-grid">
        <div className="sc-hero-copy">
          <motion.div className="sc-hero-top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>
            <span className="kicker">Recep Öztürk — web geliştirici, Düzce</span>
          </motion.div>
          <KineticName lines={['Yaptıklarım', 'konuşsun.']} className="sc-title" />
          <motion.p className="sc-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: .8, ease }}>
            Ben Recep. Kurumsal markalar için web siteleri ve yönetim panelleri geliştiriyorum. Aşağıda, ekiplerle birlikte canlıya çıkardığım {featuredProjects.length} projeden birkaçı var.
          </motion.p>
          <motion.div className="sc-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: .8, ease }}>
            <Magnetic><a href="#isler" className="btn btn-ink">Projeleri keşfet <ArrowDown size={16} /></a></Magnetic>
            <Link to="/hakkimda" className="btn btn-ghost">Ben kimim? <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
        <HeroStage />
      </div>
      <div className="sc-hero-foot wrap">
        <span className="mono">Seçili işler · 2024 — 2026</span>
        <span className="mono sc-hero-list">{cases.slice(0, 6).map(c => c.short || c.title).join('  /  ')}</span>
      </div>
    </section>
  );
}

function WorkIntro() {
  return (
    <section className="work-intro" id="isler">
      <div className="wrap">
        <CodeRule text="// 01 — seçili projeler" />
        <div className="wi-head">
          <SplitLines className="wi-title" lines={['Seçili', 'işler']} />
          <p className="wi-side">Her biri farklı bir sektör, farklı bir problem. Üzerlerine gel — siteler çerçevenin içinde kendini gezdirir. Detayda masaüstü ve mobil görünümleri, bölümleri ve ne geliştirdiğimi bulacaksın.</p>
        </div>
      </div>
    </section>
  );
}

function AllWork() {
  return (
    <Link to="/projeler" className="allwork" data-cursor="Tümü">
      <div className="wrap allwork-inner">
        <span className="mono">Arşiv</span>
        <strong><span>Tüm projeler</span><em className="serif">({featuredProjects.length})</em></strong>
        <ArrowUpRight size={56} />
      </div>
      <Marquee speed={70}>{featuredProjects.slice(6, 46).map(p => <span key={p.title} className="aw-item">{p.title}<i>✺</i></span>)}</Marquee>
    </Link>
  );
}

function AboutTeaser() {
  return (
    <section className="section ab-teaser">
      <div className="wrap abt-grid">
        <div className="abt-sig"><SignaturePortrait name={profile.name} photo={import.meta.env.BASE_URL + 'recep.jpg'} /></div>
        <div className="abt-copy">
          <CodeRule text="// 02 — bu işlerin arkasında" />
          <SplitLines className="display-l" lines={['Merhaba,', 'ben Recep.']} />
          <p className="lead">Düzce Üniversitesi’nde bilgisayar mühendisliği okudum, ardından bir dijital ajansta iki yıla yakın çalıştım. Tiyatrodan sanayiye, alışveriş merkezlerinden belediyelere kadar onlarca sektörün sitesini kodladım ve canlıya aldım.</p>
          <div className="abt-facts">
            <div><b>{featuredProjects.length}+</b><span>canlı projede görev</span></div>
            <div><b>2+</b><span>yıl ajans deneyimi</span></div>
            <div><b>3.52</b><span>mühendislik GNO</span></div>
          </div>
          <Link to="/hakkimda" className="text-link">Hikâyenin tamamı <ArrowUpRight size={14} /></Link>
          <p className="abt-sig-note"><span className="mono">Not</span> Soldaki desen adımdan üretilmiş dijital imzam; karelere dokunabilirsin.</p>
        </div>
      </div>
    </section>
  );
}

function Doings() {
  const [on, setOn] = useState(null);
  return (
    <section className="section doings">
      <div className="wrap">
        <CodeRule text="// 03 — neler yapıyorum?" />
        <p className="doings-ben serif">Ben…</p>
        <div className="doings-list" onMouseLeave={() => setOn(null)}>
          {areas.map(a => (
            <Link key={a.id} to={`/uzmanlik#${a.id}`} className={`doing ${on === a.id ? 'is-on' : ''} ${on && on !== a.id ? 'is-off' : ''}`} style={{ '--c': a.color }}
              onMouseEnter={() => setOn(a.id)} onFocus={() => setOn(a.id)} data-cursor="Demo">
              <span className="doing-verb">{a.verb}<i>.</i></span>
              <span className="doing-more">
                <small className="mono">{a.no} · {a.name}</small>
                <span>{a.did[0]}</span>
                <span className="doing-cta">Çalışan örneğini gör <ArrowUpRight size={14} /></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  const [on, setOn] = useState(0);
  return (
    <section className="section xp">
      <div className="wrap">
        <div className="xp-head">
          <div><CodeRule text="// 04 — uzmanlık alanlarım" /><SplitLines className="display-m" lines={['Beş alan,', 'tek bakış.']} /></div>
          <Link to="/uzmanlik" className="text-link">Canlı demolarıyla incele <ArrowUpRight size={14} /></Link>
        </div>
        <div className="xp-cols" onMouseLeave={() => {}}>
          {areas.map((a, i) => (
            <Link key={a.id} to={`/uzmanlik#${a.id}`} className={`xp-col ${on === i ? 'is-on' : ''}`} style={{ '--c': a.color }} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <span className="xp-no">{a.no}</span>
              <strong className="xp-name">{a.name}</strong>
              <span className="xp-body">
                <span>{a.lead}</span>
                <small className="mono">{a.tools.join(' · ')}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { t: 'Dinlerim', d: 'Ekrana geçmeden önce işi, kullanıcıyı ve ilk ekranda okunacak cümleyi netleştiririm.', code: '// kim? ne istiyor? ilk cümle ne?' },
  { t: 'Kurgularım', d: 'Sayfa sırasını, içerik hiyerarşisini ve panelde nelerin yönetileceğini çizerim.', code: 'sayfalar: [anasayfa, urunler, iletisim]' },
  { t: 'Kodlarım', d: 'Mobilden başlayarak, hafif ve panelden yönetilebilir bir yapı kurarım.', code: '@media (min-width: 900px) { … }' },
  { t: 'Yayına alırım', d: 'Kontrol listemi yürür, canlıya alır, sonra ölçüp iyileştiririm.', code: 'git push → yayında ✓' },
];
function Approach() {
  return (
    <section className="section approach">
      <div className="wrap">
        <CodeRule text="// 05 — çalışma yaklaşımım" />
        <SplitLines className="display-m ap-title" lines={['Dört adım,', 'her projede.']} />
        <ol className="ap-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * .1} className="ap-step">
              <span className="ap-n serif">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <motion.code className="ap-code" initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'linear', delay: .4 + i * .15 }}>{s.code}</motion.code>
            </Reveal>
          ))}
        </ol>
        <Link to="/notlar/yayina-almadan-once-kontrol-listem" className="text-link ap-link">Yayın öncesi kontrol listemi oku <ArrowUpRight size={14} /></Link>
      </div>
    </section>
  );
}

function Tech() {
  const half = Math.ceil(techs.length / 2);
  return (
    <section className="tech-band">
      <div className="wrap tb-head">
        <CodeRule text="// 06 — kullandığım teknolojiler" />
        <Link to="/uzmanlik#kasif" className="text-link">Teknoloji kâşifi <ArrowUpRight size={14} /></Link>
      </div>
      <Marquee speed={46}>{techs.slice(0, half).map(t => <span key={t.name} className="tb-word">{t.name}<i>/</i></span>)}</Marquee>
      <Marquee speed={52} reverse>{techs.slice(half).map(t => <span key={t.name} className="tb-word is-out">{t.name}<i>/</i></span>)}</Marquee>
    </section>
  );
}

function LatestNotes() {
  return (
    <section className="section latest">
      <div className="wrap">
        <div className="path-head">
          <div><CodeRule text="// 07 — notlar" /><SplitLines className="display-m" lines={['Defterimden.']} /></div>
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
          <CodeRule text="// 08 — iletişim" />
          <SplitLines className="display-xl" lines={['Sıradaki', 'proje?']} />
          <div className="hcon-direct">
            <a href={`mailto:${profile.email}`} className="hcon-mail">{profile.email}</a>
            <span className="muted">{now.status}. Bir proje, bir iş fırsatı ya da sadece bir soru — yaz, dönerim.</span>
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
      <WorkIntro />
      <Gallery />
      <AllWork />
      <AboutTeaser />
      <Doings />
      <Expertise />
      <Approach />
      <Tech />
      <LatestNotes />
      <Hello />
    </>
  );
}
