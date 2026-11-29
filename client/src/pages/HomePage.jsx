import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, Terminal, Plus, Minus, Shield, Gauge, Layers, Wrench, ArrowUpRight, Globe, Database, BarChart3, Rocket, Workflow } from 'lucide-react';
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
    const tick = (now) => { const p = Math.min((now-t0)/dur,1); const v = Math.floor((1-Math.pow(1-p,3))*end); setN(v); if(p<1) requestAnimationFrame(tick); };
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

const ecosystem = [
  { icon: Globe, title: 'Web Arayüzü', desc: 'Kullanıcının gördüğü hızlı, net ve responsive katman.' },
  { icon: Database, title: 'Veri ve Panel', desc: 'İçerik, formlar ve iş akışlarını yöneten yönetilebilir yapı.' },
  { icon: BarChart3, title: 'Ölçümleme', desc: 'Ziyaretçi davranışı, dönüşüm ve performans takibi.' },
  { icon: Rocket, title: 'Yayın ve Büyüme', desc: 'Deploy, SEO temeli ve sonrasında geliştirilebilir mimari.' },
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
          <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.16,1,0.3,1] }}>
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const logos = featuredProjects.filter(p => p.url && p.url !== '#').slice(0, 12);
  return (
    <div className="page">
      <section className="hero">
        <div className="orb orb-a"></div><div className="orb orb-b"></div>
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger}>
          <motion.div className="eyebrow" variants={fade}>Bilgisayar Mühendisi & Web Developer</motion.div>
          <motion.h1 variants={fade}>Kodla <span className="gradient-text">üretir</span>,<br/>tasarımla sunarım.</motion.h1>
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

        <motion.div className="hero-dev" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .15, ease: [0.16,1,0.3,1] }}>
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
              <span className="line"><span className="prompt">$</span> <span className="cmd">git log --oneline -1</span></span>
              <span className="line out"><span className="ok">a1b2c3d</span> shipping new features</span>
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
          {['React','JavaScript','Node.js','PHP','MySQL','REST API','Git','Responsive UI','Clean Code','React','JavaScript','Node.js','PHP','MySQL','REST API','Git','Responsive UI','Clean Code'].map((t,i)=>(
            <React.Fragment key={i}><span>{t}</span><span className="dot">/</span></React.Fragment>
          ))}
        </div>
      </div>

      <motion.section className="section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="section-head">
          <div><h2>Geliştirici <span className="gradient-text">araç kutum.</span></h2></div>
          <p>Fikirden ürüne giderken kullandığım teknolojiler. Frontend, backend ve veritabanı katmanlarında uçtan uca üretirim.</p>
        </div>
        <div className="stack-grid">
          {[{i:'</>',n:'React'},{i:'JS',n:'JavaScript'},{i:'N',n:'Node.js'},{i:'P',n:'PHP'},{i:'DB',n:'MySQL'},{i:'G',n:'Git'}].map((s)=>(
            <motion.div className="stack-item" key={s.n} variants={fade}><div className="ico">{s.i}</div><span>{s.n}</span></motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section className="section service-section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="service-layout">
          <motion.div className="service-intro" variants={fade}>
            <h2>Şablon değil,<br/>ihtiyaca göre sistem.</h2>
            <p className="muted">Serbay’daki kurumsal disiplinin bana kattığı bakış açısını; daha hızlı, daha sade ve doğrudan ürüne odaklanan bir geliştirme yaklaşımıyla birleştiriyorum.</p>
            <Link className="btn" to="/iletisim" style={{marginTop:28}}>Bir proje konuşalım <ArrowUpRight size={16} /></Link>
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

      <motion.section className="section ecosystem-section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="section-head">
          <div><h2>Site merkezde, <span className="gradient-text">sistem etrafında.</span></h2></div>
          <p>Bir web sitesi sadece görünür sayfalardan ibaret değil. Arayüz, veri, ölçüm ve yayın katmanları birlikte çalıştığında ürün haline gelir.</p>
        </div>
        <div className="ecosystem-grid">
          <motion.div className="ecosystem-core" variants={fade}>
            <div className="core-badge"><Workflow size={18} /> Çekirdek</div>
            <h3>Dijital Ürün</h3>
            <p>Markanın ihtiyacına göre tasarlanan, geliştirilen ve canlıya alınan ana yapı.</p>
            <div className="core-lines" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          </motion.div>
          <div className="ecosystem-nodes">
            {ecosystem.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article className="ecosystem-node" key={item.title} variants={fade}>
                  <div className="node-icon"><Icon size={18} /></div>
                  <div><h3>{item.title}</h3><p>{item.desc}</p></div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section className="section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="section-head">
          <div><h2>Fikirden <span className="gradient-text">canlı ürüne.</span></h2></div>
          <p>Sadece kod yazmak değil; problemi anlamak, doğru çözümü seçmek ve yayına almak.</p>
        </div>
        <div className="process-grid">
          {[
            {n:'01 / ANALİZ',t:'Problemi Anla',d:'İhtiyacı netleştirir, kullanıcı akışını ve teknik gereksinimleri çıkarırım.'},
            {n:'02 / GELİŞTİR',t:'Temiz Kod Yaz',d:'Component yapısı, API, veritabanı ve responsive arayüzü birlikte kurgularım.'},
            {n:'03 / YAYINLA',t:'Canlıya Al',d:'Test, optimizasyon ve deploy süreciyle ürünü kullanılabilir hale getiririm.'}
          ].map(p=>(
            <motion.div className="process-card" key={p.n} variants={fade}><div className="num">{p.n}</div><h3>{p.t}</h3><p>{p.d}</p></motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section className="section logo-wall-section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="section-head">
          <div><h2>Gerçek projeler, <span className="gradient-text">gerçek çıktılar.</span></h2></div>
          <p>Kurumsal web projelerinde edindiğim deneyimi; ürün odaklı, sade ve sürdürülebilir arayüzlere taşıyorum.</p>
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

      <motion.section className="section" style={{ paddingTop: 0 }} initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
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
                <div className="top" style={{flex:1}}>
                  <div><h3>{p.title}</h3><div className="muted">{domainOf(p.url)}</div></div>
                  <span className="year">{p.year}</span>
                </div>
              </div>
              <p>{p.desc}</p>
              <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <div className="meta-line"><span>{p.type}</span><span>{p.year}</span>{p.url && p.url!=='#' && <span>Canlı</span>}</div>
              <Link className="project-link" to={`/projeler/${slug}`}>Detayları Gör <ArrowRight size={14} /></Link>
            </motion.article>
          );})}
        </div>
      </motion.section>

      <motion.section className="section faq-section" initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <div className="faq-layout">
          <motion.div variants={fade}>
            <h2>Net cevaplar,<br/>gereksiz vaat yok.</h2>
            <p className="muted" style={{marginTop:20,maxWidth:480}}>Proje süreci, kapsam ve yayından sonrası hakkında en çok sorulan konuları kısa ve açık biçimde topladım.</p>
          </motion.div>
          <motion.div className="faq-list" variants={fade}>
            {faqs.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section" style={{paddingTop:0}} initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={fade}>
        <div className="cta-band">
          <div>
            <h2>Aklındaki fikri<br/>çalışan bir ürüne dönüştürelim.</h2>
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
