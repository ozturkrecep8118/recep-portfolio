import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, Database, Gamepad2, Rocket, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, featuredProjects } from '../data/profile';

const Typewriter = ({ words }) => {
  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(() => {
      if (!del && sub < word.length) setSub((s) => s + 1);
      else if (!del && sub === word.length) setDel(true);
      else if (del && sub > 0) setSub((s) => s - 1);
      else { setDel(false); setI((v) => v + 1); }
    }, del ? 35 : sub === word.length ? 1200 : 70);
    return () => clearTimeout(t);
  }, [sub, del, i, words]);
  return <span className="gradient-text">{words[i % words.length].slice(0, sub)}|</span>;
};

export default function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <motion.div className="panel hero-main" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="eyebrow">Kişisel Portfolyo</div>
          <h1>Merhaba, ben <br /><Typewriter words={['Recep Öztürk', 'Web Developer', 'Problem Solver', 'Creative Builder']} /></h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <Link className="btn primary" to="/projeler">Projeleri Keşfet <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><TerminalSquare size={16} /> Canlı Kodla</Link>
          </div>
          <div className="stats">
            {profile.stats.map((s) => <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </motion.div>
        <motion.div className="panel profile-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <div className="profile-visual">
            <div className="floating-chip">Açık İşlere Hazır</div>
            <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk" />
            <div className="profile-badge"><strong>{profile.title}</strong><div>{profile.location}</div></div>
          </div>
          <div className="profile-meta">
            <div className="meta-item"><Rocket size={18} /><span>Üretim</span></div>
            <div className="meta-item"><Database size={18} /><span>Veri</span></div>
            <div className="meta-item"><Bot size={18} /><span>AI</span></div>
          </div>
        </motion.div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {['React','Node.js','PHP','MySQL','JavaScript','REST API','Full Stack','Problem Solving','React','Node.js','PHP','MySQL','JavaScript','REST API','Full Stack','Problem Solving'].map((t,i)=>(
            <React.Fragment key={i}><span>{t}</span><span className="dot">•</span></React.Fragment>
          ))}
        </div>
      </div>

      <section className="panel">
        <div className="section-head">
          <div><div className="eyebrow">Deneyim</div><h2>Statik CV değil, <br/>yaşayan bir site.</h2></div>
          <p>Projeler, canlı kod laboratuvarı, mini oyunlar ve AI asistanını tek yerde birleştiren etkileşimli portfolyo.</p>
        </div>
        <div className="grid-3">
          <div className="card"><div className="icon"><Code2 size={20} /></div><h3>Canlı Kod Laboratuvarı</h3><p>HTML, CSS ve JavaScript yaz; sonucu anında önizle. Fikirleri hızlıca denemek için ideal.</p><Link className="project-link" to="/playground">Dene <ArrowRight size={14}/></Link></div>
          <div className="card"><div className="icon"><Bot size={20} /></div><h3>Recep AI Asistan</h3><p>Deneyim, projeler ve yetenekler hakkında sorular sor; hızlı yanıt al.</p><Link className="project-link" to="/playground">Sohbet Et <ArrowRight size={14}/></Link></div>
          <div className="card"><div className="icon"><Gamepad2 size={20} /></div><h3>Oyun Alanı</h3><p>Snake ile kısa bir mola ver. Klavye veya dokunmatik kontrollerle oynanabilir.</p><Link className="project-link" to="/oyunlar">Oyna <ArrowRight size={14}/></Link></div>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <div><div className="eyebrow">Seçili Çalışmalar</div><h2>Öne çıkan projeler</h2></div>
          <Link className="btn" to="/projeler">Tüm Projeler</Link>
        </div>
        <div className="projects-grid">
          {featuredProjects.slice(0,6).map((p) => (
            <article key={p.title} className="project-card">
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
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
