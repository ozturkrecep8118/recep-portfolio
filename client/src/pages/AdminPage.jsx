import React, { useState, useEffect } from 'react';
import { Lock, Plus, Trash2, LogIn, RefreshCw } from 'lucide-react';

export default function AdminPage(){
  const [token,setToken]=useState(localStorage.getItem('rp_token')||'');
  const [login,setLogin]=useState({username:'recep',password:''});
  const [projects,setProjects]=useState([]);
  const [messages,setMessages]=useState([]);
  const [form,setForm]=useState({title:'',url:'',year:'2026',type:'Kurumsal Web Sitesi',desc:'',stack:'HTML,CSS,JS,MySQL'});
  const [status,setStatus]=useState('');
  const authHeader = token?{Authorization:Bearer }:{};

  const load=async()=>{
    if(!token) return;
    try{
      const [p,m]=await Promise.all([
        fetch('/api/admin/projects',{headers:authHeader}).then(r=>r.json()),
        fetch('/api/admin/messages',{headers:authHeader}).then(r=>r.json())
      ]);
      if(Array.isArray(p)) setProjects(p); if(Array.isArray(m)) setMessages(m);
    }catch(e){ setStatus('Veriler alÄ±namadÄ±: '+e.message); }
  };
  useEffect(()=>{ load(); },[token]);

  const doLogin=async(e)=>{ e.preventDefault(); setStatus('GiriÅŸ yapÄ±lÄ±yor...');
    try{ const r=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(login)});
      const d=await r.json(); if(!r.ok) throw new Error(d.error||'Hata'); localStorage.setItem('rp_token',d.token); setToken(d.token); setStatus('GiriÅŸ baÅŸarÄ±lÄ±.');
    }catch(err){ setStatus(err.message); }
  };
  const addProject=async(e)=>{ e.preventDefault();
    const payload={title:form.title, active:1, sort_order:0, translations:{}, extra:{url:form.url,year:form.year,type:form.type,desc:form.desc,stack:form.stack.split(',').map(s=>s.trim()).filter(Boolean)}};
    const r=await fetch('/api/admin/projects',{method:'POST',headers:{'Content-Type':'application/json',...authHeader},body:JSON.stringify(payload)});
    if(r.ok){ setForm({title:'',url:'',year:'2026',type:'Kurumsal Web Sitesi',desc:'',stack:'HTML,CSS,JS,MySQL'}); load(); setStatus('Proje eklendi.'); }
    else setStatus('Proje eklenemedi.');
  };
  const del=async(id)=>{ await fetch(`/api/admin/projects/${id}`,{method:'DELETE',headers:authHeader}); load(); };

  if(!token) return <div className="page"><section className="panel glass" style={{maxWidth:560,margin:'0 auto'}}>
    <div className="eyebrow"><Lock size={14}/> Panel GiriÅŸi</div>
    <h1>YÃ¶netim Paneli</h1>
    <p className="muted">Mevcut panel altyapÄ±sÄ±na baÄŸlÄ± Recep veritabanÄ± ile proje ve mesaj yÃ¶netimi. VarsayÄ±lan kullanÄ±cÄ±: <code>recep</code> / ÅŸifre: <code>Recep123!</code></p>
    <form className="form" onSubmit={doLogin}>
      <input className="input" value={login.username} onChange={e=>setLogin({...login,username:e.target.value})} placeholder="KullanÄ±cÄ± adÄ±"/>
      <input className="input" type="password" value={login.password} onChange={e=>setLogin({...login,password:e.target.value})} placeholder="Åifre"/>
      <button className="btn primary" type="submit"><LogIn size={15}/> GiriÅŸ Yap</button>
      {status && <div className="muted">{status}</div>}
    </form>
  </section></div>;

  return <div className="page">
    <section className="panel glass">
      <div className="section-title"><div><div className="eyebrow">MySQL Panel</div><h1>Ä°Ã§erik YÃ¶netimi</h1></div><div style={{display:'flex',gap:8}}><button className="btn" onClick={load}><RefreshCw size={15}/> Yenile</button><button className="btn" onClick={()=>{localStorage.removeItem('rp_token');setToken('');}}>Ã‡Ä±kÄ±ÅŸ</button></div></div>
      <p className="muted">Bu panel, mevcut panel ÅŸablonundan alÄ±nan altyapÄ± mantÄ±ÄŸÄ±nÄ± Recep veritabanÄ±na baÄŸlar; proje ekleme/silme ve iletiÅŸim mesajlarÄ±nÄ± gÃ¶rÃ¼ntÃ¼leme saÄŸlar.</p>
    </section>
    <section className="admin-grid">
      <div className="panel glass">
        <h2><Plus size={18}/> Yeni Proje</h2>
        <form className="form" onSubmit={addProject}>
          <input className="input" placeholder="Proje adÄ±" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/>
          <input className="input" placeholder="URL" value={form.url} onChange={e=>setForm({...form,url:e.target.value})}/>
          <input className="input" placeholder="YÄ±l" value={form.year} onChange={e=>setForm({...form,year:e.target.value})}/>
          <input className="input" placeholder="TÃ¼r" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}/>
          <input className="input" placeholder="Stack (virgÃ¼lle)" value={form.stack} onChange={e=>setForm({...form,stack:e.target.value})}/>
          <textarea className="input" rows="4" placeholder="AÃ§Ä±klama" value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})}/>
          <button className="btn primary" type="submit">Ekle</button>
        </form>
        {status && <p className="muted">{status}</p>}
      </div>
      <div className="panel glass">
        <h2>Projeler</h2>
        <div className="list">
          {projects.map(p=> (
            <div key={p.id} className="list-item" style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'center'}}>
              <div><strong>{p.title}</strong><div className="muted" style={{fontSize:'.85rem'}}>{p.extra?.url||'URL yok'}</div></div>
              <button className="btn" onClick={()=>del(p.id)}><Trash2 size={15}/></button>
            </div>
          ))}
          {!projects.length && <div className="muted">HenÃ¼z DB projesi yok. Ã–ne Ã§Ä±kan projeler statik olarak gÃ¶rÃ¼nmeye devam eder.</div>}
        </div>
        <h2 style={{marginTop:24}}>Ä°letiÅŸim MesajlarÄ±</h2>
        <div className="list">
          {messages.map(m=>(
            <div key={m.id} className="list-item"><strong>{m.full_name}</strong> <span className="muted">â€” {m.email||'e-posta yok'}</span><div className="muted" style={{marginTop:6}}>{m.message}</div></div>
          ))}
          {!messages.length && <div className="muted">HenÃ¼z mesaj yok.</div>}
        </div>
      </div>
    </section>
  </div>;
}
