import React from 'react';
import { ArrowUpRight, Github, Users, BookMarked } from 'lucide-react';
import { useContent } from '../lib/content';
import { useGitHub } from '../lib/useGitHub';
import { useSeo } from '../lib/util';
import { RepoCard } from '../components/Cards';

export default function GitHubPage() {
  const { content: c } = useContent();
  const user = c.github?.username;
  const gh = useGitHub(user, c.github?.hidden);
  useSeo({ title: `GitHub | ${c.profile.name}`, description: `${c.profile.name} — GitHub üzerindeki herkese açık depolar.`, path: '/github' });

  return (
    <>
      <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
        <div className="wrap gh-head">
          {gh.profile && <img className="gh-avatar" src={gh.profile.avatar_url} alt="" width="96" height="96" />}
          <div>
            <p className="mono hero-kicker anim-up">// github.com/{user}</p>
            <h1 className="anim-up" style={{ '--d': '80ms' }}>GitHub</h1>
            {gh.profile && (
              <p className="gh-stats mono">
                <span><BookMarked size={14} /> {gh.profile.public_repos} depo</span>
                <span><Users size={14} /> {gh.profile.followers} takipçi · {gh.profile.following} takip</span>
              </p>
            )}
            <a className="btn btn-primary" href={c.profile.github || `https://github.com/${user}`} target="_blank" rel="noopener noreferrer"><Github size={16} /> Profilimi GitHub'da aç <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          {gh.status === 'loading' && <p className="muted mono">depolar yükleniyor…</p>}
          {gh.status === 'error' && <p className="muted">GitHub verisi şu an alınamadı ({gh.error}). Biraz sonra tekrar deneyin.</p>}
          {gh.status === 'ok' && !gh.repos.length && <p className="muted">Henüz herkese açık depo yok.</p>}
          <div className="repos">{gh.repos.map(r => <RepoCard key={r.id} repo={r} />)}</div>
        </div>
      </section>
    </>
  );
}
