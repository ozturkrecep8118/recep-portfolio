import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSeo } from '../../components/Seo';
import { SplitLines, Reveal, ease } from '../../components/motion';
import { ServiceIntro, RelatedWork, NextService } from '../../components/serviceKit';
import { FAQ, CtaBand } from '../../components/sections';
import AdminDemo from '../../components/demos/AdminDemo';
import { services } from '../../data/site';

const svc = services[1];

const nodes = [
  { id: 'siparis', name: 'Sipariş', x: 14, y: 22, d: 'Web, telefon ve bayi siparişleri tek listede toplanır.' },
  { id: 'stok', name: 'Stok', x: 84, y: 18, d: 'Sipariş onaylandığında stok otomatik düşer, kritik seviyede uyarı gelir.' },
  { id: 'musteri', name: 'Müşteri', x: 8, y: 70, d: 'Her müşterinin geçmişi, teklifleri ve notları tek kartta.' },
  { id: 'teklif', name: 'Teklif', x: 50, y: 92, d: 'Şablondan PDF teklif üretilir, e-postayla gönderilir, onay takip edilir.' },
  { id: 'rapor', name: 'Rapor', x: 90, y: 72, d: 'Ciro, kârlılık ve performans; Excel’e dökmeden, anlık.' },
  { id: 'eposta', name: 'Bildirim', x: 50, y: 6, d: 'Durum değiştiğinde ilgili kişiye e-posta / SMS gider.' },
];
function SystemMap() {
  const [on, setOn] = useState(null);
  const cur = nodes.find(n => n.id === on);
  return (
    <div className="sysmap">
      <svg className="sysmap-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map(n => <line key={n.id} x1="50" y1="50" x2={n.x} y2={n.y} className={on === n.id ? 'is-on' : ''} />)}
      </svg>
      <div className="sysmap-core"><strong>Paneliniz</strong><small>tek gerçek kaynak</small></div>
      {nodes.map(n => (
        <button type="button" key={n.id} className={`sysmap-node ${on === n.id ? 'is-on' : ''}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}
          onMouseEnter={() => setOn(n.id)} onFocus={() => setOn(n.id)} onClick={() => setOn(on === n.id ? null : n.id)} aria-pressed={on === n.id}>{n.name}</button>
      ))}
      <div className="sysmap-info" aria-live="polite">{cur ? <><b>{cur.name}</b> — {cur.d}</> : 'Bir modülün üzerine gelin veya dokunun.'}</div>
    </div>
  );
}

const cases = [
  { id: 'teklif', name: 'Teklif & CRM', pain: 'Teklifler Word dosyalarında, takip WhatsApp’ta, kimin neyi beklediği belirsiz.', flow: ['Talep formu', 'Teklif şablonu', 'PDF + e-posta', 'Onay takibi', 'Siparişe dönüşüm'] },
  { id: 'stok', name: 'Stok & Üretim', pain: 'Depodaki miktar ile sistemdeki miktar hiçbir zaman aynı değil.', flow: ['Barkodlu giriş', 'Üretim emri', 'Otomatik düşüm', 'Kritik stok uyarısı', 'Tedarikçi siparişi'] },
  { id: 'randevu', name: 'Randevu', pain: 'Telefon trafiği, çakışan randevular ve gelmeyen müşteriler.', flow: ['Online takvim', 'Uygun saat seçimi', 'SMS hatırlatma', 'İptal / erteleme', 'Günlük ajanda'] },
  { id: 'b2b', name: 'Bayi portalı', pain: 'Bayiler fiyat listesini e-postayla istiyor, siparişler faksla geliyor.', flow: ['Bayiye özel giriş', 'Kişisel fiyat listesi', 'Hızlı sipariş', 'Cari ekstre', 'Sevkiyat durumu'] },
];
function UseCases() {
  const [id, setId] = useState(cases[0].id);
  const c = cases.find(x => x.id === id);
  return (
    <section className="section cases">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>01</b><span>Senaryolar</span></div><SplitLines className="display-m" lines={['Hangi dert', 'tanıdık geliyor?']} /></div>
          <p className="lead">Özel yazılım bir ürün değil, bir derde verilen cevaptır. En sık karşılaştığımız dördü:</p>
        </div>
        <div className="cases-grid">
          <div className="cases-tabs" role="tablist" aria-label="Senaryolar">
            {cases.map(x => <button key={x.id} type="button" role="tab" aria-selected={id === x.id} className={id === x.id ? 'is-on' : ''} onClick={() => setId(x.id)}>{x.name}</button>)}
          </div>
          <div className="cases-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div key={c.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: .35, ease }}>
                <p className="cases-pain"><span className="mono">Dert</span>{c.pain}</p>
                <div className="cases-flow"><span className="mono">Çözüm akışı</span>
                  <ol>{c.flow.map((f, i) => <motion.li key={f} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .07 }}>{f}</motion.li>)}</ol>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const layers = [
  ['Arayüz', 'Ekibinizin her gün kullanacağı ekranlar: hızlı, sade, klavyeyle çalışan.', 'var(--sun)'],
  ['API', 'Web, mobil ve diğer sistemlerin konuştuğu güvenli kapı.', 'var(--mint)'],
  ['İş kuralları', 'Fiyat, onay, yetki ve bildirim mantığınız — kodda değil, ayarlarda.', 'var(--blush)'],
  ['Veritabanı', 'MySQL / SQL Server; ilişkisel, yedekli, raporlanabilir.', 'var(--paper)'],
  ['Altyapı', 'Sunucu, SSL, yedekleme, loglama ve izleme.', 'var(--ink)'],
];

export default function SoftwarePage() {
  useSeo({ ...svc.seo, path: svc.path });
  const [layer, setLayer] = useState(null);
  return (
    <div className="svc-page svc-soft">
      <ServiceIntro svc={svc} title={["Excel'i", 'emekliye ayıralım.']}
        lead="Dağınık tabloları, e-posta zincirlerini ve “kimde kalmıştı?” sorularını tek bir panele topluyoruz. İşinize göre ölçülmüş, sizinle büyüyen yazılımlar.">
        <Reveal delay={.5}><SystemMap /></Reveal>
      </ServiceIntro>

      <UseCases />

      <section className="section demo-sec soft-demo">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>02</b><span>Çalışan örnek</span></div><SplitLines className="display-m" lines={['Bu bir ekran görüntüsü', 'değil.']} /></div>
            <p className="lead">Bir mobilya atölyesi için sipariş paneli. Sipariş ekleyin, durum değiştirin, arayın, grafiğe tıklayıp filtreleyin. Değişiklikler tarayıcınızda saklanır.</p>
          </div>
          <Reveal><AdminDemo /></Reveal>
        </div>
      </section>

      <section className="section layers-sec">
        <div className="wrap layers-grid">
          <div>
            <div className="sec-index"><b>03</b><span>Mimari</span></div>
            <SplitLines className="display-m" lines={['Görünen ekran,', 'görünmeyen', 'mühendislik.']} />
            <p className="muted layers-note">{layer !== null ? layers[layer][1] : 'Katmanların üzerine gelin: her biri ayrı tasarlanır, birbirine sağlam bağlanır.'}</p>
          </div>
          <div className="layers-stack" onMouseLeave={() => setLayer(null)}>
            {layers.map(([n, , c], i) => (
              <button type="button" key={n} className={`layer ${layer === i ? 'is-on' : ''}`} style={{ '--c': c, '--i': i, zIndex: 10 - i }}
                onMouseEnter={() => setLayer(i)} onFocus={() => setLayer(i)} onClick={() => setLayer(i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>{n}
              </button>
            ))}
          </div>
        </div>
      </section>

      <RelatedWork index="04" heading={['Panelli', 'projelerden.']} titles={['Pronom Makine', 'GDC Lojistik', 'Cumayeri Belediyesi']} />
      <FAQ items={[
        { q: 'Hazır bir yazılım almak yerine neden özel yazılım?', a: 'Hazır yazılımlar işinizi kendi kalıbına sokar; özel yazılım ise sizin iş akışınıza göre şekillenir. Lisans maliyeti yoktur, ihtiyaç değiştikçe birlikte büyür.' },
        { q: 'Mevcut verilerimizi aktarabilir misiniz?', a: 'Evet. Excel, CSV veya mevcut veritabanınızdaki kayıtları temizleyip yeni sisteme aktarıyoruz.' },
        { q: 'Kaç kişi aynı anda kullanabilir?', a: 'Kullanıcı sayısına göre lisans yok. Rol ve yetki tanımlarıyla her çalışan yalnızca görmesi gerekeni görür.' },
        { q: 'Proje ne kadar sürer?', a: 'Kapsama göre 6–10 hafta tipiktir. İlk çalışan sürümü genelde 2–3 haftada görürsünüz; sonra birlikte iyileştiririz.' },
      ]} title={['Özel yazılım', 'üzerine.']} />
      <CtaBand color="var(--mint)" title={['Hangi tablo', 'sizi yoruyor?']} text="Bize mevcut Excel dosyanızı ya da iş akışınızı anlatın; ilk görüşmede neyin otomatikleşebileceğini birlikte çıkaralım." />
      <NextService current={svc.slug} />
    </div>
  );
}
