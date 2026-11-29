import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSeo } from '../../components/Seo';
import { SplitLines, Reveal, Marquee, ease } from '../../components/motion';
import { ServiceIntro, RelatedWork, NextService } from '../../components/serviceKit';
import { FAQ, CtaBand } from '../../components/sections';
import ProductCustomizer from '../../components/demos/ProductCustomizer';
import { services } from '../../data/site';

const svc = services[2];

function Receipt() {
  const lines = [['Kanvas çanta · M', '570,00'], ['Kişisel baskı', '75,00'], ['Kahve 250 g ×2', '640,00'], ['Kupon: ILKSIPARIS', '-80,00'], ['Kargo', '0,00']];
  return (
    <div className="receipt" aria-hidden="true">
      <div className="rc-paper">
        <strong>MAĞAZANIZ</strong><small>Sipariş #20481 · 14:32</small>
        <hr />
        {lines.map(([a, b], i) => <div key={a} className="rc-line" style={{ '--i': i }}><span>{a}</span><span>{b}</span></div>)}
        <hr />
        <div className="rc-line rc-total" style={{ '--i': 6 }}><span>TOPLAM</span><span>1.205,00 ₺</span></div>
        <div className="rc-stamp" style={{ '--i': 7 }}>ÖDENDİ</div>
        <div className="rc-barcode" />
      </div>
    </div>
  );
}

