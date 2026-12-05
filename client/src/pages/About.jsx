import React from 'react';
import { FileDown, Award, GraduationCap } from 'lucide-react';
import { useContent } from '../lib/content';
import { asset, useSeo } from '../lib/util';
import { SplitText } from '../lib/motion';
import { Reveal, SectionHead } from '../components/Layout';
import { SkillCards, Timeline } from './Home';

export default function About() {
  const { content: c } = useContent();
  const p = c.profile;
  useSeo({ title: `Hakkımda | ${p.name}`, description: p.summary.slice(0, 158), path: '/hakkimda' });
  return (
    <>
      <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
        <div className="wrap about-head">
          <div>
            <p className="mono hero-kicker anim-up">// hakkımda</p>
            <SplitText as="h1" text={p.name} delay={80} />
            <p className="hero-headline anim-up" style={{ '--d': '400ms' }}><span className="grad-text">{p.title}</span></p>
            <p className="hero-summary anim-up" style={{ '--d': '500ms' }}>{p.summary}</p>
            {p.cv && <a className="btn anim-up" style={{ '--d': '600ms' }} href={asset(p.cv)} download><FileDown size={16} /> Özgeçmişi indir</a>}
          </div>
          {p.photo && <div className="about-photo-wrap anim-up" style={{ '--d': '250ms' }}><div className="about-photo"><img src={asset(p.photo)} alt={`${p.name} portresi`} width="320" height="400" /></div></div>}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="01" title="İş deneyimi" />
          <Timeline items={c.experience} full />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap two-col">
          <div>
            <SectionHead index="02" title="Eğitim" />
            {c.education.map(e => (
              <Reveal key={e.school + e.degree} className="edu">
                <GraduationCap size={22} className="edu-ic" />
                <span className="mono tl-period">{e.period}</span>
                <h3>{e.degree}</h3>
                <span className="tl-co">{e.school}</span>
                {e.detail && <p>{e.detail}</p>}
              </Reveal>
            ))}
          </div>
          <div>
            <SectionHead index="03" title="Sertifikalar" />
            <ul className="certs">{c.certificates.map((x, i) => <Reveal as="li" key={x} delay={i * 70}><Award size={17} />{x}</Reveal>)}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="04" title="Teknik beceriler" />
          <SkillCards skills={c.skills} />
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
