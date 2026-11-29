import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useSeo } from '../../components/Seo';
import { SplitLines, Reveal } from '../../components/motion';
import { ServiceIntro, NextService } from '../../components/serviceKit';
import { FAQ, CtaBand } from '../../components/sections';
import { SerpPreview, CampaignCalc } from '../../components/demos/MarketingTools';
import { services } from '../../data/site';

const svc = services[4];
const queries = ['düzce kurumsal web sitesi', 'en yakın mobilya atölyesi', 'organik zeytinyağı satın al', 'endüstriyel filtre üreticisi'];

function TypingSearch() {
  const [qi, setQi] = useState(0);
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState('type');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(queries[0].length); setPhase('show'); return; }
    const q = queries[qi];
    let t;
    if (phase === 'type') t = setTimeout(() => n < q.length ? setN(n + 1) : setPhase('show'), 55);
    else if (phase === 'show') t = setTimeout(() => setPhase('erase'), 2600);
    else t = setTimeout(() => { if (n > 0) setN(n - 2 < 0 ? 0 : n - 2); else { setQi((qi + 1) % queries.length); setPhase('type'); } }, 18);
    return () => clearTimeout(t);
  }, [n, phase, qi]);
  const show = phase === 'show';
  return (
    <div className="tsearch" aria-hidden="true">
      <div className="ts-bar"><Search size={18} /><span>{queries[qi].slice(0, n)}<i className="ts-caret" /></span></div>
      <div className="ts-results">
        {[0, 1, 2].map(i => (
          <motion.div key={i} className={`ts-r ${i === 0 ? 'is-you' : ''}`} animate={{ opacity: show ? 1 : .25, y: show ? 0 : 8 }} transition={{ delay: show ? i * .12 : 0, duration: .4 }}>
            {i === 0 ? <><b>Siteniz.com</b><small>1. sırada · organik</small></> : <><b className="ts-ghost" /><small className="ts-ghost s" /></>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const channels = [
  ['Teknik SEO', 'Site hızı, indekslenme, yapılandırılmış veri, site haritası. Temel sağlam değilse içerik de sıralanmaz.', 'var(--sun)'],
  ['Arama ağı reklamları', 'Satın almaya en yakın aramalarda görünür olmak; bütçeyi dönüşüme göre yönetmek.', 'var(--tomato)'],
  ['Yerel görünürlük', 'İşletme profili, harita kaydı, yorum yönetimi — “yakınımdaki” aramalarında ilk sırada.', 'var(--mint)'],
  ['İçerik', 'Müşterinin sorduğu soruların cevabı olan sayfalar ve blog yazıları.', 'var(--white)'],
  ['Analitik', 'Hedefler, dönüşüm takibi ve anlaşılır aylık raporlar. Hangi kanal ne getiriyor, net.', 'var(--cobalt)'],
];

export default function MarketingPage() {
  useSeo({ ...svc.seo, path: svc.path });
  return (
    <div className="svc-page svc-mkt">
      <ServiceIntro svc={svc} title={['Bulunmayan site,', 'kapalı dükkândır.']}
        lead="Müşterileriniz sizi her gün arıyor — sadece sizi bulamıyorlar. Teknik SEO, reklam ve ölçümleme ile doğru aramada, doğru anda karşılarına çıkmanızı sağlıyorum.">
        <Reveal delay={.5}><TypingSearch /></Reveal>
      </ServiceIntro>

      <section className="section demo-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>01</b><span>SERP önizleme aracı</span></div><SplitLines className="display-m" lines={['Google’da nasıl', 'görünüyorsunuz?']} /></div>
            <p className="lead">Sayfa başlığınızı ve açıklamanızı yazın; arama sonucunda kesilip kesilmediğini piksel bazında görün. Kendi siteniz için gerçekten kullanabilirsiniz.</p>
          </div>
          <Reveal><SerpPreview /></Reveal>
        </div>
      </section>

      <section className="section channels">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>02</b><span>Kanallar</span></div><SplitLines className="display-m" lines={['Her kanal', 'bir rol oynar.']} /></div>
            <p className="lead">Hepsini birden değil; işinize en çok dönen kanaldan başlıyorum.</p>
          </div>
        </div>
        <div className="ch-strip">
          {channels.map(([t, d, c], i) => (
            <Reveal key={t} delay={i * .06} className="ch-card" style={{ '--c': c, '--r': `${(i % 2 ? 1.5 : -1.5)}deg` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section demo-sec calc-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>03</b><span>Bütçe hesaplayıcı</span></div><SplitLines className="display-m" lines={['Reklam bütçeniz', 'ne getirir?']} /></div>
            <p className="lead">Dört değeri değiştirin; tahmini tıklama, dönüşüm ve gelir anında hesaplansın. Masaya oturmadan önce gerçekçi bir çerçeve.</p>
          </div>
          <Reveal><CampaignCalc /></Reveal>
        </div>
      </section>

      <FAQ items={[
        { q: 'SEO sonuçları ne zaman görülür?', a: 'Teknik iyileştirmelerin etkisi birkaç hafta içinde görülmeye başlar; rekabetli kelimelerde kalıcı sıralama genellikle 3–6 ay sürer. Garanti sıralama vaat eden herkese şüpheyle yaklaşın.' },
        { q: 'Reklam bütçesini sen mi yönetiyorsun?', a: 'Reklam hesabı sizin adınıza açılır ve bütçe doğrudan reklam platformuna ödenir. Ben kurgu, optimizasyon ve raporlamayı yürütürüm.' },
        { q: 'Raporları nasıl alacağız?', a: 'Her ay; trafik, dönüşüm, maliyet ve sonraki ayın planını içeren sade bir rapor. Ham veriye erişiminiz her zaman açık.' },
      ]} title={['Pazarlama', 'üzerine.']} />
      <CtaBand color="var(--blush)" title={['Bulunmaya', 'hazır mısınız?']} />
      <NextService current={svc.slug} />
    </div>
  );
}
