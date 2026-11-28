import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

export default function AboutPage() {
  return (
    <div className="page">
      <section className="panel">
        <div className="eyebrow">Hakkımda</div>
        <h1>Teknik beceri, <span className="gradient-text">gerçek proje</span> deneyimi.</h1>
        <p className="lead">{profile.summary}</p>
      </section>

      <section className="grid-2">
        <div className="panel">
          <div className="section-head"><div><div className="eyebrow">Yetenekler</div><h2>Teknik stack</h2></div></div>
          {profile.skills.map((s) => (
            <div className="skill-row" key={s.name}>
              <div className="label"><strong>{s.name}</strong><span>{s.level}%</span></div>
              <div className="skill-bar"><motion.span initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: .8 }} /></div>
            </div>
          ))}
          <div className="tag-row" style={{ marginTop: 20 }}>{profile.certificates.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
        </div>
        <div className="panel">
          <div className="section-head"><div><div className="eyebrow">Deneyim</div><h2>Eğitim & iş</h2></div></div>
          <div className="timeline">
            {profile.experience.map((e) => (
              <article className="timeline-item" key={e.role}>
                <div className="meta">{e.period}</div>
                <h3><Briefcase size={16} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 8, color: 'var(--accent)' }} />{e.role} — {e.company}</h3>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
            {profile.education.map((e) => (
              <article className="timeline-item" key={e.school}>
                <div className="meta">{e.period}</div>
                <h3><GraduationCap size={16} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 8, color: 'var(--accent2)' }} />{e.school}</h3>
                <div className="muted" style={{ marginTop: 8 }}>{e.degree}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
