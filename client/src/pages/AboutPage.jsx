import React from 'react';
import { motion } from 'framer-motion';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal, Marquee, ease } from '../components/motion';
import { ScrollText, CtaBand } from '../components/sections';
import { profile, featuredProjects } from '../data/profile';
import { pageSeo, tools } from '../data/site';
import { sectorOf } from '../lib/projects';

const values = [
  ['Az ama öz', 'Her bölüm, her animasyon bir işe yaramalı. Süs için süs yapmam.', 'var(--sun)', '-3deg'],
  ['Açık iletişim', 'Ne yaptığımı, ne kadar süreceğini ve neden öyle yaptığımı baştan söylerim.', 'var(--mint)', '2deg'],
  ['Teslimden sonra da', 'Site yayına girdiğinde iş bitmez; ölçer, düzeltir, büyütürüm.', 'var(--blush)', '-1.5deg'],
  ['Zanaat', 'Piksel hizası da, veritabanı indeksi de aynı özeni hak eder.', 'var(--white)', '3deg'],
];

export default function AboutPage() {
  useSeo({ ...pageSeo['/hakkimda'], path: '/hakkimda' });
  const sectors = new Set(featuredProjects.map(sectorOf)).size;
  const timeline = [
    ...profile.education.map(e => ({ period: e.period, title: e.degree, where: e.school, text: e.detail, kind: 'Eğitim' })),
    ...[...profile.experience].reverse().map(e => ({ period: e.period, title: e.role, where: e.company, text: e.points[0], kind: 'Deneyim' })),
    { period: 'Bugün', title: 'Yeni projeler', where: 'Düzce, TR · uzaktan', text: 'Ajansta edindiğim deneyimle web, yazılım ve mobil projeler geliştiriyorum; yeni iş birliklerine ve fırsatlara açığım.', kind: 'Şimdi' },
  ];
  return (
    <div className="about">
      <section className="page-hero about-hero">
        <div className="wrap ab-grid">
          <div className="ab-copy">
            <span className="kicker">Hakkımda</span>
            <SplitLines as="h1" immediate delay={.3} className="display-l" lines={['Ajans temposunda', 'yetiştim,', 'mühendis gözüyle', 'çalışırım.']} />
          </div>
          <motion.figure className="ab-portrait" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: .3 }}>
            <motion.div className="ab-photo" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.3, ease, delay: .4 }}>
              <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk portresi" width="520" height="650" />
            </motion.div>
            <figcaption><b>{profile.name}</b><span>{profile.title} · {profile.location}</span></figcaption>
            <span className="ab-shape s1" aria-hidden="true" /><span className="ab-shape s2" aria-hidden="true" />
          </motion.figure>
        </div>
      </section>

      <section className="section ab-story">
        <div className="wrap">
          <div className="sec-index"><b>01</b><span>Hikâye</span></div>
          <ScrollText className="mf-text" text="Ben Recep. Düzce Üniversitesi’nde bilgisayar mühendisliği okudum, ardından Düzce’de bir dijital ajansta stajyer olarak başladım ve orada yaklaşık iki yıl çalıştım. Onlarca sektörde, yüzlerce sayfada tasarımı koda, kodu canlı bir ürüne dönüştürmeyi öğrendim. Bugün aynı titizliği her projeye bire bir ilgilenerek taşıyorum." />
        </div>
      </section>

      <section className="section-tight ab-numbers">
        <div className="wrap abn-grid">
          {[[`${featuredProjects.length}+`, 'canlı web projesinde görev'], [`${sectors}`, 'farklı sektör'], ['2+', 'yıl ajans deneyimi'], [profile.education[0].detail.replace('GNO: ', ''), 'mühendislik not ortalaması']].map(([n, t], i) => (
            <Reveal key={t} delay={i * .06} className="abn"><strong>{n}</strong><span>{t}</span></Reveal>
          ))}
        </div>
      </section>

      <section className="section ab-time">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>02</b><span>Yol</span></div><SplitLines className="display-m" lines={['Sıradan bir', 'başlangıç değil.']} /></div>
            <p className="lead">Üniversite sıralarından ajans masasına, oradan bugüne.</p>
          </div>
          <ol className="tl">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title + t.period} delay={i * .06} className="tl-item">
                <span className="tl-kind mono">{t.kind}</span>
                <span className="tl-period">{t.period}</span>
                <h3>{t.title}</h3>
                <span className="tl-where">{t.where}</span>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section ab-values">
        <div className="wrap">
          <div className="sec-index"><b>03</b><span>Değerler</span></div>
          <SplitLines className="display-m" lines={['Masamın', 'kuralları.']} />
          <div className="val-board">
            {values.map(([t, d, c, r], i) => (
              <motion.div key={t} className="val-note" style={{ '--c': c, '--r': r }} drag dragSnapToOrigin whileDrag={{ scale: 1.05, rotate: 0, zIndex: 5 }}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, ease, delay: i * .08 }}>
                <span className="mono">Kural {String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-certs">
        <div className="wrap ac-grid">
          <div>
            <div className="sec-index"><b>04</b><span>Belgeler & yetkinlik</span></div>
            <SplitLines className="display-m" lines={['Öğrenmeyi', 'bırakmadım.']} />
            <p className="muted ac-ref">Akademik referans: {profile.references[0].name} ({profile.references[0].role}). İletişim bilgileri talep üzerine paylaşılır.</p>
          </div>
          <div className="stamps">
            {profile.certificates.map((c, i) => (
              <Reveal key={c} delay={i * .05} className="stamp" style={{ '--r': `${(i * 47 % 14) - 7}deg` }}><span>Sertifika</span><b>{c}</b></Reveal>
            ))}
          </div>
        </div>
        <div className="ab-tools"><Marquee speed={40}>{tools.map(t => <span key={t.name}>{t.name}<i>✺</i></span>)}</Marquee></div>
      </section>

      <CtaBand title={['Birlikte', 'çalışalım mı?']} />
    </div>
  );
}
