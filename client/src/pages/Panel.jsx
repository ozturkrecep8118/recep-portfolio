import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowUp, Check, ExternalLink, Eye, Github, KeyRound, LogOut, Plus, RefreshCw, Save, Search, Star, Trash2, Upload, X,
} from 'lucide-react';
import { BASE, DRAFT_KEY, PREVIEW_KEY, REPO } from '../lib/config';
import { checkAccess, deployStatus, fetchRepos, getSha, loadRemoteContent, saveContent, uploadFile } from '../lib/github';
import { asset, domainOf, slugify } from '../lib/util';
import { LogoMark } from '../components/Logo';

const TOKEN_KEY = 'ro-gh-token';
const TABS = [
  ['profil', 'Profil'], ['istatistik', 'İstatistikler'], ['beceri', 'Beceriler'], ['deneyim', 'Deneyim'],
  ['egitim', 'Eğitim & Sertifika'], ['proje', 'Projeler'], ['github', 'GitHub'], ['hesap', 'Bağlantı'],
];

/* ---------- küçük form parçaları ---------- */
const Field = ({ label, hint, ...p }) => <label className="pf"><span>{label}</span><input {...p} value={p.value ?? ''} />{hint && <small>{hint}</small>}</label>;
const Area = ({ label, hint, rows = 4, ...p }) => <label className="pf"><span>{label}</span><textarea rows={rows} {...p} value={p.value ?? ''} />{hint && <small>{hint}</small>}</label>;
const Toggle = ({ label, checked, onChange }) => (
  <button type="button" className={`ptoggle ${checked ? 'is-on' : ''}`} aria-pressed={checked} onClick={() => onChange(!checked)}><i />{label}</button>
);
const lines = (s) => s.split('\n').map(x => x.trim()).filter(Boolean);
const commas = (s) => s.split(',').map(x => x.trim()).filter(Boolean);
const move = (arr, i, d) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };

function RowTools({ onUp, onDown, onDelete }) {
  return (
    <span className="ptools">
      <button type="button" onClick={onUp} aria-label="Yukarı taşı"><ArrowUp size={15} /></button>
      <button type="button" onClick={onDown} aria-label="Aşağı taşı"><ArrowDown size={15} /></button>
      <button type="button" className="danger" onClick={onDelete} aria-label="Sil"><Trash2 size={15} /></button>
    </span>
  );
}

/* ---------- görsel / dosya yükleme ---------- */
async function fileToUpload(file) {
  if (file.type === 'application/pdf') {
    const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(file); });
    return { b64, ext: 'pdf', preview: null };
  }
  // Görseller yüklenmeden önce en fazla 1600px genişliğe küçültülür ve sıkıştırılır.
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bmp.width);
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', .85);
  return { b64: url.split(',')[1], ext: 'jpg', preview: url };
}

function Uploader({ token, value, onChange, name, accept = 'image/*', label }) {
  const [state, setState] = useState({ busy: false, err: '', preview: null });
  const input = useRef(null);
  const pick = async (e) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    if (!token) { setState({ busy: false, err: 'Dosya yüklemek için önce GitHub bağlantısı kurun.', preview: null }); return; }
    if (file.size > 15 * 1024 * 1024) { setState({ busy: false, err: 'Dosya 15 MB’tan büyük olamaz.', preview: null }); return; }
    setState({ busy: true, err: '', preview: null });
    try {
      const { b64, ext, preview } = await fileToUpload(file);
      const path = await uploadFile(token, `${slugify(name) || 'dosya'}-${Date.now().toString(36)}.${ext}`, b64);
      onChange(path); setState({ busy: false, err: '', preview });
    } catch (err) { setState({ busy: false, err: err.message, preview: null }); }
  };
  const isPdf = accept.includes('pdf');
  return (
    <div className="pup">
      <span className="pup-label">{label}</span>
      <div className="pup-row">
        {!isPdf && (state.preview || value) && <img src={state.preview || asset(value)} alt="" />}
        <div className="pup-info">
          <code>{value || 'yok'}</code>
          <div className="pup-btns">
            <button type="button" className="pbtn" disabled={state.busy} onClick={() => input.current?.click()}><Upload size={14} /> {state.busy ? 'Yükleniyor…' : 'Yükle'}</button>
            {value && <button type="button" className="pbtn" onClick={() => onChange('')}><X size={14} /> Kaldır</button>}
          </div>
          {state.err && <small className="perr">{state.err}</small>}
          {state.preview && <small className="muted">Yüklendi. Sitede “Yayınla”dan sonra görünür.</small>}
        </div>
      </div>
      <input ref={input} type="file" accept={accept} hidden onChange={pick} />
    </div>
  );
}

