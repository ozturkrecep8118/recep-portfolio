import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileDown, Github, Mail, MapPin } from 'lucide-react';
import { useContent } from '../lib/content';
import { useGitHub } from '../lib/useGitHub';
import { asset, useSeo } from '../lib/util';
import { CountUp, Marquee, SplitText, usePointerFx, useTypewriter, useInView } from '../lib/motion';
import { Reveal, SectionHead } from '../components/Layout';
import { ProjectCard, RepoCard, ShotTile } from '../components/Cards';

function Terminal({ c }) {
  const p = c.profile;
  const lines = useMemo(() => [
    ['whoami', p.name.toLocaleLowerCase('tr').replace(/\s+/g, '-')],
    ['cat rol.txt', p.headline],
    ['cat stack.txt', (c.skills[0]?.items || []).join(' · ')],
    ['ls projeler | wc -l', String(c.projects.length)],
  ], [p.name, p.headline, c.skills, c.projects.length]);
  const t = useTypewriter(lines);
  const fx = usePointerFx({ tilt: 5 });
  return (
    <div className="term fx-card" aria-label="Kısa özet" {...fx}>
      <span className="fx-glow" aria-hidden="true" />
      <div className="term-bar"><i /><i /><i /><span className="mono">{c.github?.username || 'recep'}@portfolio: ~</span></div>
      <div className="term-body mono" aria-hidden="true">
        {lines.map(([cmd, out], i) => i <= t.line && (
          <div key={cmd} className="term-row">
            <span className="term-cmd"><b>$</b> {i === t.line && !t.done ? cmd.slice(0, t.chars) : cmd}{i === t.line && !t.done && <span className="term-cursor" />}</span>
            {i < t.line && <span className="term-out">{out}</span>}
          </div>
        ))}
        {t.done && <div className="term-row"><span className="term-cmd"><b>$</b> <span className="term-cursor" /></span></div>}
      </div>
      <dl className="sr-only">{lines.map(([cmd, out]) => <React.Fragment key={cmd}><dt>{cmd}</dt><dd>{out}</dd></React.Fragment>)}</dl>
    </div>
  );
}

