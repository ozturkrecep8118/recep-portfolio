import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, Database, Rocket, Sparkles, TerminalSquare } from 'lucide-react';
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
        <motion.div className="panel glass" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="eyebrow"><Sparkles size={14} /> KiÅŸisel geliÅŸtirici evreni</div>
          <h1>Merhaba, ben <br /><Typewriter words={['Recep Ã–ztÃ¼rk', 'Web Developer', 'Problem Solver', 'Creative Builder']} /></h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <Link className="btn primary" to="/projeler">Projeleri KeÅŸfet <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><TerminalSquare size={16} /> CanlÄ± Kodla</Link>
            <Link className="btn" to="/oyunlar"><Cpu size={16} /> Mini Oyunlar</Link>
          </div>
          <div className="stats">
            {profile.stats.map((s) => <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </motion.div>
        <motion.div className="panel glass profile-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="profile-visual">
            <div className="floating-chip">AI + Interactive</div>
            <img src={import.meta.env.BASE_URL + "recep.jpg"} alt="Recep Ã–ztÃ¼rk" />
            <div className="profile-badge"><strong>{profile.title}</strong><div style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{profile.location}</div></div>
          </div>
          <div className="grid-3" style={{ marginTop: 16 }}>
            <div className="card"><Rocket size={18} color="var(--accent)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>Ãœretim</h3><p>Fikirden canlÄ± yayÄ±na.</p></div>
            <div className="card"><Database size={18} color="var(--accent2)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>Veri</h3><p>MySQL &amp; dinamik yapÄ±.</p></div>
            <div className="card"><Bot size={18} color="var(--warn)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>AI</h3><p>AkÄ±llÄ± asistan deneyimi.</p></div>
          </div>
        </motion.div>
      </section>
      <section className="panel glass">
        <div className="section-title">
          <div><div className="eyebrow">Ã–ne Ã‡Ä±kanlar</div><h2>SeÃ§ili projeler</h2></div>
          <p>CV ve proje kaynaklarÄ±ndan derlenen, Recep Ã–ztÃ¼rk imzasÄ± taÅŸÄ±yan Ã§alÄ±ÅŸmalardan seÃ§kiler.</p>
        </div>
        <div className="projects-grid" style={{ marginTop: 20 }}>
          {featuredProjects.map((p) => (
            <article key={p.title} className="card project-card">
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
              <p>{p.desc}</p>
              <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <a className="project-link" href={p.url} target="_blank" rel="noreferrer">Siteyi GÃ¶rÃ¼ntÃ¼le <ArrowRight size={15} /></a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
