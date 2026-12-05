import { useEffect, useState } from 'react';
import { fetchProfile, fetchRepos } from './github';

// GitHub verisi oturum boyunca önbellekte tutulur (anonim API sınırı: saatte 60 istek).
const cache = {};

export function useGitHub(username, hidden = []) {
  const [state, setState] = useState(() => cache[username] || { status: 'loading', profile: null, repos: [] });
  useEffect(() => {
    if (!username || cache[username]) return;
    let alive = true;
    Promise.all([fetchProfile(username), fetchRepos(username)])
      .then(([profile, repos]) => { cache[username] = { status: 'ok', profile, repos }; if (alive) setState(cache[username]); })
      .catch(err => { if (alive) setState({ status: 'error', error: err.message, profile: null, repos: [] }); });
    return () => { alive = false; };
  }, [username]);
  return { ...state, repos: state.repos.filter(r => !hidden.includes(r.name)) };
}
