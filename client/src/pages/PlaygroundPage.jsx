import React, { useMemo, useState } from 'react';
import { Bot, Play, RefreshCw, Send, Wand2 } from 'lucide-react';
import { profile } from '../data/profile';

const defaultCode = `<style>
  body { font-family: system-ui; background: #0B0C0F; color: #f3f5f7; display:grid; place-items:center; height:100vh; margin:0; }
  .card { padding: 40px; border-radius: 24px; background: #151821; border:1px solid rgba(255,255,255,.08); text-align:center; }
  h1 { color: #D5FF5F; margin:0 0 8px; font-size: 2.5rem; letter-spacing:-0.03em; }
  button { margin-top:20px; padding:12px 24px; border:0; border-radius:12px; background:#D5FF5F; color:#0B0C0F; font-weight:700; cursor:pointer; }
</style>
<div class="card">
  <h1>Merhaba!</h1>
  <p>Recep'in laboratuvarında canlı kod yazıyorsun.</p>
  <button onclick="this.textContent='Harika!'">Tıkla</button>
</div>`;

function answer(question) {
  const q = question.toLowerCase();
  if (q.includes('kim') || q.includes('recep')) return `Recep Öztürk, ${profile.location} merkezli bir ${profile.title}. ${profile.summary}`;
  if (q.includes('yetenek') || q.includes('stack') || q.includes('teknoloji')) return `Öne çıkan yetenekler: ${profile.skills.map(s => s.name).join(', ')}.`;
  if (q.includes('proje')) return `Öne çıkan projeler: ${profile.featured.map(p => p.title).join(', ')}. Projeler sayfasında ${profile.stats[1].value}+ proje var.`;
  if (q.includes('iletişim') || q.includes('mail') || q.includes('telefon')) return `E-posta: ${profile.email} | Telefon: ${profile.phone} | GitHub: ${profile.github}`;
  if (q.includes('deneyim') || q.includes('iş')) return profile.experience.map(e => `${e.role} @ ${e.company} (${e.period})`).join(' | ');
  if (q.includes('eğitim') || q.includes('üniversite')) return profile.education.map(e => `${e.school} - ${e.degree} (${e.period})`).join(' | ');
  return 'Bana Recep\'in deneyimi, projeleri, yetenekleri, eğitimi veya iletişim bilgileri hakkında soru sorabilirsin.';
}

export default function PlaygroundPage() {
  const [code, setCode] = useState(defaultCode);
  const [src, setSrc] = useState(defaultCode);
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Merhaba! Ben Recep AI. Deneyimler, projeler veya yetenekler hakkında soru sorabilirsin.' }]);
  const [input, setInput] = useState('');
  const title = useMemo(() => `Canlı Önizleme • ${new Date().toLocaleTimeString('tr-TR')}`, [src]);

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input.trim();
    setMessages((m) => [...m, { role: 'user', text: q }, { role: 'bot', text: answer(q) }]);
    setInput('');
  };

  return (
    <div className="page">
      <section className="section">
        <div className="eyebrow">Laboratuvar</div>
        <div className="section-head">
          <div><h1>Canlı kod,<br/><span className="gradient-text">canlı fikir.</span></h1></div>
          <p>HTML, CSS ve JavaScript yaz; sonucu anında gör. Hızlı denemeler için ideal.</p>
        </div>
        <div className="playground">
          <div className="editor">
            <div className="editor-head">
              <span>Editor</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn" style={{ padding: '8px 12px', fontSize: '.78rem' }} onClick={() => setCode(defaultCode)}><RefreshCw size={14}/> Sıfırla</button>
                <button className="btn primary" style={{ padding: '8px 12px', fontSize: '.78rem' }} onClick={() => setSrc(code)}><Play size={14}/> Çalıştır</button>
              </div>
            </div>
            <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck="false" />
          </div>
          <div className="preview">
            <div className="preview-head"><span>{title}</span><Wand2 size={14}/></div>
            <iframe title="preview" sandbox="allow-scripts" srcDoc={src} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div><div className="eyebrow">AI Asistan</div><h2>Recep AI</h2></div>
          <p>Portfolyo verilerine dayalı yerel asistan. Deneyim, projeler ve yetenekler hakkında sor.</p>
        </div>
        <div className="panel panel-pad ai-box">
          <div className="ai-log">
            {messages.map((m, i) => <div key={i} className={`msg ${m.role}`}>{m.role === 'bot' ? <><Bot size={14} style={{ display:'inline', marginRight:6, verticalAlign:'-2px' }}/>{m.text}</> : m.text}</div>)}
          </div>
          <form className="ai-row" onSubmit={send}>
            <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Recep'in hangi projesini merak ediyorsun?" />
            <button className="btn primary" type="submit"><Send size={16}/></button>
          </form>
        </div>
      </section>
    </div>
  );
}
