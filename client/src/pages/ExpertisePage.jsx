import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal } from '../components/motion';
import { CtaBand } from '../components/sections';
import TechExplorer from '../components/TechExplorer';
import { areas, pageSeo } from '../data/site';

const SiteBuilder = lazy(() => import('../components/demos/SiteBuilder'));
const AdminDemo = lazy(() => import('../components/demos/AdminDemo'));
const ProductCustomizer = lazy(() => import('../components/demos/ProductCustomizer'));
const AppPrototype = lazy(() => import('../components/demos/AppPrototype'));
const SerpPreview = lazy(() => import('../components/demos/MarketingTools').then(m => ({ default: m.SerpPreview })));

const demoInfo = {
  site: { el: <SiteBuilder withWidth />, t: 'Site kurucu', d: 'Palet, stil, tipografi ve buton şeklini değiştir; genişliği daraltıp mobil davranışı gör, CSS değişkenlerini kopyala.' },
  panel: { el: <AdminDemo />, t: 'Sipariş paneli', d: 'Sipariş ekle, durum değiştir, ara, grafiğe tıklayıp filtrele. Değişiklikler tarayıcında saklanır.' },
  shop: { el: <ProductCustomizer />, t: 'Ürün atölyesi', d: 'Çantayı kişiselleştir; fiyat canlı hesaplanır, sepet ve üç adımlı ödeme akışı çalışır (ödeme alınmaz).' },
  app: { el: <div className="exp-phone"><AppPrototype /></div>, t: 'Uygulama prototipi', d: 'Su takibi uygulaması: dört ekran, kayıt, rutinler, haftalık grafik ve koyu tema.' },
  serp: { el: <SerpPreview />, t: 'Arama sonucu önizleme', d: 'Başlık ve açıklamanı yaz; Google’da kesilip kesilmediğini piksel bazında gör. Kendi siten için de kullanabilirsin.' },
};

/** Demo, bölüm görünüme yaklaşınca yüklenir. */
function LazyDemo({ kind }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: '400px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="exp-demo">{show ? <Suspense fallback={<div className="page-loading lab-loading"><span>Demo yükleniyor</span></div>}>{demoInfo[kind].el}</Suspense> : <div className="lab-loading" />}</div>;
}

export default function ExpertisePage() {
  useSeo({ ...pageSeo['/uzmanlik'], path: '/uzmanlik' });
  const [active, setActive] = useState(areas[0].id);
  useEffect(() => {
    // Ekranın %45'ini geçen son bölüm aktiftir; en üstte her zaman ilk bölüm.
    const ids = [...areas.map(a => a.id), 'kasif'];
    let raf;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let cur = ids[0];
        for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * .45) cur = id; }
        setActive(cur);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); };
  }, []);

  return (
    <div className="expertise">
      <section className="page-hero exp-hero">
        <div className="wrap">
          <span className="kicker">Uzmanlık alanlarım</span>
          <SplitLines as="h1" immediate delay={.25} className="display-xl" lines={['Beş alan,', 'beş çalışan demo.']} />
          <Reveal delay={.5}><p className="lead">Ne bildiğimi anlatmak yerine göstermeyi seçtim. Her alanda ne yaptığımı ve tarayıcıda gerçekten çalışan küçük bir örneğini bulacaksın.</p></Reveal>
          <ol className="exp-index">
            {areas.map(a => <li key={a.id}><a href={`#${a.id}`} style={{ '--c': a.color }}><span className="mono">{a.no}</span>{a.name}</a></li>)}
            <li><a href="#kasif" style={{ '--c': 'var(--ink)' }}><span className="mono">+</span>Teknoloji kâşifi</a></li>
          </ol>
        </div>
      </section>

      <div className="wrap exp-layout">
        <nav className="exp-side" aria-label="Uzmanlık bölümleri">
          {areas.map(a => <a key={a.id} href={`#${a.id}`} className={active === a.id ? 'is-on' : ''} style={{ '--c': a.color }}><i />{a.name}</a>)}
          <a href="#kasif" className={active === 'kasif' ? 'is-on' : ''} style={{ '--c': 'var(--ink)' }}><i />Teknoloji kâşifi</a>
        </nav>
        <div className="exp-main">
          {areas.map(a => (
            <section key={a.id} id={a.id} className="exp-area" style={{ '--c': a.color }}>
              <div className="exp-area-head">
                <span className="exp-no">{a.no}</span>
                <div>
                  <h2 className="display-m">{a.name}</h2>
                  <p className="lead">{a.lead}</p>
                </div>
              </div>
              <div className="exp-facts">
                <div><h3 className="mono">Ne yaptım?</h3><ul>{a.did.map(d => <li key={d}>{d}</li>)}</ul></div>
                <div><h3 className="mono">Araçlarım</h3><div className="show-tags">{a.tools.map(t => <span key={t}>{t}</span>)}</div></div>
              </div>
              <div className="exp-demo-head"><span className="exp-live"><i /> Canlı demo</span><b>{demoInfo[a.demo].t}</b><span className="muted">{demoInfo[a.demo].d}</span></div>
              <LazyDemo kind={a.demo} />
            </section>
          ))}
          <section id="kasif" className="exp-area exp-kasif" style={{ '--c': 'var(--ink)' }}>
            <div className="exp-area-head">
              <span className="exp-no">+</span>
              <div><h2 className="display-m">Teknoloji kâşifi</h2><p className="lead">Hangi teknolojiyi ne zamandan beri, nerede ve neyle birlikte kullandığımı keşfet.</p></div>
            </div>
            <TechExplorer />
          </section>
        </div>
      </div>
      <CtaBand color="var(--mint)" title={['Bunlardan biri', 'işine yarar mı?']} />
    </div>
  );
}