/* ---------- sekmeler ---------- */
function ProfileTab({ d, set, token }) {
  const p = d.profile; const up = (k, v) => set({ ...d, profile: { ...p, [k]: v } });
  return (
    <div className="pgrid2">
      <Field label="Ad soyad" value={p.name} onChange={e => up('name', e.target.value)} />
      <Field label="Ünvan" value={p.title} onChange={e => up('title', e.target.value)} />
      <Field label="Başlık (hero)" value={p.headline} onChange={e => up('headline', e.target.value)} />
      <Field label="Slogan" value={p.tagline} onChange={e => up('tagline', e.target.value)} hint="Boş bırakılırsa gösterilmez." />
      <div className="pspan"><Area label="Özet" rows={5} value={p.summary} onChange={e => up('summary', e.target.value)} /></div>
      <Field label="Konum" value={p.location} onChange={e => up('location', e.target.value)} />
      <Field label="E-posta" type="email" value={p.email} onChange={e => up('email', e.target.value)} />
      <Field label="Telefon" value={p.phone} onChange={e => up('phone', e.target.value)} hint="Boş bırakılırsa gösterilmez." />
      <Field label="LinkedIn adresi" value={p.linkedin} onChange={e => up('linkedin', e.target.value)} />
      <Field label="GitHub adresi" value={p.github} onChange={e => up('github', e.target.value)} />
      <div className="pf"><span>Müsaitlik</span><Toggle label={p.available ? 'Gösteriliyor' : 'Gizli'} checked={!!p.available} onChange={v => up('available', v)} /></div>
      <Field label="Müsaitlik metni" value={p.availableText} onChange={e => up('availableText', e.target.value)} />
      <Uploader token={token} label="Profil fotoğrafı" name="profil" value={p.photo} onChange={v => up('photo', v)} />
      <Uploader token={token} label="Özgeçmiş (PDF)" name="ozgecmis" accept="application/pdf" value={p.cv} onChange={v => up('cv', v)} />
    </div>
  );
}

function StatsTab({ d, set }) {
  const s = d.stats || []; const put = (v) => set({ ...d, stats: v });
  return (
    <div className="plist2">
      {s.map((x, i) => (
        <div key={i} className="pcardrow">
          <Field label="Değer" value={x.value} onChange={e => put(s.map((y, j) => j === i ? { ...y, value: e.target.value } : y))} />
          <Field label="Etiket" value={x.label} onChange={e => put(s.map((y, j) => j === i ? { ...y, label: e.target.value } : y))} />
          <RowTools onUp={() => put(move(s, i, -1))} onDown={() => put(move(s, i, 1))} onDelete={() => put(s.filter((_, j) => j !== i))} />
        </div>
      ))}
      <button type="button" className="pbtn" onClick={() => put([...s, { value: '', label: '' }])}><Plus size={14} /> İstatistik ekle</button>
    </div>
  );
}

function SkillsTab({ d, set }) {
  const s = d.skills; const put = (v) => set({ ...d, skills: v });
  return (
    <div className="plist2">
      {s.map((x, i) => (
        <div key={i} className="pbox">
          <div className="pbox-head"><strong>{x.group || 'Yeni grup'}</strong><RowTools onUp={() => put(move(s, i, -1))} onDown={() => put(move(s, i, 1))} onDelete={() => confirm('Bu grup silinsin mi?') && put(s.filter((_, j) => j !== i))} /></div>
          <div className="pgrid2">
            <Field label="Grup adı" value={x.group} onChange={e => put(s.map((y, j) => j === i ? { ...y, group: e.target.value } : y))} />
            <Field label="Not" value={x.note} onChange={e => put(s.map((y, j) => j === i ? { ...y, note: e.target.value } : y))} />
            <div className="pspan"><Field label="Teknolojiler (virgülle)" value={x.items.join(', ')} onChange={e => put(s.map((y, j) => j === i ? { ...y, items: commas(e.target.value) } : y))} /></div>
          </div>
        </div>
      ))}
      <button type="button" className="pbtn" onClick={() => put([...s, { group: '', note: '', items: [] }])}><Plus size={14} /> Grup ekle</button>
    </div>
  );
}