const leaks = [
  { id: 'kargo', pct: 48, t: 'Sürpriz maliyetler', fix: 'Kargo ve vergiler ürün sayfasında görünür; ücretsiz kargo eşiği sepette ilerleme çubuğuyla gösterilir.' },
  { id: 'uyelik', pct: 26, t: 'Zorunlu üyelik', fix: 'Misafir olarak ödeme. Üyelik, sipariş tamamlandıktan sonra tek tıkla önerilir.' },
  { id: 'guven', pct: 25, t: 'Güven eksikliği', fix: '3D Secure, SSL, iade politikası ve gerçek müşteri fotoğrafları ödeme anında görünür.' },
  { id: 'uzun', pct: 22, t: 'Uzun ödeme akışı', fix: 'Üç adım, otomatik adres tamamlama, kayıtlı kart ve tek ekranda özet.' },
  { id: 'hiz', pct: 17, t: 'Hatalar ve yavaşlık', fix: 'Optimize görseller, tembel yükleme ve hafif kod — mobil ağda bile hızlı.' },
];
function Funnel() {
  const [on, setOn] = useState(leaks[0].id);
  const cur = leaks.find(l => l.id === on);
  return (
    <section className="section funnel">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="sec-index"><b>02</b><span>Sepet terki</span></div><SplitLines className="display-m" lines={['Sepette bekleyen', 'para.']} /></div>
          <p className="lead">Alışveriş sepetlerinin büyük kısmı ödeme yapılmadan terk edilir. Ziyaretçilerin en sık söylediği sebepler — ve her birine tasarım cevabımız.</p>
        </div>
        <div className="fn-grid">
          <div className="fn-bars" role="tablist" aria-label="Terk sebepleri">
            {leaks.map(l => (
              <button key={l.id} type="button" role="tab" aria-selected={on === l.id} className={`fn-bar ${on === l.id ? 'is-on' : ''}`} onClick={() => setOn(l.id)} onMouseEnter={() => setOn(l.id)}>
                <span className="fn-t">{l.t}</span>
                <span className="fn-track"><motion.i initial={{ width: 0 }} whileInView={{ width: `${l.pct * 1.8}%` }} viewport={{ once: true }} transition={{ duration: 1, ease }} /></span>
                <span className="fn-p">%{l.pct}</span>
              </button>
            ))}
            <small className="muted fn-src">Oranlar, Baymard Institute’un sepet terki araştırmalarında öne çıkan sebeplerin yaklaşık dağılımını yansıtır; katılımcılar birden fazla sebep seçebilir.</small>
          </div>
          <div className="fn-fix" role="tabpanel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35, ease }}>
                <span className="mono">Bizim çözümümüz</span>
                <h3>{cur.t}</h3>
                <p>{cur.fix}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const backroom = [
  ['Ödeme altyapısı', 'Sanal POS ve ödeme kuruluşu entegrasyonları, taksit ve 3D Secure.'],
  ['Kargo', 'Kargo firması entegrasyonu, otomatik takip numarası ve bilgilendirme.'],
  ['Stok & varyant', 'Renk, beden, ölçü varyantları; stok ve kritik seviye uyarıları.'],
  ['Kampanya motoru', 'Kupon, sepette indirim, ücretsiz kargo eşiği, paket fiyat.'],
  ['Fatura & muhasebe', 'Sipariş verilerinin e-fatura ve muhasebe sistemlerine aktarımı.'],
  ['Analitik', 'Dönüşüm hunisi, sepet terki ve ürün performansı raporları.'],
];

export default function EcommercePage() {
  useSeo({ ...svc.seo, path: svc.path });
  return (
    <div className="svc-page svc-shop">
      <ServiceIntro svc={svc} title={['Vitrin değil,', 'kasa.']}
        lead="Güzel ürün fotoğrafları yetmez. Ürünü keşfettiren, ikna eden ve iki dakikada ödemeye götüren mağazalar tasarlıyoruz — arka odası da en az vitrin kadar düzenli.">
        <Receipt />
      </ServiceIntro>

      <div className="shop-ticker"><Marquee speed={30}>{['Sepete eklendi', 'Ödeme onaylandı', 'Kargoya verildi', 'Teslim edildi', 'Tekrar sipariş'].map(t => <span key={t}>{t} <i>→</i></span>)}</Marquee></div>

      <section className="section demo-sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>01</b><span>Ürün deneyimi</span></div><SplitLines className="display-m" lines={['Tasarlayın,', 'sepete atın.']} /></div>
            <p className="lead">Kişiselleştirilebilir bir ürün sayfası: renk, baskı, boyut ve kişisel yazı anında önizlenir, fiyat canlı hesaplanır. Sepet ve ödeme akışı da çalışıyor (ödeme alınmaz).</p>
          </div>
          <Reveal><ProductCustomizer /></Reveal>
        </div>
      </section>

      <Funnel />

      <section className="section backroom">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="sec-index"><b>03</b><span>Arka oda</span></div><SplitLines className="display-m" lines={['Görünmeyen yerde', 'de düzen.']} /></div>
            <p className="lead">İhtiyaca göre entegre ettiğimiz modüller. Siparişi elle taşımak yok.</p>
          </div>
          <div className="br-grid">
            {backroom.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * .07} className="br-item"><span className="br-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedWork index="04" heading={['Ürün satan', 'markalardan.']} titles={['Mera Chocolate', 'Hanzade Baklava', 'Beyaz Elmas Pişmaniye']} />
      <FAQ items={[
        { q: 'Bir e-ticaret sitesi ne kadar sürede açılır?', a: 'Ürün sayısı ve entegrasyonlara göre genellikle 6–10 hafta. Ürün girişlerini sizin ekibinizle paralel yürütürsek süre kısalır.' },
        { q: 'Pazaryerleriyle (Trendyol, Hepsiburada vb.) bağlantı kurulabilir mi?', a: 'Kapsama göre ürün ve stok senkronizasyonu için pazaryeri entegrasyonları planlanabilir; keşif aşamasında ihtiyaca göre değerlendiriyoruz.' },
        { q: 'Ödeme altyapısını kim sağlıyor?', a: 'Bankanızın sanal POS’u veya bir ödeme kuruluşuyla anlaşmayı siz yaparsınız; entegrasyonu biz kurarız.' },
        { q: 'Ürünleri kendim ekleyebilir miyim?', a: 'Evet. Panelden ürün, varyant, stok, kampanya ve sipariş yönetimi yapabilirsiniz.' },
      ]} title={['E-ticaret', 'üzerine.']} />
      <CtaBand color="var(--sun)" title={['Sepeti', 'dolduralım.']} />
      <NextService current={svc.slug} />
    </div>
  );
}
