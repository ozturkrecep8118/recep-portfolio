import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, Terminal, Plus, Minus, Shield, Gauge, Layers, Wrench, ArrowUpRight, Globe, Database, BarChart3, Rocket, MonitorSmartphone, SearchCheck, ServerCog } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, featuredProjects } from '../data/profile';
import { projectSlug, domainOf } from '../lib/projects';
import ProjectVisual, { ProjectLogo } from '../components/ProjectVisual';

const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.16,1,0.3,1] } } };
const stagger = { show: { transition: { staggerChildren: .1 } } };

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const num = parseInt(value);
  const suffix = value.replace(String(num), '');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const end = num; const dur = 1200; const t0 = performance.now();
    const tick = (now) => { const p = Math.min((now - t0) / dur, 1); setN(Math.floor((1 - Math.pow(1 - p, 3)) * end)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, [inView, num]);
  return <strong ref={ref}>{n}{suffix}</strong>;
}

const services = [
  { no: '01', title: 'Özel Web Geliştirme', desc: 'Hazır şablonla değil, markanın ihtiyacına göre sıfırdan kurgulanan hızlı ve temiz arayüzler.', icon: Layers },
  { no: '02', title: 'Yönetilebilir Altyapı', desc: 'İçerik, proje ve sayfa yönetimini teknik bağımlılık oluşturmadan kontrol edebileceğin yapı.', icon: Wrench },
  { no: '03', title: 'Performans ve SEO', desc: 'Hızlı açılan sayfalar, temiz semantik yapı ve arama görünürlüğünü destekleyen teknik temel.', icon: Gauge },
  { no: '04', title: 'Güvenlik ve Süreklilik', desc: 'SSL, yedekleme mantığı, güncel bağımlılıklar ve yayından sonra da sürdürülebilir geliştirme.', icon: Shield },
];

const systemTabs = [
  {
    id: 'ui',
    icon: MonitorSmartphone,
    label: 'Arayüz Katmanı',
    title: 'İlk izlenim değil, çalışan deneyim.',
    desc: 'Kullanıcının gördüğü katman; hızlı, net ve mobilde de aynı ciddiyetle çalışan bir arayüze dönüşür.',
    metrics: [{ k: 'Mobil uyum', v: '100%' }, { k: 'İlk yükleme', v: '<2sn' }, { k: 'Bileşen', v: 'Yeniden kullanılabilir' }],
    code: ['<Hero />', '  <ValueProp />', '  <ProjectProof />', '  <CTA />', '</Hero>']
  },
  {
    id: 'data',
    icon: Database,
    label: 'Veri ve Yönetim',
    title: 'İçerik panelden yönetilir, koddan değil.',
    desc: 'Projeler, mesajlar ve içerikler yönetilebilir bir akışa bağlanır. Güncelleme yapmak teknik işkenceye dönüşmez.',
    metrics: [{ k: 'Panel', v: 'Yönetilebilir' }, { k: 'Form', v: 'Kayıtlı' }, { k: 'Akış', v: 'Basit' }],
    code: ['POST /api/contact', 'GET  /api/projects', 'PUT  /api/admin/projects/:id', 'auth: bearer token']
  },
  {
    id: 'seo',
    icon: SearchCheck,
    label: 'Görünürlük',
    title: 'Arama motoru ve yapay zeka için okunabilir.',
    desc: 'Temiz semantik yapı, meta düzeni, hız ve içerik hiyerarşisi; görünürlüğün teknik tarafını oluşturur.',
    metrics: [{ k: 'Semantik', v: 'Temiz HTML' }, { k: 'Meta', v: 'Yönetilebilir' }, { k: 'CWV', v: 'Odaklı' }],
    code: ['<title>...</title>', '<meta name="description" />', '<h1>Tek ana başlık</h1>', 'schema + sitemap']
  },
  {
    id: 'ops',
    icon: ServerCog,
    label: 'Yayın ve Bakım',
    title: 'Yayına almak başlangıç, sürdürmek asıl iş.',
    desc: 'Build, deploy, güncelleme ve küçük iyileştirmeler aynı disiplinle devam eder. Site canlı kaldığı sürece yaşar.',
    metrics: [{ k: 'Deploy', v: 'Otomatik' }, { k: 'Bakım', v: 'Sürekli' }, { k: 'Güncelleme', v: 'Kontrollü' }],
    code: ['git push origin main', 'build: vite', 'deploy: GitHub Pages', 'status: live']
  }
];