function ExperienceTab({ d, set }) {
  const s = d.experience; const put = (v) => set({ ...d, experience: v });
  const up = (i, k, v) => put(s.map((y, j) => j === i ? { ...y, [k]: v } : y));
  return (
    <div className="plist2">
      {s.map((x, i) => (
        <div key={i} className="pbox">
          <div className="pbox-head"><strong>{x.role || 'Yeni deneyim'}</strong><RowTools onUp={() => put(move(s, i, -1))} onDown={() => put(move(s, i, 1))} onDelete={() => confirm('Bu deneyim silinsin mi?') && put(s.filter((_, j) => j !== i))} /></div>
          <div className="pgrid2">
            <Field label="Pozisyon" value={x.role} onChange={e => up(i, 'role', e.target.value)} />
            <Field label="Kurum" value={x.company} onChange={e => up(i, 'company', e.target.value)} />
            <Field label="Konum" value={x.location} onChange={e => up(i, 'location', e.target.value)} />
            <Field label="Dönem" value={x.period} onChange={e => up(i, 'period', e.target.value)} />
            <div className="pspan"><Area label="Maddeler (her satır bir madde)" rows={4} value={x.points.join('\n')} onChange={e => up(i, 'points', e.target.value.split('\n'))} onBlur={e => up(i, 'points', lines(e.target.value))} /></div>
          </div>
        </div>
      ))}
      <button type="button" className="pbtn" onClick={() => put([{ role: '', company: '', location: '', period: '', points: [] }, ...s])}><Plus size={14} /> Deneyim ekle</button>
    </div>
  );
}

function EducationTab({ d, set }) {
  const e = d.education; const putE = (v) => set({ ...d, education: v });
  const r = d.references || []; const putR = (v) => set({ ...d, references: v });
  return (
    <div className="plist2">
      <h3 className="psub">Eğitim</h3>
      {e.map((x, i) => (
        <div key={i} className="pbox">
          <div className="pbox-head"><strong>{x.degree || 'Yeni kayıt'}</strong><RowTools onUp={() => putE(move(e, i, -1))} onDown={() => putE(move(e, i, 1))} onDelete={() => putE(e.filter((_, j) => j !== i))} /></div>
          <div className="pgrid2">
            {[['degree', 'Bölüm / derece'], ['school', 'Okul'], ['period', 'Dönem'], ['detail', 'Ek bilgi']].map(([k, l]) =>
              <Field key={k} label={l} value={x[k]} onChange={ev => putE(e.map((y, j) => j === i ? { ...y, [k]: ev.target.value } : y))} />)}
          </div>
        </div>
      ))}
      <button type="button" className="pbtn" onClick={() => putE([...e, { degree: '', school: '', period: '', detail: '' }])}><Plus size={14} /> Eğitim ekle</button>
      <h3 className="psub">Sertifikalar</h3>
      <Area label="Her satır bir sertifika" rows={6} value={d.certificates.join('\n')} onChange={ev => set({ ...d, certificates: ev.target.value.split('\n') })} onBlur={ev => set({ ...d, certificates: lines(ev.target.value) })} />
      <h3 className="psub">Referanslar</h3>
      {r.map((x, i) => (
        <div key={i} className="pcardrow">
          <Field label="Ad soyad" value={x.name} onChange={ev => putR(r.map((y, j) => j === i ? { ...y, name: ev.target.value } : y))} />
          <Field label="Ünvan" value={x.title} onChange={ev => putR(r.map((y, j) => j === i ? { ...y, title: ev.target.value } : y))} />
          <Field label="İletişim (isteğe bağlı)" value={x.contact} onChange={ev => putR(r.map((y, j) => j === i ? { ...y, contact: ev.target.value } : y))} />
          <RowTools onUp={() => putR(move(r, i, -1))} onDown={() => putR(move(r, i, 1))} onDelete={() => putR(r.filter((_, j) => j !== i))} />
        </div>
      ))}
      <small className="muted">Not: Referansın iletişim bilgisini yayınlamadan önce kendisinin onayını alın; boş bırakırsanız “talep üzerine paylaşılır” yazar.</small>
      <button type="button" className="pbtn" onClick={() => putR([...r, { name: '', title: '', contact: '' }])}><Plus size={14} /> Referans ekle</button>
    </div>
  );
}

