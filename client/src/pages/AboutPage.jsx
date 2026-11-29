import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, Marquee, ease } from '../components/motion';
import { ScrollText, CtaBand } from '../components/sections';
import { profile, featuredProjects } from '../data/profile';
import { pageSeo, ideas, techs } from '../data/site';

const facts = [
  { t: 'Düzce, TR', r: '-8deg', x: '-6%', y: '8%', c: 'var(--sun)' },
  { t: `${featuredProjects.length}+ proje`, r: '6deg', x: '70%', y: '14%', c: 'var(--mint)' },
  { t: 'GNO 3.52', r: '-4deg', x: '-10%', y: '70%', c: 'var(--blush)' },
  { t: '2020’den beri kod', r: '5deg', x: '58%', y: '84%', c: 'var(--white)' },
];

const rules = [
  ['Önce cümle, sonra sayfa', 'Renge ve yazı tipine geçmeden önce ziyaretçinin ilk ekranda okuyacağı cümleyi yazarım.', 'var(--sun)', '-3deg'],
  ['Az ama öz', 'Her bölüm, her animasyon bir işe yaramalı. Süs için süs yapmam.', 'var(--mint)', '2deg'],
  ['Ne yaptığımı söylerim', 'Ne yapacağımı, ne kadar süreceğini ve neden öyle yaptığımı baştan anlatırım.', 'var(--blush)', '-1.5deg'],
  ['Yayın bitiş değil', 'Site canlıya çıktıktan sonra ölçer, düzeltir, iyileştiririm.', 'var(--white)', '3deg'],
];

const problems = [
  { id: 'yavas', name: 'Site çok yavaş açılıyor', steps: [
    ['Gözlemle', 'Sayfayı mobil ağda açar, ilk görünen içeriğin ne kadar sürede geldiğine bakarım.'],
    ['Daralt', 'İndirilen dosyaları boyuta göre sıralarım; suçlu çoğu zaman tek bir dev görsel ya da gereksiz bir eklentidir.'],
    ['Düzelt', 'Görseli doğru ölçüye kırpar, WebP’ye çevirir, ekran dışındakileri tembel yüklerim.'],
    ['Önle', 'Panelde yükleme sırasında otomatik boyutlandırma ekler, bir daha olmamasını sağlarım.'],
  ] },
  { id: 'panel', name: 'Müşteri panelden içerik ekleyemiyor', steps: [
    ['Gözlemle', 'Müşteriden işlemi benim önümde yapmasını isterim — tahmin yerine gözlem.'],
    ['Daralt', 'Takıldığı yeri bulurum: genellikle teknik bir alan adı ya da belirsiz bir görsel ölçüsüdür.'],
    ['Düzelt', 'Alan adlarını sitedeki karşılığıyla değiştirir, yanına kısa bir açıklama eklerim.'],
    ['Önle', 'Benzer alanları tüm panelde aynı dille düzenler, kısa bir kullanım notu bırakırım.'],
  ] },
  { id: 'form', name: 'İletişim formundan mesaj gelmiyor', steps: [
    ['Gözlemle', 'Formu kendi adresimle doldurur, mesajın nerede kaybolduğunu izlerim.'],
    ['Daralt', 'Sunucu kayıtlarına, e-posta ayarlarına ve spam klasörüne bakarım.'],
    ['Düzelt', 'Gönderim ayarını düzeltir, mesajları ayrıca veritabanına da kaydederim.'],
    ['Önle', 'Basit bir spam koruması ve başarısız gönderimler için uyarı eklerim.'],
  ] },
  { id: 'mobil', name: 'Mobilde menü ekrandan taşıyor', steps: [
    ['Gözlemle', '360 piksellik en dar ekranda sayfayı tek tek gezerim.'],
    ['Daralt', 'Taşmaya sebep olan öğeyi geliştirici araçlarıyla bulurum: sabit genişlik ya da uzun bir kelime.'],
    ['Düzelt', 'Sabit ölçüleri esnek birimlerle değiştirir, menüyü mobil için ayrı kurgularım.'],
    ['Önle', 'Yayın öncesi kontrol listeme dar ekran testini eklerim.'],
  ] },
];