const faqs = [
  { q: 'Sadece tasarım mı, yoksa geliştirme de yapıyor musun?', a: 'İkisini birlikte ele alıyorum. Tasarım kararı, frontend geliştirme, backend bağlantısı ve yayına hazırlık süreci aynı akışta ilerliyor.' },
  { q: 'Mevcut bir siteyi baştan mı yazmak gerekiyor?', a: 'Her zaman değil. Önce mevcut yapıyı inceliyorum; gerekirse parça parça iyileştirme, gerekirse temiz bir yeniden kurulum öneriyorum.' },
  { q: 'Siteyi sonradan kendim güncelleyebilir miyim?', a: 'Evet. Proje ihtiyacına göre yönetim paneli, içerik alanları veya basit bir veri akışı kurgulanabilir; böylece küçük güncellemeler için bana bağımlı kalmazsın.' },
  { q: 'Yayından sonra destek veriyor musun?', a: 'Veriyorum. Hata düzeltme, içerik güncellemesi, yeni bölüm ekleme veya performans iyileştirmesi gibi işler için yayından sonra da destek sağlayabilirim.' },
];

function FAQItem({ item, index, open, onToggle }) {
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-q" onClick={onToggle} aria-expanded={open}>
        <span className="faq-no">0{index + 1}</span>
        <span className="faq-title">{item.q}</span>
        <span className="faq-icon">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeTab, setActiveTab] = useState(systemTabs[0].id);
  const active = systemTabs.find(t => t.id === activeTab) || systemTabs[0];
  const logos = featuredProjects.filter(p => p.url && p.url !== '#').slice(0, 12);
  const proof = featuredProjects.filter(p => p.url && p.url !== '#').slice(0, 8);

  return (
    <div className="page">
      <section className="hero">
        <div className="orb orb-a"></div><div className="orb orb-b"></div>
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger}>
          <motion.div className="eyebrow" variants={fade}>Bilgisayar Mühendisi & Web Developer</motion.div>
          <motion.h1 variants={fade}>Kodla <span className="gradient-text">üretir</span>,<br />tasarımla sunarım.</motion.h1>
          <motion.p className="lead" variants={fade}>{profile.summary}</motion.p>
          <motion.div className="hero-actions" variants={fade}>
            <Link className="btn primary" to="/projeler">Projeleri İncele <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><Terminal size={16} /> Dev Lab</Link>
          </motion.div>
          <motion.div className="hero-stats" variants={fade}>
            {profile.stats.map((s) => (
              <div key={s.label} className="hero-stat"><Counter value={s.value} /><span>{s.label}</span></div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-dev" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .15, ease: [0.16, 1, 0.3, 1] }}>
          <div className="terminal">
            <div className="terminal-bar">
              <div className="dots"><span></span><span></span><span></span></div>
              <div className="title">recep@portfolio:~</div>
            </div>
            <div className="terminal-body">
              <span className="line"><span className="prompt">$</span> <span className="cmd">whoami</span></span>
              <span className="line out">Recep Öztürk - Bilgisayar Mühendisi</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">cat stack.json</span></span>
              <span className="line out">{'{'} <span className="key">"frontend"</span>: <span className="ok">"React, JS"</span>, <span className="key">"backend"</span>: <span className="ok">"PHP, Node"</span> {'}'}</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">npm run build --production</span></span>
              <span className="line out"><span className="ok">✓</span> build complete - ready to deploy <span className="cursor"></span></span>
            </div>
          </div>
          <div className="dev-mini">
            <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk" />
            <div className="meta">
              <strong>{profile.title}</strong>
              <span>{profile.location} • Açık işlere hazır</span>
              <div className="dev-tags">
                <span className="dev-tag">React</span><span className="dev-tag">Node.js</span><span className="dev-tag">MySQL</span><span className="dev-tag">PHP</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {['React', 'JavaScript', 'Node.js', 'PHP', 'MySQL', 'REST API', 'Git', 'Responsive UI', 'Clean Code', 'React', 'JavaScript', 'Node.js', 'PHP', 'MySQL', 'REST API', 'Git', 'Responsive UI', 'Clean Code'].map((t, i) => (
            <React.Fragment key={i}><span>{t}</span><span className="dot">/</span></React.Fragment>
          ))}
        </div>
      </div>

      <motion.section className="section system-section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="section-head">
          <div><h2>Siteniz merkezde,<br /><span className="gradient-text">sistem onun etrafında.</span></h2></div>
          <p>Serbay’daki “merkezde site” fikrini daha ürün odaklı yorumladım: arayüz, veri, görünürlük ve yayın tek akışta çalışır.</p>
        </div>
        <div className="system-grid">
          <div className="system-tabs" role="tablist" aria-label="Sistem katmanları">
            {systemTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button key={tab.id} role="tab" aria-selected={isActive} className={`system-tab ${isActive ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                  <span className="system-tab-icon"><Icon size={18} /></span>
                  <span className="system-tab-text"><strong>{tab.label}</strong><small>{tab.desc}</small></span>
                </button>
              );
            })}
          </div>
          <div className="system-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .28 }}>
                <div className="system-panel-head">
                  <div className="eyebrow" style={{ marginBottom: 16 }}>{active.label}</div>
                  <h3>{active.title}</h3>
                  <p>{active.desc}</p>
                </div>
                <div className="system-metrics">
                  {active.metrics.map(m => (
                    <div key={m.k} className="system-metric"><span>{m.k}</span><strong>{m.v}</strong></div>
                  ))}
                </div>
                <div className="system-code">
                  <div className="system-code-bar"><span></span><span></span><span></span><div>sistem-akisi.config</div></div>
                  <pre>{active.code.join('\n')}</pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      <motion.section className="section proof-strip-section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="section-head">
          <div><h2>Canlı işlerden <span className="gradient-text">seçili kareler.</span></h2></div>
          <p>Statik logo listesi yerine, gerçek projelerden kayan bir vitrin. Her kart doğrudan projeye gider.</p>
        </div>
        <div className="proof-marquee">
          <div className="proof-track">
            {[...proof, ...proof].map((p, i) => (
              <Link key={`${p.title}-${i}`} to={`/projeler/${projectSlug(p)}`} className="proof-card" aria-label={p.title}>
                <div className="proof-shot"><ProjectVisual project={p} /></div>
                <div className="proof-meta">
                  <ProjectLogo project={p} size={34} />
                  <div><strong>{p.title}</strong><span>{domainOf(p.url)}</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="section service-section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="service-layout">
          <motion.div className="service-intro" variants={fade}>
            <h2>Şablon değil,<br />ihtiyaca göre sistem.</h2>
            <p className="muted">Kurumsal disiplinle ürün odaklı geliştirmeyi birleştiriyorum. Hedef; gösterişli ama boş değil, sade ama etkisiz olmayan işler üretmek.</p>
            <Link className="btn" to="/iletisim" style={{ marginTop: 28 }}>Bir proje konuşalım <ArrowUpRight size={16} /></Link>
          </motion.div>
          <div className="service-list">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <motion.article className="service-row" key={s.no} variants={fade}>
                  <div className="service-no">{s.no}</div>
                  <div className="service-icon"><Icon size={20} /></div>
                  <div className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section className="section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="section-head">
          <div><h2>Fikirden <span className="gradient-text">canlı ürüne.</span></h2></div>
          <p>Sadece kod yazmak değil; problemi anlamak, doğru çözümü seçmek ve yayına almak.</p>
        </div>
        <div className="process-grid">
          {[
            { n: '01 / ANALİZ', t: 'Problemi Anla', d: 'İhtiyacı netleştirir, kullanıcı akışını ve teknik gereksinimleri çıkarırım.' },
            { n: '02 / GELİŞTİR', t: 'Temiz Kod Yaz', d: 'Component yapısı, API, veritabanı ve responsive arayüzü birlikte kurgularım.' },
            { n: '03 / YAYINLA', t: 'Canlıya Al', d: 'Test, optimizasyon ve deploy süreciyle ürünü kullanılabilir hale getiririm.' }
          ].map(p => (
            <motion.div className="process-card" key={p.n} variants={fade}><div className="num">{p.n}</div><h3>{p.t}</h3><p>{p.d}</p></motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section className="section logo-wall-section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="section-head">
          <div><h2>Üzerinde çalışılan <span className="gradient-text">markalar.</span></h2></div>
          <p>Canlı projelerden seçili markalar. Detaylar proje sayfalarında.</p>
        </div>
        <div className="logo-wall">
          {logos.map((p) => (
            <motion.a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" className="logo-tile" variants={fade} aria-label={p.title}>
              <ProjectLogo project={p} size={40} />
              <div className="logo-tile-meta">
                <strong>{p.title}</strong>
                <span>{domainOf(p.url)}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>

      <motion.section className="section" style={{ paddingTop: 0 }} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="section-head">
          <div><h2>Son projeler</h2></div>
          <Link className="btn" to="/projeler">Tüm Projeler</Link>
        </div>
        <div className="projects-grid">
          {featuredProjects.slice(0, 6).map((p) => {
            const slug = projectSlug(p);
            return (
              <motion.article key={p.title} className="project-card" variants={fade}>
                <Link to={`/projeler/${slug}`} className="thumb" aria-label={`${p.title} detayları`}>
                  <ProjectVisual project={p} />
                </Link>
                <div className="head-row">
                  <ProjectLogo project={p} />
                  <div className="top" style={{ flex: 1 }}>
                    <div><h3>{p.title}</h3><div className="muted">{domainOf(p.url)}</div></div>
                    <span className="year">{p.year}</span>
                  </div>
                </div>
                <p>{p.desc}</p>
                <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
                <div className="meta-line"><span>{p.type}</span><span>{p.year}</span>{p.url && p.url !== '#' && <span>Canlı</span>}</div>
                <Link className="project-link" to={`/projeler/${slug}`}>Detayları Gör <ArrowRight size={14} /></Link>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      <motion.section className="section faq-section" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
        <div className="faq-layout">
          <motion.div variants={fade}>
            <h2>Net cevaplar,<br />gereksiz vaat yok.</h2>
            <p className="muted" style={{ marginTop: 20, maxWidth: 480 }}>Proje süreci, kapsam ve yayından sonrası hakkında en çok sorulan konuları kısa ve açık biçimde topladım.</p>
          </motion.div>
          <motion.div className="faq-list" variants={fade}>
            {faqs.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section" style={{ paddingTop: 0 }} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={fade}>
        <div className="cta-band">
          <div>
            <h2>Aklındaki fikri<br />çalışan bir ürüne dönüştürelim.</h2>
          </div>
          <div className="cta-band-actions">
            <p className="muted">İhtiyacını anlat, birlikte doğru kapsamı çıkaralım. Gereksiz karmaşıklık değil, işleyen bir çözüm.</p>
            <div className="cta-row">
              <Link className="btn primary" to="/iletisim">İletişime Geç <ArrowRight size={16} /></Link>
              <Link className="btn" to="/projeler">Çalışmaları Gör</Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
