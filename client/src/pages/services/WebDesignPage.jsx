import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSeo } from '../../components/Seo';
import { SplitLines, Reveal } from '../../components/motion';
import { ServiceIntro, RelatedWork, NextService, Deliverables } from '../../components/serviceKit';
import { FAQ, CtaBand } from '../../components/sections';
import SiteBuilder from '../../components/demos/SiteBuilder';
import ProjectVisual from '../../components/ProjectVisual';
import { services, faqs } from '../../data/site';
import { featuredProjects } from '../../data/profile';

const svc = services[0];

// Kaydırdıkça dağınık bloklar bir sayfa düzenine oturur.
const blocks = [
  { k: 'nav', from: [-120, -80, -18], cls: 'asm-nav' },
  { k: 'h1', from: [160, -140, 14], cls: 'asm-h1' },
  { k: 'txt', from: [-200, 60, -10], cls: 'asm-txt' },
  { k: 'btn', from: [240, 120, 30], cls: 'asm-btn' },
  { k: 'img', from: [220, -40, -8], cls: 'asm-img' },
  { k: 'c1', from: [-160, 200, 22], cls: 'asm-c1' },
  { k: 'c2', from: [40, 260, -26], cls: 'asm-c2' },
  { k: 'c3', from: [200, 220, 12], cls: 'asm-c3' },
];
function Block({ b, p }) {
  const x = useTransform(p, [0, 1], [b.from[0], 0]);
  const y = useTransform(p, [0, 1], [b.from[1], 0]);
  const r = useTransform(p, [0, 1], [b.from[2], 0]);
  return <motion.div className={`asm-b ${b.cls}`} style={{ x, y, rotate: r }} />;
}
function Assemble() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'center 0.55'] });
  const label = useTransform(scrollYProgress, [0, .95, 1], ['parçalar…', 'parçalar…', 'tasarım ✓']);
  return (
    <div className="asm" ref={ref} aria-hidden="true">
      <div className="asm-frame">{blocks.map(b => <Block key={b.k} b={b} p={scrollYProgress} />)}</div>
      <motion.span className="asm-label mono">{label}</motion.span>
    </div>
  );
}

const pins = [
  { x: 14, y: 5, t: 'Okunaklı navigasyon', d: 'En çok aranan sayfa en fazla iki tık uzakta. Menü mobilde başparmak hizasında.' },
  { x: 62, y: 36, t: 'Tek bir ana mesaj', d: 'Ziyaretçi 3 saniyede “burası ne yapıyor?” sorusunun cevabını almalı. Tek H1, net değer önerisi.' },
  { x: 22, y: 12, t: 'Görünür çağrı (CTA)', d: 'Teklif, arama veya WhatsApp — her ekranda bir sonraki adım belli.' },
  { x: 30, y: 72, t: 'Güven sinyalleri', d: 'Gerçek ürün fotoğrafları, referanslar, sertifikalar. Stok görsel değil, sizin işiniz.' },
  { x: 82, y: 88, t: 'Hız ve teknik temel', d: 'Optimize görseller, temiz HTML, meta etiketleri ve site haritası — Google da okusun.' },
];
function Anatomy() {
  const [on, setOn] = useState(0);
  const p = featuredProjects.find(x => x.title === 'Esmak Makine') || featuredProjects[0];
  return (
    <section className="section anatomy">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>03</b><span>Bir sitenin anatomisi</span></div><SplitLines className="display-m" lines={['Güzel görünmek', 'işin yarısı.']} /></div>
          <p className="lead">Görev aldığım canlı bir proje üzerinde, iyi bir kurumsal sitenin beş kritik noktası. Numaralara dokunun.</p>
        </div>
        <div className="ana-grid">
          <div className="ana-shot">
            <ProjectVisual project={p} crop={760} />
            {pins.map((pin, i) => (
              <button key={pin.t} type="button" className={`ana-pin ${on === i ? 'is-on' : ''}`} style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} aria-pressed={on === i} aria-label={`${i + 1}: ${pin.t}`}>{i + 1}</button>
            ))}
          </div>
          <ol className="ana-list">
            {pins.map((pin, i) => (
              <li key={pin.t} className={on === i ? 'is-on' : ''}>
                <button type="button" onClick={() => setOn(i)}><span className="mono">{String(i + 1).padStart(2, '0')}</span><strong>{pin.t}</strong></button>
                <p>{pin.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function WebDesignPage() {
  useSeo({ ...svc.seo, path: svc.path });
  return (
    <div className="svc-page svc-web">
      <ServiceIntro svc={svc} title={['Görülmek için değil,', 'hatırlanmak için.']}
        lead="Markanıza özel çizilmiş, hızlı açılan, mobilde kusursuz ve panelden kendiniz yönetebileceğiniz kurumsal web siteleri. Kaydırın — bir sitenin nasıl kurulduğunu izleyin.">
        <Assemble />
      </ServiceIntro>

      <Deliverables index="01" title={['Bir siteden', 'fazlası.']} items={[
        ['Markaya özel arayüz', 'Tipografi, renk, ikon ve hareket dili sıfırdan; rakibinize benzemeyen bir kimlik.'],
        ['Yönetim paneli', 'Sayfa, ürün, galeri, haber ve form kayıtlarını kod bilmeden yönetin.'],
        ['Mobil öncelikli yerleşim', 'Küçültülmüş masaüstü değil; parmakla kullanılmak için ayrı düşünülmüş ekranlar.'],
        ['Teknik SEO temeli', 'Semantik HTML, meta yönetimi, site haritası, yapılandırılmış veri.'],
        ['Hız optimizasyonu', 'Görsel sıkıştırma, tembel yükleme ve gereksiz koddan arındırılmış sayfalar.'],
        ['Yayın, SSL ve yedek', 'Alan adı, sunucu, sertifika ve düzenli yedekleme — anahtar teslim.'],
      ]} />

      <section className="section builder-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>02</b><span>Canlı deneyin</span></div><SplitLines className="display-m" lines={['Sitenizin karakterini', 'şimdi seçin.']} /></div>
            <p className="lead">Palet, stil, tipografi ve buton şeklini değiştirin; genişliği daraltıp sitenin mobilde nasıl davrandığını görün. Beğendiğiniz kombinasyonun CSS tokenlarını kopyalayıp bana gönderin.</p>
          </div>
          <Reveal><SiteBuilder withWidth /></Reveal>
        </div>
      </section>

      <Anatomy />

      <section className="section-tight web-numbers">
        <div className="wrap wn-grid">
          {[['3–6', 'hafta', 'tipik kurumsal site süresi'], ['5+', 'cihaz', 'genişliğinde test'], [`${featuredProjects.length}+`, 'site', 'geliştirme ve yayınında görev aldım']].map(([n, u, d]) => (
            <Reveal key={d} className="wn"><strong>{n}<small>{u}</small></strong><span>{d}</span></Reveal>
          ))}
        </div>
      </section>

      <RelatedWork index="04" titles={['Kefeli Sanat', 'Ertürk Gayrimenkul', 'The Oba Hotel']} />
      <FAQ items={[faqs[0], faqs[1], faqs[2], faqs[4]]} title={['Web tasarım', 'üzerine.']} />
      <CtaBand color="var(--tomato)" title={['Siteniz', 'hatırlansın.']} />
      <NextService current={svc.slug} />
    </div>
  );
}