const EMPTY_PROJECT = { title: '', subtitle: '', url: '', category: 'Kurumsal Web Sitesi', description: '', tech: [], repo: '', image: '', featured: false };

function ProjectEditor({ project, onSave, onCancel, token }) {
  const [p, setP] = useState(project);
  const [techText, setTechText] = useState((project.tech || []).join(', '));
  const up = (k, v) => setP({ ...p, [k]: v });
  const valid = p.title.trim() && (!p.url || /^https?:\/\//.test(p.url));
  return (
    <div className="pmodal" role="dialog" aria-modal="true" aria-label="Proje düzenle">
      <div className="pmodal-box">
        <div className="pbox-head"><strong>{project.id ? 'Projeyi düzenle' : 'Yeni proje'}</strong><button type="button" className="pbtn" onClick={onCancel}><X size={14} /> Kapat</button></div>
        <div className="pgrid2">
          <Field label="Proje adı *" value={p.title} onChange={e => up('title', e.target.value)} />
          <Field label="Alt başlık" value={p.subtitle} onChange={e => up('subtitle', e.target.value)} />
          <Field label="Canlı adres" placeholder="https://" value={p.url} onChange={e => up('url', e.target.value)} hint={p.url && !/^https?:\/\//.test(p.url) ? 'Adres http:// veya https:// ile başlamalı.' : ''} />
          <Field label="Kaynak kod (GitHub)" placeholder="https://github.com/…" value={p.repo} onChange={e => up('repo', e.target.value)} />
          <Field label="Kategori" value={p.category} onChange={e => up('category', e.target.value)} />
          <Field label="Teknolojiler (virgülle)" value={techText} onChange={e => setTechText(e.target.value)} />
          <div className="pspan"><Area label="Açıklama" rows={4} value={p.description} onChange={e => up('description', e.target.value)} /></div>
          <div className="pf"><span>Öne çıkan</span><Toggle label={p.featured ? 'Ana sayfada gösterilir' : 'Yalnızca listede'} checked={p.featured} onChange={v => up('featured', v)} /></div>
          <Uploader token={token} label="Proje görseli" name={p.title || 'proje'} value={p.image} onChange={v => up('image', v)} />
        </div>
        <small className="muted">Görsel yüklemezseniz sitede canlı adresin otomatik ekran görüntüsü kullanılır.</small>
        <div className="pmodal-foot">
          <button type="button" className="pbtn pbtn-primary" disabled={!valid} onClick={() => onSave({ ...p, title: p.title.trim(), tech: commas(techText) })}><Check size={14} /> Kaydet</button>
        </div>
      </div>
    </div>
  );
}

function ProjectsTab({ d, set, token }) {
  const [q, setQ] = useState('');
  const [onlyFeat, setOnlyFeat] = useState(false);
  const [edit, setEdit] = useState(null);
  const s = d.projects; const put = (v) => set({ ...d, projects: v });
  const list = s.map((p, i) => ({ p, i })).filter(({ p }) => (!onlyFeat || p.featured) && (!q || `${p.title} ${p.url}`.toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr'))));
  const save = (p) => {
    if (p.id) put(s.map(x => x.id === p.id ? p : x));
    else put([{ ...p, id: `p${Date.now().toString(36)}` }, ...s]);
    setEdit(null);
  };
  return (
    <div className="plist2">
      <div className="ptoolbar">
        <label className="psearch"><Search size={15} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Proje ara" /></label>
        <Toggle label="Yalnızca öne çıkanlar" checked={onlyFeat} onChange={setOnlyFeat} />
        <span className="muted">{list.length} / {s.length}</span>
        <button type="button" className="pbtn pbtn-primary" onClick={() => setEdit(EMPTY_PROJECT)}><Plus size={14} /> Yeni proje</button>
      </div>
      <ol className="ptable">
        {list.slice(0, 120).map(({ p, i }) => (
          <li key={p.id}>
            <button type="button" className={`pstar ${p.featured ? 'is-on' : ''}`} aria-pressed={p.featured} aria-label="Öne çıkar" onClick={() => put(s.map(x => x.id === p.id ? { ...x, featured: !x.featured } : x))}><Star size={15} /></button>
            <button type="button" className="ptitle" onClick={() => setEdit(p)}><strong>{p.title}</strong><small>{domainOf(p.url) || 'adres yok'}{p.image ? ' · görsel var' : ''}</small></button>
            <RowTools onUp={() => put(move(s, i, -1))} onDown={() => put(move(s, i, 1))} onDelete={() => confirm(`“${p.title}” silinsin mi?`) && put(s.filter(x => x.id !== p.id))} />
          </li>
        ))}
      </ol>
      {list.length > 120 && <small className="muted">İlk 120 sonuç gösteriliyor; aramayı daraltın.</small>}
      {edit && <ProjectEditor project={edit} token={token} onSave={save} onCancel={() => setEdit(null)} />}
    </div>
  );
}

function GitHubTab({ d, set }) {
  const g = d.github || { username: '', showRepos: true, hidden: [] };
  const put = (v) => set({ ...d, github: { ...g, ...v } });
  const [repos, setRepos] = useState([]);
  useEffect(() => { if (g.username) fetchRepos(g.username).then(setRepos).catch(() => setRepos([])); }, [g.username]);
  return (
    <div className="plist2">
      <div className="pgrid2">
        <Field label="GitHub kullanıcı adı" value={g.username} onChange={e => put({ username: e.target.value.trim() })} />
        <div className="pf"><span>Depoları sitede göster</span><Toggle label={g.showRepos ? 'Gösteriliyor' : 'Gizli'} checked={g.showRepos} onChange={v => put({ showRepos: v })} /></div>
      </div>
      <h3 className="psub">Depolar ({repos.length})</h3>
      <p className="muted">İşareti kaldırdığınız depolar sitede listelenmez.</p>
      <ul className="prepos">
        {repos.map(r => {
          const visible = !g.hidden.includes(r.name);
          return <li key={r.id}><Toggle label={r.name} checked={visible} onChange={v => put({ hidden: v ? g.hidden.filter(x => x !== r.name) : [...g.hidden, r.name] })} /><a href={r.html_url} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} /></a></li>;
        })}
      </ul>
    </div>
  );
}

/* ---------- bağlantı ekranı ---------- */
function Connect({ onToken, busy, error }) {
  const [t, setT] = useState('');
  const [remember, setRemember] = useState(true);
  const newTokenUrl = `https://github.com/settings/personal-access-tokens/new?name=${encodeURIComponent('Portfolyo paneli')}&description=${encodeURIComponent('recep-portfolio içerik paneli')}`;
  return (
    <div className="pconnect">
      <LogoMark size={52} />
      <h1>İçerik paneli</h1>
      <p>Panel, sitenin içerik dosyasını doğrudan GitHub’daki <code>{REPO.owner}/{REPO.name}</code> deposuna kaydeder. Kaydettiğinizde site otomatik olarak yeniden yayınlanır (yaklaşık 1 dakika).</p>
      <ol className="psteps">
        <li><a href={newTokenUrl} target="_blank" rel="noopener noreferrer">GitHub’da yeni bir erişim anahtarı (fine-grained token) oluşturun <ExternalLink size={13} /></a>.</li>
        <li><b>Repository access</b> bölümünde yalnızca <code>{REPO.name}</code> deposunu seçin.</li>
        <li><b>Permissions</b> altında <b>Contents: Read and write</b> verin. Yayın durumunu görmek için isteğe bağlı <b>Actions: Read-only</b>.</li>
        <li>Oluşan anahtarı aşağıya yapıştırın.</li>
      </ol>
      <form onSubmit={e => { e.preventDefault(); if (t.trim()) onToken(t.trim(), remember); }}>
        <label className="pf"><span>Erişim anahtarı</span><input type="password" autoComplete="off" value={t} onChange={e => setT(e.target.value)} placeholder="github_pat_…" /></label>
        <label className="pcheck"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Bu cihazda hatırla (paylaşılan bilgisayarlarda işaretlemeyin)</label>
        {error && <p className="perr">{error}</p>}
        <button className="pbtn pbtn-primary" disabled={busy || !t.trim()}><KeyRound size={15} /> {busy ? 'Kontrol ediliyor…' : 'Bağlan'}</button>
      </form>
      <p className="muted">Anahtar yalnızca bu tarayıcıda saklanır; siteye ya da depoya hiçbir zaman yazılmaz.</p>
      <Link to="/" className="muted">← Siteye dön</Link>
    </div>
  );
}

/* ---------- ana bileşen ---------- */
export default function Panel() {
  const [token, setToken] = useState(() => { try { return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } });
  const [conn, setConn] = useState({ state: token ? 'checking' : 'none', error: '' });
  const [base, setBase] = useState(null);   // depodaki son içerik { content, sha }
  const [draft, setDraftState] = useState(null);
  const [tab, setTab] = useState('profil');
  const [pub, setPub] = useState({ state: 'idle', msg: '', commitUrl: '', runUrl: '' });

  useEffect(() => {
    document.title = 'Panel | Recep Öztürk';
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m);
    return () => m.remove();
  }, []);

  const setDraft = useCallback((v) => {
    setDraftState(v);
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(v)); } catch {}
  }, []);

  const connect = useCallback(async (t, remember = true) => {
    setConn({ state: 'checking', error: '' });
    try {
      const a = await checkAccess(t);
      if (!a.canPush) throw new Error('Bu anahtarın depoya yazma izni yok. “Contents: Read and write” izni verin.');
      const remote = await loadRemoteContent(t);
      try { (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, t); } catch {}
      setToken(t); setBase(remote);
      let saved = null; try { saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch {}
      if (saved && JSON.stringify(saved) !== JSON.stringify(remote.content) && confirm('Yayınlanmamış bir taslağınız var. Devam edilsin mi? (Hayır: yayındaki içerik yüklenir.)')) setDraftState(saved);
      else setDraft(remote.content);
      setConn({ state: 'ok', error: '' });
    } catch (err) {
      try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); } catch {}
      setToken(''); setConn({ state: 'none', error: err.message });
    }
  }, [setDraft]);

  useEffect(() => { if (token) connect(token); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const dirty = useMemo(() => base && draft && JSON.stringify(base.content) !== JSON.stringify(draft), [base, draft]);
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const disconnect = () => {
    if (dirty && !confirm('Yayınlanmamış değişiklikler var. Yine de çıkılsın mı? (Taslak bu tarayıcıda saklı kalır.)')) return;
    try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); } catch {}
    setToken(''); setBase(null); setDraftState(null); setConn({ state: 'none', error: '' });
  };

  const preview = () => { try { sessionStorage.setItem(PREVIEW_KEY, '1'); } catch {} window.open(`${BASE}?onizleme=1`, '_blank'); };

  const discard = () => { if (confirm('Tüm yayınlanmamış değişiklikler silinsin mi?')) setDraft(base.content); };

  const publish = async () => {
    const problems = [];
    if (!draft.profile.name?.trim()) problems.push('Ad soyad boş olamaz.');
    if (draft.projects.some(p => !p.title?.trim())) problems.push('Adı boş olan bir proje var.');
    if (problems.length) { setPub({ state: 'error', msg: problems.join(' '), commitUrl: '', runUrl: '' }); return; }
    setPub({ state: 'saving', msg: 'GitHub’a kaydediliyor…', commitUrl: '', runUrl: '' });
    try {
      const current = await getSha(token, REPO.contentPath);
      if (current && current !== base.sha && !confirm('Depodaki içerik siz düzenlerken başka bir yerden değişmiş. Sizin sürümünüz üzerine yazılsın mı?')) {
        setPub({ state: 'idle', msg: '', commitUrl: '', runUrl: '' }); return;
      }
      const next = { ...draft, updatedAt: new Date().toISOString() };
      const res = await saveContent(token, next, current, 'Panel: site içeriği güncellendi');
      setBase({ content: next, sha: res.sha }); setDraft(next);
      setPub({ state: 'deploying', msg: 'Kaydedildi. Site yeniden yayınlanıyor…', commitUrl: res.commitUrl, runUrl: '' });
      // Yayın işini birkaç dakika izle.
      const started = Date.now();
      const poll = async () => {
        const st = await deployStatus(token, res.commitSha);
        if (!st) { setPub(p => ({ ...p, state: 'done', msg: 'Kaydedildi. Site 1–2 dakika içinde güncellenir.' })); return; }
        if (st.status === 'completed') {
          setPub(p => ({ ...p, state: st.conclusion === 'success' ? 'done' : 'error', msg: st.conclusion === 'success' ? 'Yayında ✓ (tarayıcı önbelleği nedeniyle birkaç dakika sürebilir)' : 'Yayın işi başarısız oldu; ayrıntılar için bağlantıya bakın.', runUrl: st.url }));
          return;
        }
        setPub(p => ({ ...p, runUrl: st.url || p.runUrl }));
        if (Date.now() - started < 5 * 60 * 1000) setTimeout(poll, 6000);
        else setPub(p => ({ ...p, state: 'done', msg: 'Yayın sürüyor; birkaç dakika sonra siteyi kontrol edin.' }));
      };
      setTimeout(poll, 5000);
    } catch (err) { setPub({ state: 'error', msg: err.message, commitUrl: '', runUrl: '' }); }
  };

  if (conn.state !== 'ok') return <div className="panel-root"><Connect onToken={connect} busy={conn.state === 'checking'} error={conn.error} /></div>;
  if (!draft) return <div className="panel-root"><p className="mono">yükleniyor…</p></div>;

  const props = { d: draft, set: setDraft, token };
  return (
    <div className="panel-root">
      <header className="pbar">
        <LogoMark size={34} animated={false} />
        <div className="pbar-left">
          <strong>İçerik paneli</strong>
          <span className="mono muted"><Github size={13} /> {REPO.owner}/{REPO.name}</span>
        </div>
        <div className="pbar-right">
          {dirty ? <span className="pdirty">Yayınlanmamış değişiklik var</span> : <span className="muted">Güncel</span>}
          <button type="button" className="pbtn" onClick={preview}><Eye size={14} /> Önizle</button>
          {dirty && <button type="button" className="pbtn" onClick={discard}><RefreshCw size={14} /> Geri al</button>}
          <button type="button" className="pbtn pbtn-primary" disabled={!dirty || pub.state === 'saving'} onClick={publish}><Save size={14} /> Yayınla</button>
        </div>
      </header>
      {pub.msg && (
        <div className={`pnotice is-${pub.state}`} role="status">
          {pub.msg}
          {pub.commitUrl && <a href={pub.commitUrl} target="_blank" rel="noopener noreferrer">commit <ExternalLink size={12} /></a>}
          {pub.runUrl && <a href={pub.runUrl} target="_blank" rel="noopener noreferrer">yayın işi <ExternalLink size={12} /></a>}
          <button type="button" aria-label="Kapat" onClick={() => setPub({ state: 'idle', msg: '', commitUrl: '', runUrl: '' })}><X size={14} /></button>
        </div>
      )}
      <div className="playout">
        <nav className="ptabs" aria-label="Bölümler">
          {TABS.map(([id, l]) => <button key={id} type="button" className={tab === id ? 'is-on' : ''} onClick={() => setTab(id)}>{l}</button>)}
          <a href={BASE} target="_blank" rel="noopener noreferrer" className="ptab-link">Siteyi aç <ExternalLink size={13} /></a>
        </nav>
        <section className="pmain">
          <h2>{TABS.find(t => t[0] === tab)[1]}</h2>
          {tab === 'profil' && <ProfileTab {...props} />}
          {tab === 'istatistik' && <StatsTab {...props} />}
          {tab === 'beceri' && <SkillsTab {...props} />}
          {tab === 'deneyim' && <ExperienceTab {...props} />}
          {tab === 'egitim' && <EducationTab {...props} />}
          {tab === 'proje' && <ProjectsTab {...props} />}
          {tab === 'github' && <GitHubTab {...props} />}
          {tab === 'hesap' && (
            <div className="plist2">
              <p>Bağlı depo: <a href={`https://github.com/${REPO.owner}/${REPO.name}`} target="_blank" rel="noopener noreferrer">{REPO.owner}/{REPO.name} <ExternalLink size={12} /></a></p>
              <p>İçerik dosyası: <code>{REPO.contentPath}</code></p>
              <p><a href={`https://github.com/${REPO.owner}/${REPO.name}/actions`} target="_blank" rel="noopener noreferrer">Yayın geçmişi (GitHub Actions) <ExternalLink size={12} /></a></p>
              <button type="button" className="pbtn" onClick={disconnect}><LogOut size={14} /> Bağlantıyı kes</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
