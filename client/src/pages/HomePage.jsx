import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Terminal, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, featuredProjects } from '../data/profile';

const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.16,1,0.3,1] } } };
const stagger = { show: { transition: { staggerChildren: .1 } } };
function domainOf(url=''){ try { return new URL(url).hostname.replace('www.',''); } catch { return ''; } }

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const num = parseInt(value);
  const suffix = value.replace(String(num), '');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let v = 0; const end = num; const dur = 1200; const t0 = performance.now();
    const tick = (now) => { const p = Math.min((now-t0)/dur,1); v = Math.floor((1-Math.pow(1-p,3))*end); setN(v); if(p<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, [inView, num]);
  return <strong ref={ref}>{n}{suffix}</strong>;
}
function ProjectLogo({ p }) {
  const [err, setErr] = useState(false);
  const d = domainOf(p.url);
  const src = d ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64` : '';
  const initials = (p.title||'?').split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  return <div className="project-logo">{!err && src ? <img src={src} alt="" loading="lazy" onError={()=>setErr(true)} /> : <div className="logo-fallback">{initials}</div>}</div>;
}
function ProjectThumb({ p }) {
  const [err, setErr] = useState(false);
  const img = p.url && p.url !== '#' ? `https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=900` : '';
  return (
    <div className="thumb">
      {!err && img ? <img src={img} alt={p.title} loading="lazy" onError={() => setErr(true)} /> : <div className="thumb-fallback">{'</>'}</div>}
      <div className="thumb-overlay"></div>
      <div className="thumb-badge">{domainOf(p.url) || p.type}</div>
    </div>
  );
}

export default function HomePage() {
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
              <span className="line out">Recep Öztürk — Bilgisayar Mühendisi</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">cat stack.json</span></span>
              <span className="line out">{'{'} <span className="key">"frontend"</span>: <span className="ok">"React, JS"</span>, <span className="key">"backend"</span>: <span className="ok">"PHP, Node"</span> {'}'}</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">git log --oneline -1</span></span>
              <span className="line out"><span className="ok">a1b2c3d</span> shipping new features</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">npm run build --production</span></span>
              <span className="line out"><span className="ok">✓</span> build complete — ready to deploy <span className="cursor"></span></span>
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
        <motion.div className="section-head" variants={fade}>
          <div><div className="eyebrow">Tech Stack</div><h2>Geliştirici araç kutum.</h2></div>
          <p>Fikirden ürüne giderken kullandığım teknolojiler. Frontend, backend ve veritabanı katmanlarında uçtan uca üretirim.</p>
        </motion.div>
        <div className="stack-grid">
          {[{i:'</>',n:'React'},{i:'JS',n:'JavaScript'},{i:'N',n:'Node.js'},{i:'P',n:'PHP'},{i:'DB',n:'MySQL'},{i:'G',n:'Git'}].map((s)=>(
            <motion.div className="stack-item" key={s.n} variants={fade}><div className="ico">{s.i}</div><span>{s.n}</span></motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section className="section" style={{paddingTop:0}} initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <motion.div className="section-head" variants={fade}>
          <div><div className="eyebrow">Nasıl Çalışırım</div><h2>Fikirden canlı ürüne.</h2></div>
          <p>Sadece kod yazmak değil; problemi anlamak, doğru çözümü seçmek ve yayına almak.</p>
        </motion.div>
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

      <motion.section className="section" style={{ paddingTop: 0 }} initial="hidden" whileInView="show" viewport={{once:true,margin:'-80px'}} variants={stagger}>
        <motion.div className="section-head" variants={fade}>
          <div><div className="eyebrow">Seçili Çalışmalar</div><h2>Son projeler</h2></div>
          <Link className="btn" to="/projeler">Tüm Projeler</Link>
        </motion.div>
        <div className="projects-grid">
          {featuredProjects.slice(0, 6).map((p) => (
            <motion.article key={p.title} className="project-card" variants={fade}>
              <ProjectThumb p={p} />
              <div className="head-row">
                <ProjectLogo p={p} />
                <div className="top" style={{flex:1}}>
                  <div><h3>{p.title}</h3><div className="muted">{domainOf(p.url)}</div></div>
                  <span className="year">{p.year}</span>
                </div>
              </div>
              <p>{p.desc}</p>
              <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <div className="meta-line"><span>{p.type}</span><span>{p.year}</span>{p.url && p.url!=='#' && <span>Canlı</span>}</div>
              <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Siteyi Görüntüle <ExternalLink size={14} /></a>
            </motion.article>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