function Solver() {
  const [id, setId] = useState(problems[0].id);
  const p = problems.find(x => x.id === id);
  return (
    <div className="solver">
      <div className="solver-pick" role="tablist" aria-label="Problem seç">
        {problems.map(x => <button key={x.id} type="button" role="tab" aria-selected={id === x.id} className={id === x.id ? 'is-on' : ''} onClick={() => setId(x.id)}>“{x.name}”</button>)}
      </div>
      <div className="solver-steps" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.ol key={p.id} initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: .14 } } }}>
            {p.steps.map(([t, d], i) => (
              <motion.li key={t} variants={{ h: { opacity: 0, y: 24 }, s: { opacity: 1, y: 0, transition: { duration: .45, ease } } }}>
                <span className="solver-n">{i + 1}</span><b>{t}</b><p>{d}</p>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AboutPage() {
  useSeo({ ...pageSeo['/hakkimda'], path: '/hakkimda' });
  return (
    <div className="about2">
      <section className="page-hero ab2-hero">
        <div className="wrap ab2-grid">
          <div>
            <span className="kicker">Hakkımda</span>
            <SplitLines as="h1" immediate delay={.25} className="ab2-title" lines={['Ben', 'Recep.']} />
            <Reveal delay={.6}><p className="lead">Bilgisayar mühendisiyim. Kod yazmayı, bir şeyi güzel göstermek kadar seviyorum; en çok da ikisinin aynı anda doğru olduğu anları.</p></Reveal>
          </div>
          <div className="ab2-photo-wrap">
            <motion.div className="ab2-photo" initial={{ clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)' }} transition={{ duration: 1.3, ease, delay: .3 }}>
              <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk portresi" width="520" height="650" />
            </motion.div>
            {facts.map((f, i) => (
              <motion.span key={f.t} className="ab2-fact" style={{ left: f.x, top: f.y, '--c': f.c, rotate: f.r }} drag dragSnapToOrigin
                initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * .12, type: 'spring', stiffness: 260, damping: 16 }}>{f.t}</motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-story">
        <div className="wrap">
          <div className="sec-index"><b>01</b><span>Hikâyem</span></div>
          <ScrollText className="mf-text" text="Düzce Üniversitesi’nde bilgisayar mühendisliği okudum. Swift stajıyla mobil dünyayı denedim, sonra bir dijital ajansa stajyer olarak girdim ve orada yaklaşık iki yıl çalıştım. Tiyatro topluluklarından makine üreticilerine, alışveriş merkezlerinden belediyelere kadar onlarca sektörün sitesini kodladım, panellerini bağladım, canlıya aldım. Bu site, o yıllarda öğrendiklerimin kendi adıma yaptığım ilk büyük özeti." />
        </div>
      </section>

      <section className="section ab-values">
        <div className="wrap">
          <div className="sec-index"><b>02</b><span>Nasıl çalışırım?</span></div>
          <SplitLines className="display-m" lines={['Masamın', 'kuralları.']} />
          <p className="muted ab-drag-hint">Notları sürükleyebilirsin.</p>
          <div className="val-board">
            {rules.map(([t, d, c, r], i) => (
              <motion.div key={t} className="val-note" style={{ '--c': c, '--r': r }} drag dragSnapToOrigin whileDrag={{ scale: 1.05, rotate: 0, zIndex: 5 }}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, ease, delay: i * .08 }}>
                <span className="mono">Kural {String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section solver-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>03</b><span>Problem çözme</span></div><SplitLines className="display-m" lines={['Bir sorun çıktığında', 'kafamın içi.']} /></div>
            <p className="lead">Gerçek projelerde sık karşılaştığım dört durumdan birini seç; nasıl ilerlediğimi adım adım göstereyim.</p>
          </div>
          <Solver />
        </div>
      </section>

      <section className="section ab-exp">
        <div className="wrap ab-exp-grid">
          <div className="ab-exp-side">
            <div className="sec-index"><b>04</b><span>Deneyim</span></div>
            <SplitLines className="display-m" lines={['Çalışma', 'geçmişim.']} />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn profilim <ArrowUpRight size={14} /></a>
          </div>
          <ol className="exp-list">
            {profile.experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.period} delay={i * .06} className="exp-item">
                <span className="exp-period">{e.period}</span>
                <div><h3>{e.role}</h3><span className="exp-co">{e.company}</span><ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></div>
              </Reveal>
            ))}
            {profile.education.map(e => (
              <Reveal as="li" key={e.school} className="exp-item is-edu">
                <span className="exp-period">{e.period}</span>
                <div><h3>{e.degree}</h3><span className="exp-co">{e.school} · {e.detail}</span></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section ideas-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>05</b><span>Fikir defteri</span></div><SplitLines className="display-m" lines={['Üzerinde', 'çalıştıklarım.']} /></div>
            <p className="lead">Kendi zamanımda geliştirdiğim yan projeler.</p>
          </div>
          <div className="ideas">
            {ideas.map((d, i) => (
              <Reveal key={d.name} delay={i * .08} className="idea">
                <span className={`idea-state s${i}`}>{d.state}</span>
                <h3>{d.name}</h3><p>{d.text}</p>
                <div className="idea-tags">{d.tags.map(t => <span key={t}>{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-certs">
        <div className="wrap ac-grid">
          <div>
            <div className="sec-index"><b>06</b><span>Öğrenmeye devam</span></div>
            <SplitLines className="display-m" lines={['Belgeler &', 'sertifikalar.']} />
            <p className="muted ac-ref">Akademik referans: {profile.references[0].name} ({profile.references[0].role}). İletişim bilgileri talep üzerine paylaşılır.</p>
            <Link to="/uzmanlik#kasif" className="text-link">Teknoloji kâşifine git <ArrowUpRight size={14} /></Link>
          </div>
          <div className="stamps">
            {profile.certificates.map((c, i) => (
              <Reveal key={c} delay={i * .05} className="stamp" style={{ '--r': `${(i * 47 % 14) - 7}deg` }}><span>Sertifika</span><b>{c}</b></Reveal>
            ))}
          </div>
        </div>
        <div className="ab-tools"><Marquee speed={40}>{techs.map(t => <span key={t.name}>{t.name}<i>✺</i></span>)}</Marquee></div>
      </section>

      <CtaBand title={['Tanıştığımıza', 'memnun oldum.']} text="Bir sonraki adım senden: bir proje, bir iş fırsatı ya da sadece bir merhaba." />
    </div>
  );
}
