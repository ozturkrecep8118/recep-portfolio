import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, Gamepad2, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, featuredProjects } from '../data/profile';

export default function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow">Bilgisayar Mühendisi</div>
          <h1>Dijital ürünleri <span className="gradient-text">fikirden</span> yayına taşırım.</h1>
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/projeler">Projeleri Keşfet <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><TerminalSquare size={16} /> Canlı Kodla</Link>
          </div>
          <div className="hero-stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="hero-stat"><strong>{s.value}</strong><span>{s.label}</span></div>
            ))}
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="hero-photo-wrap">
            <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk" />
            <div className="status-chip">Açık İşlere Hazır</div>
            <div className="hero-badge"><strong>{profile.title}</strong><span>{profile.location}</span></div>
          </div>
        </motion.div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {['React','Node.js','PHP','MySQL','JavaScript','REST API','Full Stack','UI Geliştirme','React','Node.js','PHP','MySQL','JavaScript','REST API','Full Stack','UI Geliştirme'].map((t,i)=>(
            <React.Fragment key={i}><span>{t}</span><span className="dot">/</span></React.Fragment>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <div className="eyebrow">Neler Var</div>
            <h2>Statik CV değil,<br/>yaşayan bir portfolyo.</h2>
          </div>
          <p>Projeler, canlı kod laboratuvarı, AI asistanı ve mini oyunları tek deneyimde birleştirdim. Sadece okumayın, deneyimleyin.</p>
        </div>
        <div className="feature-row">
          <div className="feature-card big">
            <div className="icon"><Code2 size={22} /></div>
            <h3>Canlı Kod Laboratuvarı</h3>
            <p>HTML, CSS ve JavaScript yaz; sonucu anında önizle. Fikirleri hızlıca test etmek için gerçek bir playground.</p>
            <Link className="link" to="/playground">Laboratuvarı Aç <ArrowRight size={14}/></Link>
          </div>
          <div className="feature-card">
            <div className="icon"><Bot size={22} /></div>
            <h3>Recep AI</h3>
            <p>Deneyim, projeler ve yetenekler hakkında hızlı sorular sor.</p>
            <Link className="link" to="/playground">Soru Sor <ArrowRight size={14}/></Link>
          </div>
          <div className="feature-card">
            <div className="icon"><Gamepad2 size={22} /></div>
            <h3>Oyun Alanı</h3>
            <p>Kısa bir mola ver, Snake oyna. Klavye ve dokunmatik uyumlu.</p>
            <Link className="link" to="/oyunlar">Oyna <ArrowRight size={14}/></Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Seçili Çalışmalar</div>
            <h2>Öne çıkan projeler</h2>
          </div>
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
