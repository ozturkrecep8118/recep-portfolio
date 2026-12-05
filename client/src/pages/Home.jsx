import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileDown, Github, Mail, MapPin } from 'lucide-react';
import { useContent } from '../lib/content';
import { useGitHub } from '../lib/useGitHub';
import { asset, useSeo } from '../lib/util';
import { Reveal, SectionHead } from '../components/Layout';
import { ProjectCard, RepoCard } from '../components/Cards';

function Terminal({ c }) {
  const p = c.profile;
  const stack = c.skills[0]?.items || [];
  const lines = [
    ['whoami', p.name.toLocaleLowerCase('tr').replace(/\s+/g, '-')],
    ['cat rol.txt', p.headline],
    ['cat stack.txt', stack.join(' · ')],
    ['ls projeler | wc -l', String(c.projects.length)],
  ];
  return (
    <div className="term" aria-label="Kısa özet">
      <div className="term-bar"><i /><i /><i /><span className="mono">{c.github?.username || 'recep'}@portfolio: ~</span></div>
      <div className="term-body mono">
        {lines.map(([cmd, out], i) => (
          <div key={cmd} className="term-row" style={{ '--d': `${i * 0.5}s` }}>
            <span className="term-cmd"><b>$</b> {cmd}</span>
            <span className="term-out">{out}</span>
          </div>
        ))}
        <span className="term-cursor" />
      </div>
    </div>
  );
}

export default function Home() {
  const { content: c } = useContent();
  const p = c.profile;
  const featured = c.projects.filter(x => x.featured);
  const gh = useGitHub(c.github?.showRepos ? c.github.username : null, c.github?.hidden);
  useSeo({ title: `${p.name} | ${p.headline}`, description: p.summary.slice(0, 158), path: '/' });

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            {p.available && <span className="status"><i />{p.availableText}</span>}
            <p className="mono hero-kicker">// {p.title} · {p.location}</p>
            <h1>{p.name}</h1>
            <p className="hero-headline">{p.headline}</p>
            {p.tagline && <p className="mono hero-tagline">{p.tagline}</p>}
            <p className="hero-summary">{p.summary}</p>
            <div className="hero-ctas">
              <Link to="/projeler" className="btn btn-primary">Projelerim <ArrowRight size={16} /></Link>
              {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn"><Github size={16} /> GitHub</a>}
              {p.cv && <a href={asset(p.cv)} download className="btn"><FileDown size={16} /> Özgeçmiş</a>}
            </div>
          </div>
          <div className="hero-side">
            {p.photo && <img className="hero-photo" src={asset(p.photo)} alt={`${p.name} portresi`} width="160" height="160" />}
            <Terminal c={c} />
          </div>
        </div>
        {c.stats?.length > 0 && (
          <div className="wrap stats">
            {c.stats.map(s => <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        )}
      </section>

      {featured.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead index="01" title="Öne çıkan projeler" action={<Link to="/projeler" className="link">Tüm projeler ({c.projects.length}) <ArrowRight size={14} /></Link>} />
            <div className="pgrid">
              {featured.map((x, i) => <Reveal key={x.id} delay={i * 80}><ProjectCard project={x} eager={i < 2} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="wrap">
          <SectionHead index="02" title="Teknik beceriler" />
          <div className="skills">
            {c.skills.map((s, i) => (
              <Reveal key={s.group} className="skill" delay={i * 80}>
                <h3>{s.group}</h3>
                {s.note && <p className="muted">{s.note}</p>}
                <ul className="tags tags-lg">{s.items.map(t => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead index="03" title="Deneyim" action={<Link to="/hakkimda" className="link">Hakkımda <ArrowRight size={14} /></Link>} />
          <ol className="timeline">
            {c.experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.period} className="tl-item" delay={i * 60}>
                <span className="mono tl-period">{e.period}</span>
                <div><h3>{e.role}</h3><span className="tl-co">{e.company}{e.location && `, ${e.location}`}</span><p>{e.points[0]}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {c.github?.showRepos && (
        <section className="section section-alt">
          <div className="wrap">
            <SectionHead index="04" title="GitHub" action={<Link to="/github" className="link">Tümü <ArrowRight size={14} /></Link>}>
              Herkese açık depolarım, GitHub'dan canlı olarak listelenir.
            </SectionHead>
            {gh.status === 'loading' && <p className="muted mono">depolar yükleniyor…</p>}
            {gh.status === 'error' && <p className="muted">Depolar şu an alınamadı. <a className="link" href={p.github} target="_blank" rel="noopener noreferrer">GitHub profilime git <ArrowUpRight size={14} /></a></p>}
            <div className="repos">{gh.repos.slice(0, 6).map(r => <RepoCard key={r.id} repo={r} />)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap cta">
          <div>
            <h2>İletişime geçin</h2>
            <p className="muted"><MapPin size={15} /> {p.location}{p.availableText && ` · ${p.availableText}`}</p>
          </div>
          <div className="cta-actions">
            {p.email && <a className="btn btn-primary" href={`mailto:${p.email}`}><Mail size={16} /> {p.email}</a>}
            <Link className="btn" to="/iletisim">Tüm kanallar <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