function Hero({ c }) {
  const p = c.profile;
  const fx = usePointerFx();
  return (
    <section className="hero" ref={fx.ref} onPointerMove={fx.onPointerMove}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
        <div className="hero-spot" />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {p.available && <span className="status anim-up" style={{ '--d': '0ms' }}><i />{p.availableText}</span>}
          <p className="mono hero-kicker anim-up" style={{ '--d': '80ms' }}>// {p.title} · {p.location}</p>
          <SplitText as="h1" text={p.name} delay={150} />
          <p className="hero-headline anim-up" style={{ '--d': '550ms' }}><span className="grad-text">{p.headline}</span></p>
          {p.tagline && <p className="mono hero-tagline anim-up" style={{ '--d': '650ms' }}>{p.tagline}</p>}
          <p className="hero-summary anim-up" style={{ '--d': '750ms' }}>{p.summary}</p>
          <div className="hero-ctas anim-up" style={{ '--d': '850ms' }}>
            <Link to="/projeler" className="btn btn-primary btn-shine">Projelerim <ArrowRight size={16} /></Link>
            {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn"><Github size={16} /> GitHub</a>}
            {p.cv && <a href={asset(p.cv)} download className="btn"><FileDown size={16} /> Özgeçmiş</a>}
          </div>
        </div>
        <div className="hero-side anim-up" style={{ '--d': '300ms' }}>
          {p.photo && <div className="hero-photo"><img src={asset(p.photo)} alt={`${p.name} portresi`} width="120" height="120" /></div>}
          <Terminal c={c} />
        </div>
      </div>
      {c.stats?.length > 0 && (
        <div className="wrap">
          <div className="stats anim-up" style={{ '--d': '950ms' }}>
            {c.stats.map(s => <div key={s.label} className="stat"><strong><CountUp value={s.value} /></strong><span>{s.label}</span></div>)}
          </div>
        </div>
      )}
      <a href="#projeler" className="scroll-hint" aria-label="Aşağı kaydır"><span /></a>
    </section>
  );
}

function Timeline({ items, full = false }) {
  const [ref, on] = useInView();
  return (
    <ol ref={ref} className={`timeline ${on ? 'is-in' : ''}`}>
      {items.map((e, i) => (
        <Reveal as="li" key={e.role + e.period} className="tl-item" delay={i * 90}>
          <span className="tl-dot" aria-hidden="true" />
          <span className="mono tl-period">{e.period}</span>
          <div>
            <h3>{e.role}</h3>
            <span className="tl-co">{e.company}{e.location && `, ${e.location}`}</span>
            {full ? <ul className="bullets">{e.points.map(pt => <li key={pt}>{pt}</li>)}</ul> : <p>{e.points[0]}</p>}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
export { Timeline };

export function SkillCards({ skills }) {
  return (
    <div className="skills">
      {skills.map((s, i) => <SkillCard key={s.group} s={s} i={i} />)}
    </div>
  );
}
function SkillCard({ s, i }) {
  const fx = usePointerFx({ tilt: 4 });
  return (
    <Reveal className="skill-wrap" delay={i * 90}>
      <div className="skill fx-card" {...fx}>
        <span className="fx-glow" aria-hidden="true" />
        <span className="skill-num mono">0{i + 1}</span>
        <h3>{s.group}</h3>
        {s.note && <p className="muted">{s.note}</p>}
        <ul className="tags tags-lg">{s.items.map((t, j) => <li key={t} style={{ '--j': j }}>{t}</li>)}</ul>
      </div>
    </Reveal>
  );
}

export default function Home() {
  const { content: c } = useContent();
  const p = c.profile;
  const featured = c.projects.filter(x => x.featured);
  const shots = c.projects.filter(x => x.image && !x.featured);
  const half = Math.ceil(shots.length / 2);
  const tech = c.skills.flatMap(s => s.items);
  const gh = useGitHub(c.github?.showRepos ? c.github.username : null, c.github?.hidden);
  useSeo({ title: `${p.name} | ${p.headline}`, description: p.summary.slice(0, 158), path: '/' });

  return (
    <>
      <Hero c={c} />

      {tech.length > 0 && (
        <div className="tech-strip" aria-label="Kullandığım teknolojiler">
          <Marquee speed={tech.length * 3.2}>
            {tech.map(t => <span key={t} className="tech-item"><i aria-hidden="true">◆</i>{t}</span>)}
          </Marquee>
        </div>
      )}

      {featured.length > 0 && (
        <section className="section" id="projeler">
          <div className="wrap">
            <SectionHead index="01" title="Öne çıkan projeler" action={<Link to="/projeler" className="link">Tüm projeler ({c.projects.length}) <ArrowRight size={14} /></Link>} />
            <div className="pgrid">
              {featured.map((x, i) => <Reveal key={x.id} delay={i * 100} className="pgrid-item"><ProjectCard project={x} index={i} eager={i < 2} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      {shots.length > 3 && (
        <section className="showcase" id="vitrin" aria-label="Proje vitrini">
          <div className="wrap"><SectionHead index="02" title="Proje vitrini">Görev aldığım canlı projelerden ekranlar. Üzerine gelince durur, tıklayınca siteyi açar.</SectionHead></div>
          <Marquee speed={half * 6}>{shots.slice(0, half).map(x => <ShotTile key={x.id} project={x} />)}</Marquee>
          <Marquee speed={half * 6} reverse>{shots.slice(half).map(x => <ShotTile key={x.id} project={x} />)}</Marquee>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead index="03" title="Teknik beceriler" />
          <SkillCards skills={c.skills} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <SectionHead index="04" title="Deneyim" action={<Link to="/hakkimda" className="link">Hakkımda <ArrowRight size={14} /></Link>} />
          <Timeline items={c.experience} />
        </div>
      </section>

      {c.github?.showRepos && (
        <section className="section">
          <div className="wrap">
            <SectionHead index="05" title="GitHub" action={<Link to="/github" className="link">Tümü <ArrowRight size={14} /></Link>}>
              Herkese açık depolarım, GitHub'dan canlı olarak listelenir.
            </SectionHead>
            {gh.status === 'loading' && <div className="repos">{[0, 1].map(i => <div key={i} className="repo skeleton" />)}</div>}
            {gh.status === 'error' && <p className="muted">Depolar şu an alınamadı. <a className="link" href={p.github} target="_blank" rel="noopener noreferrer">GitHub profilime git <ArrowUpRight size={14} /></a></p>}
            <div className="repos">{gh.repos.slice(0, 6).map((r, i) => <Reveal key={r.id} delay={i * 80}><RepoCard repo={r} /></Reveal>)}</div>
          </div>
        </section>
      )}

      <section className="section section-cta">
        <div className="wrap">
          <Reveal className="cta">
            <div>
              <h2>İletişime geçin</h2>
              <p className="muted"><MapPin size={15} /> {p.location}{p.availableText && ` · ${p.availableText}`}</p>
            </div>
            <div className="cta-actions">
              {p.email && <a className="btn btn-primary btn-shine" href={`mailto:${p.email}`}><Mail size={16} /> {p.email}</a>}
              <Link className="btn" to="/iletisim">Tüm kanallar <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
