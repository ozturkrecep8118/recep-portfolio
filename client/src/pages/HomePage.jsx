import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, Database, Rocket, Sparkles, TerminalSquare, Wand2, ShieldCheck } from 'lucide-react';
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
          <div className="eyebrow"><Sparkles size={14} /> Kişisel geliştirici evreni</div>
          <h1>Merhaba, ben <br /><Typewriter words={['Recep Öztürk', 'Web Developer', 'Problem Solver', 'Creative Builder']} /></h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <Link className="btn primary" to="/projeler">Projeleri Keşfet <ArrowRight size={16} /></Link>
            <Link className="btn" to="/playground"><TerminalSquare size={16} /> Canlı Kodla</Link>
            <Link className="btn" to="/oyunlar"><Cpu size={16} /> Mini Oyunlar</Link>
          </div>
          <div className="stats">
            {profile.stats.map((s) => <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </motion.div>
        <motion.div className="panel glass profile-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="profile-visual">
            <div className="floating-chip">AI + Interactive</div>
            <img src={import.meta.env.BASE_URL + 'recep.jpg'} alt="Recep Öztürk" />
            <div className="profile-badge"><strong>{profile.title}</strong><div style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{profile.location}</div></div>
          </div>
          <div className="grid-3" style={{ marginTop: 16 }}>
            <div className="card"><Rocket size={18} color="var(--accent)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>Üretim</h3><p>Fikirden canlı yayına.</p></div>
            <div className="card"><Database size={18} color="var(--accent2)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>Veri</h3><p>MySQL &amp; dinamik yapı.</p></div>
            <div className="card"><Bot size={18} color="var(--warn)" /><h3 style={{ fontSize: '1rem', marginTop: 10 }}>AI</h3><p>Akıllı asistan deneyimi.</p></div>
          </div>
        </motion.div>
      </section>

      <section className="panel glass">
        <div className="section-title">
          <div><div className="eyebrow">Neden Bu Site Farklı?</div><h2>Statik CV değil, yaşayan bir deneyim.</h2></div>
          <p>Bu portfolyo; projeleri, canlı kod alanını, mini oyunları ve AI asistanı tek yerde birleştirir.</p>
        </div>
        <div className="grid-3" style={{ marginTop: 18 }}>
          <div className="card"><Wand2 size={20} color="var(--accent)" /><h3>Canlı Kod Laboratuvarı</h3><p>Ziyaretçi HTML/CSS/JS yazar, anında önizler. Portfolyo pasif değil, etkileşimli.</p><Link className="project-link" to="/playground">Dene <ArrowRight size={14}/></Link></div>
          <div className="card"><Bot size={20} color="var(--accent2)" /><h3>Recep AI Asistan</h3><p>Recep’in deneyimi, projeleri ve yetenekleri hakkında sorulara bağlama dayalı yanıt verir.</p><Link className="project-link" to="/playground">Sohbet Et <ArrowRight size={14}/></Link></div>
          <div className="card"><Cpu size={20} color="var(--warn)" /><h3>Oyun Alanı</h3><p>Snake oyunu ile siteye eğlenceli bir katman. Ziyaretçinin tekrar gelme sebebi olur.</p><Link className="project-link" to="/oyunlar">Oyna <ArrowRight size={14}/></Link></div>
        </div>
      </section>

      <section className="panel glass">
        <div className="section-title">
          <div><div className="eyebrow">Öne Çıkanlar</div><h2>Seçili projeler</h2></div>
          <p>CV ve proje kaynaklarından derlenen, Recep Öztürk imzası taşıyan çalışmalardan seçkiler.</p>
        </div>
        <div className="projects-grid" style={{ marginTop: 20 }}>
          {featuredProjects.slice(0,6).map((p) => (
            <article key={p.title} className="card project-card">
              <div className="top"><div><h3>{p.title}</h3><div className="muted">{p.type}</div></div><span className="year">{p.year}</span></div>
              <p>{p.desc}</p>
              <div className="tag-row">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">Siteyi Görüntüle <ArrowRight size={15} /></a>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 18 }}><Link className="btn" to="/projeler">Tüm Projeleri Gör</Link></div>
      </section>

      <section className="panel glass">
        <div className="section-title"><div><div className="eyebrow">Teknik Yaklaşım</div><h2>Nasıl çalışırım?</h2></div></div>
        <div className="grid-3" style={{ marginTop: 18 }}>
          <div className="card"><ShieldCheck size={20} color="var(--accent)"/><h3>Uçtan Uca</h3><p>Ön yüz, arka uç, veritabanı ve canlıya alma süreçlerini birlikte ele alırım.</p></div>
          <div className="card"><Database size={20} color="var(--accent2)"/><h3>Veri Odaklı</h3><p>Dinamik içerik, yönetilebilir yapı ve temiz veri modeli kurarım.</p></div>
          <div className="card"><Rocket size={20} color="var(--warn)"/><h3>Yayın Hazır</h3><p>Sadece tasarım değil, çalışan ve yayınlanabilir ürün hedeflerim.</p></div>
        </div>
      </section>
    </div>
  );
}
