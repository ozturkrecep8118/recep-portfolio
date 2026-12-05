import React from 'react';
import { FileDown } from 'lucide-react';
import { useContent } from '../lib/content';
import { asset, useSeo } from '../lib/util';
import { Reveal, SectionHead } from '../components/Layout';

export default function About() {
  const { content: c } = useContent();
  const p = c.profile;
  useSeo({ title: `Hakkımda | ${p.name}`, description: p.summary.slice(0, 158), path: '/hakkimda' });
  return (
    <>
      <section className="page-head">
        <div className="wrap about-head">
          <div>
            <p className="mono hero-kicker">// hakkımda</p>
            <h1>{p.name}</h1>
            <p className="hero-headline">{p.title}</p>
            <p className="hero-summary">{p.summary}</p>
            {p.cv && <a className="btn" href={asset(p.cv)} download><FileDown size={16} /> Özgeçmişi indir</a>}
          </div>
          {p.photo && <img className="about-photo" src={asset(p.photo)} alt={`${p.name} portresi`} width="320" height="400" />}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="01" title="İş deneyimi" />
          <ol className="timeline">
            {c.experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.period} className="tl-item" delay={i * 60}>
                <span className="mono tl-period">{e.period}</span>
                <div>
                  <h3>{e.role}</h3>
                  <span className="tl-co">{e.company}{e.location && `, ${e.location}`}</span>
                  <ul className="bullets">{e.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap two-col">
          <div>
            <SectionHead index="02" title="Eğitim" />
            {c.education.map(e => (
              <div key={e.school + e.degree} className="edu">
                <span className="mono tl-period">{e.period}</span>
                <h3>{e.degree}</h3>
                <span className="tl-co">{e.school}</span>
                {e.detail && <p>{e.detail}</p>}
              </div>
            ))}
          </div>
          <div>
            <SectionHead index="03" title="Sertifikalar" />
            <ul className="certs">{c.certificates.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="04" title="Teknik beceriler" />
          <div className="skills">
            {c.skills.map(s => (
              <div key={s.group} className="skill">
                <h3>{s.group}</h3>
                {s.note && <p className="muted">{s.note}</p>}
                <ul className="tags tags-lg">{s.items.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {c.references?.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <SectionHead index="05" title="Referanslar" />
            <ul className="refs">
              {c.references.map(r => <li key={r.name}><strong>{r.name}</strong> — {r.title}{r.contact ? ` · ${r.contact}` : ' · İletişim bilgileri talep üzerine paylaşılır.'}</li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
