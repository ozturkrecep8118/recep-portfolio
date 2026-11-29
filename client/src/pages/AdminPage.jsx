import React, { useEffect, useState } from 'react';
import { Lock, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { adminDeleteProject, adminGetProjects, adminLogin, adminMessages, adminSaveProject } from '../lib/api';

const empty = { title: '', type: 'Web Sitesi', year: new Date().getFullYear(), description: '', stack: 'React, Node.js', project_url: '', featured: 0 };

export default function AdminPage() {
  useSeo({ title: "Panel | Recep Öztürk", description: "Yönetim paneli." });
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [creds, setCreds] = useState({ username: 'recep', password: '' });
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');

  const load = async (t = token) => {
    if (!t) return;
    try {
      const [p, m] = await Promise.all([adminGetProjects(t), adminMessages(t)]);
      setProjects(p); setMessages(m);
    } catch { setStatus('API erişimi yok. Panel yerel server ile çalışır.'); }
  };
  useEffect(() => { load(); }, []);

  const login = async (e) => {
    e.preventDefault(); setStatus('');
    try {
      const data = await adminLogin(creds);
      localStorage.setItem('token', data.token); setToken(data.token); setStatus('Giriş başarılı.'); load(data.token);
    } catch (err) { setStatus(err.message); }
  };
  const save = async (e) => {
    e.preventDefault();
    try {
      await adminSaveProject({ ...form, stack: form.stack.split(',').map(s=>s.trim()).filter(Boolean) }, token);
      setForm(empty); setStatus('Proje kaydedildi.'); load();
    } catch (err) { setStatus(err.message); }
  };
  const remove = async (id) => { if (!confirm('Silinsin mi?')) return; await adminDeleteProject(id, token); load(); };
  const logout = () => { localStorage.removeItem('token'); setToken(''); setProjects([]); setMessages([]); };

  if (!token) {
    return (
      <div className="admin-page page-hero">
        <section className="wrap">
          <div className="panel panel-pad" style={{ maxWidth: 560, margin: '0 auto' }}>
            <span className="kicker">Yönetim</span>
            <h1 className="display-m" style={{ margin: '18px 0' }}>Panel girişi</h1>
            <p className="lead">Proje ve mesaj yönetimi. Bu alan yerel Express/MySQL sunucusu ile çalışır.</p>
            <form className="form" onSubmit={login} style={{ marginTop: 24 }}>
              <input className="input" value={creds.username} onChange={e=>setCreds({...creds, username:e.target.value})} placeholder="Kullanıcı adı" />
              <input className="input" type="password" value={creds.password} onChange={e=>setCreds({...creds, password:e.target.value})} placeholder="Şifre" />
              <button className="btn btn-ink" type="submit"><Lock size={16}/> Giriş Yap</button>
              {status && <small className="helper">{status}</small>}
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="admin-page page-hero">
      <section className="wrap">
        <div className="section-head">
          <div><span className="kicker">Yönetim</span><h2>Panel</h2></div>
          <button className="btn btn-ghost btn-sm" onClick={logout}><LogOut size={16}/> Çıkış</button>
        </div>
        {status && <small className="helper" style={{ display: 'block', marginBottom: 16 }}>{status}</small>}
        <div className="admin-grid">
          <div className="panel panel-pad">
            <h3 style={{ marginBottom: 16 }}><Plus size={16} style={{verticalAlign:'-2px'}}/> Proje Ekle / Düzenle</h3>
            <form className="form" onSubmit={save}>
              <input className="input" placeholder="Başlık" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
              <input className="input" placeholder="Tür" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} />
              <input className="input" placeholder="Yıl" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} />
              <input className="input" placeholder="Stack (virgülle)" value={form.stack} onChange={e=>setForm({...form,stack:e.target.value})} />
              <input className="input" placeholder="URL" value={form.project_url} onChange={e=>setForm({...form,project_url:e.target.value})} />
              <textarea className="input" rows="4" placeholder="Açıklama" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
              <button className="btn btn-ink" type="submit"><Save size={16}/> Kaydet</button>
            </form>
          </div>
          <div className="panel panel-pad">
            <h3 style={{ marginBottom: 16 }}>Projeler ({projects.length})</h3>
            <div className="list" style={{ maxHeight: 320, overflow: 'auto' }}>
              {projects.map(p => (
                <div key={p.id} className="list-item" style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                  <div><strong>{p.title}</strong><div className="muted" style={{fontSize:'.8rem'}}>{p.type} • {p.year}</div></div>
                  <div style={{display:'flex',gap:8}}>
                    <button className="btn btn-ghost btn-sm" style={{padding:'8px 10px'}} onClick={()=>setForm({id:p.id,title:p.title,type:p.type,year:p.year,description:p.description||'',stack:(p.stack||[]).join(', '),project_url:p.project_url||'',featured:p.featured?1:0})}>Düzenle</button>
                    <button className="btn btn-ghost btn-sm" style={{padding:'8px 10px'}} onClick={()=>remove(p.id)}><Trash2 size={14}/></button>
                  </div>
                </div>
              ))}
              {!projects.length && <div className="muted">Proje yok veya API erişilemiyor.</div>}
            </div>
            <h3 style={{ margin: '24px 0 16px' }}>Mesajlar ({messages.length})</h3>
            <div className="list" style={{ maxHeight: 240, overflow: 'auto' }}>
              {messages.map(m => (
                <div key={m.id} className="list-item"><strong>{m.full_name}</strong> <span className="muted">— {m.email || 'e-posta yok'}</span><div className="muted" style={{ marginTop: 6, fontSize:'.88rem' }}>{m.message}</div></div>
              ))}
              {!messages.length && <div className="muted">Mesaj yok.</div>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
