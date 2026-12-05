import { REPO } from './config';

const API = 'https://api.github.com';

/* ---------- Herkese açık veriler (site) ---------- */

export async function fetchProfile(username) {
  const r = await fetch(`${API}/users/${username}`);
  if (!r.ok) throw new Error(`GitHub profili alınamadı (${r.status})`);
  return r.json();
}

export async function fetchRepos(username) {
  const r = await fetch(`${API}/users/${username}/repos?per_page=100&sort=updated`);
  if (!r.ok) throw new Error(`Depolar alınamadı (${r.status})`);
  const repos = await r.json();
  return repos.filter(x => !x.fork);
}

/* ---------- Panel: içeriği depoya yazma ---------- */

function headers(token) {
  return { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
}

async function gh(token, path, opts = {}) {
  const r = await fetch(`${API}${path}`, { ...opts, headers: { ...headers(token), ...(opts.headers || {}) } });
  const data = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) {
    const msg = data?.message || r.statusText;
    const err = new Error(r.status === 401 ? 'Anahtar geçersiz ya da süresi dolmuş.' : r.status === 403 || r.status === 404 ? `Bu anahtarın depoya yazma izni yok (${msg}).` : r.status === 409 ? 'Depodaki dosya siz düzenlerken değişmiş.' : msg);
    err.status = r.status; throw err;
  }
  return data;
}

// UTF-8 güvenli base64 dönüşümleri (Türkçe karakterler bozulmasın).
export function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function fromBase64(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}

/** Anahtarı doğrular; depo bilgisini ve yazma iznini döndürür. */
export async function checkAccess(token) {
  const repo = await gh(token, `/repos/${REPO.owner}/${REPO.name}`);
  return { canPush: !!repo.permissions?.push, fullName: repo.full_name };
}

/** Depodaki en güncel content.json ve sha değeri. */
export async function loadRemoteContent(token) {
  const f = await gh(token, `/repos/${REPO.owner}/${REPO.name}/contents/${REPO.contentPath}?ref=${REPO.branch}&t=${Date.now()}`);
  return { content: JSON.parse(fromBase64(f.content)), sha: f.sha };
}

export async function getSha(token, path) {
  try { return (await gh(token, `/repos/${REPO.owner}/${REPO.name}/contents/${path}?ref=${REPO.branch}&t=${Date.now()}`)).sha; }
  catch (e) { if (e.status === 404) return null; throw e; }
}

/** İçeriği depoya commit'ler. */
export async function saveContent(token, content, sha, message) {
  const body = { message, content: toBase64(JSON.stringify(content, null, 2) + '\n'), branch: REPO.branch, ...(sha ? { sha } : {}) };
  const res = await gh(token, `/repos/${REPO.owner}/${REPO.name}/contents/${REPO.contentPath}`, { method: 'PUT', body: JSON.stringify(body) });
  return { sha: res.content.sha, commitUrl: res.commit.html_url, commitSha: res.commit.sha };
}

/** Görseli depoya yükler; site içindeki yolunu döndürür (ör. "uploads/foto.jpg"). */
export async function uploadFile(token, fileName, base64) {
  const path = `${REPO.uploadsDir}/${fileName}`;
  const sha = await getSha(token, path);
  await gh(token, `/repos/${REPO.owner}/${REPO.name}/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: `Panel: görsel yüklendi (${fileName})`, content: base64, branch: REPO.branch, ...(sha ? { sha } : {}) }) });
  return `uploads/${fileName}`;
}

/** Commit'i tetikleyen yayın işinin durumu (Actions: okuma izni yoksa null döner). */
export async function deployStatus(token, commitSha) {
  try {
    const d = await gh(token, `/repos/${REPO.owner}/${REPO.name}/actions/runs?head_sha=${commitSha}&per_page=1`);
    const run = d.workflow_runs?.[0];
    return run ? { status: run.status, conclusion: run.conclusion, url: run.html_url } : { status: 'queued', conclusion: null, url: null };
  } catch { return null; }
}
