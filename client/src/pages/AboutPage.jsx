import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

export default function AboutPage() {
  return (
    <div className="page">
      <section className="panel glass">
        <div className="eyebrow">Hakkımda</div>
        <h1>Teknik yetkinlik, <span className="gradient-text">üretim odaklı yaklaşım.</span></h1>
        <p className="lead">{profile.summary}</p>
      </section>
      <section className="grid-2">
        <div className="panel glass">
          <h2><Briefcase size={24} /> Deneyim</h2>
          <div className="timeline" style={{ marginTop: 14 }}>
            {profile.experience.map((e) => (
              <div key={e.role + e.period} className="timeline-item">
                <div className="meta">{e.period} • {e.company}</div>
                <h3 style={{ fontSize: '1.2rem' }}>{e.role}</h3>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="panel glass">
          <h2>Yetenekler</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
            {profile.skills.map((s) => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}><strong>{s.name}</strong><span className="muted">{s.level}%</span></div>
                <div className="skill-bar"><span style={{ width: s.level + '%' }} /></div>
              </div>
            ))}
          </div>
          <div className="grid-2" style={{ marginTop: 20 }}>
            <div className="card"><h3><GraduationCap size={18} /> Eğitim</h3>{profile.education.map((ed) => (<div key={ed.school}><strong>{ed.school}</strong><p>{ed.degree}<br />{ed.period}<br />{ed.detail}</p></div>))}</div>
            <div className="card"><h3><Award size={18} /> Sertifikalar</h3><ul style={{ margin: 0, paddingLeft: 18, color: 'var(--muted)', lineHeight: 1.8 }}>{profile.certificates.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
        </div>
      </section>
    </div>
  );
}
