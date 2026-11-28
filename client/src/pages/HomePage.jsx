import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, Gamepad2, Terminal, Cpu, GitBranch, Database, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, featuredProjects } from '../data/profile';

export default function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow">Bilgisayar Mühendisi & Web Developer</div>
          <h1>Kodla <span className="gradient-text">üretir</span>,<br/>tasarımla sunarım.</h1>
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/projeler">Projeleri İncele <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><Terminal size={16} /> Dev Lab</Link>
          </div>
          <div className="hero-stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="hero-stat"><strong>{s.value}</strong><span>{s.label}</span></div>
            ))}
          </div>
        </motion.div>

        <motion.div className="hero-dev" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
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
              <span className="line"><span className="prompt">$</span> <span className="cmd">git status</span></span>
              <span className="line out"><span className="ok">●</span> new projects shipping...</span>
              <span className="line"><span className="prompt">$</span> <span className="cmd">npm run build --production</span></span>
              <span className="line out"><span className="ok">✓</span> ready for collaboration <span className="cursor"></span></span>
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
          {['React','TypeScript-ready','Node.js','PHP','MySQL','REST API','Git','Responsive UI','React','Node.js','PHP','MySQL','REST API','Git','Responsive UI','Clean Code'].map((t,i)=>(
            <React.Fragment key={i}><span>{t}</span><span className="dot">/</span></React.Fragment>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div><div className="eyebrow">Tech Stack</div><h2>Geliştirici araç kutum.</h2></div>
          <p>Fikirden ürüne giderken kullandığım teknolojiler. Frontend, backend ve veritabanı katmanlarında uçtan uca üretirim.</p>
        </div>
        <div className="stack-grid">
          {[
            {i:'</>',n:'React'},{i:'JS',n:'JavaScript'},{i:'N',n:'Node.js'},{i:'P',n:'PHP'},{i:'DB',n:'MySQL'},{i:'G',n:'Git'}
          ].map(s=>(
            <div className="stack-item" key={s.n}><div className="ico">{s.i}</div><span>{s.n}</span></div>
          ))}
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="section-head">
          <div><div className="eyebrow">Nasıl Çalışırım</div><h2>Fikirden canlı ürüne.</h2></div>
          <p>Sadece kod yazmak değil; problemi anlamak, doğru çözümü seçmek ve yayına almak.</p>
        </div>
        <div className="process-grid">
          <div className="process-card"><div className="num">01 / ANALİZ</div><h3>Problemi Anla</h3><p>İhtiyacı netleştirir, kullanıcı akışını ve teknik gereksinimleri çıkarırım.</p></div>
          <div className="process-card"><div className="num">02 / GELİŞTİR</div><h3>Temiz Kod Yaz</h3><p>Component yapısı, API, veritabanı ve responsive arayüzü birlikte kurgularım.</p></div>
          <div className="process-card"><div className="num">03 / YAYINLA</div><h3>Canlıya Al</h3><p>Test, optimizasyon ve deploy süreciyle ürünü kullanılabilir hale getiririm.</p></div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div><div className="eyebrow">Seçili Çalışmalar</div><h2>Son projeler</h2></div>
          <Link className="btn" to="/projeler">Tüm Projeler</Link>
        </div>
        <div className="projects-grid">
          {featuredProjects.slice(0, 6).map((p) => (
            <article key={p.title} className="project-card">
              <div className="top">
                <div><h3>{p.title}</h3><div className="muted">{p.type}</div></div>
                <span className="year">{p.year}</span>
              </div>
              <p>{p.desc}</p>
              <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Siteyi Görüntüle <ArrowRight size={14} /></a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
