import React, { useState } from 'react';
import { Play, Wand2, Bot, RotateCcw } from 'lucide-react';
import { aiKnowledge } from '../data/profile';

const defaultCode = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body{font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:linear-gradient(135deg,#0f172a,#1e293b);color:white}
  .card{padding:32px;border-radius:20px;background:rgba(255,255,255,.08);backdrop-filter:blur(10px);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.3)}
  h1{margin:0 0 8px} p{opacity:.85}
  button{padding:12px 18px;border:0;border-radius:12px;background:#7cffb2;color:#062016;font-weight:700;cursor:pointer;font-size:16px}
  button:hover{transform:scale(1.03)}
</style>
</head>
<body>
  <div class="card">
    <h1>Merhaba Recep!</h1>
    <p>Bu canlı editörde kodun anında çalışır.</p>
    <button onclick="count++;out.textContent=count">Tıkla: <span id="out">0</span></button>
  </div>
  <script>let count=0;</script>
</body>
</html>`;

function localAI(question) {
  const q = question.toLowerCase();
  const rules = [
    { k: ['kim', 'recep', 'kimsin'], a: 'Recep Öztürk; Düzce merkezli Bilgisayar Mühendisi ve full-stack web geliştiricidir. Kurumsal web projeleri geliştirip canlıya alır.' },
    { k: ['iletişim', 'mail', 'telefon', 'ulaş'], a: 'Recep ile ozturkrecep8118@gmail.com adresinden veya 0534 520 69 39 numarasından iletişime geçebilirsiniz. İletişim sayfasındaki formu da kullanabilirsiniz.' },
    { k: ['yetenek', 'teknoloji', 'stack', 'bildi'], a: 'Öne çıkan teknolojiler: HTML, CSS, JavaScript, Classic ASP, MySQL. Ayrıca Python, C#, Swift, C ve tasarım araçlarında deneyimi vardır.' },
    { k: ['proje', 'çalışma', 'portfolyo'], a: 'Öne çıkan projeler: Çabuk Tedarik, Esmak Makine, Pekintaş, TM Turkey, Aluform Pekintaş, Kefeli Sanat, Sofort Küche, Pronom ve Recep Sivrikaya Orman Ürünleri.' },
    { k: ['eğitim', 'üniversite', 'gno'], a: 'Düzce Üniversitesi Bilgisayar Mühendisliği mezunu (2020-2024), GNO: 3.52/4.00.' },
    { k: ['deneyim', 'serbay'], a: 'Serbay Interactive’te 2024-2026 arasında Bilgisayar Mühendisi olarak görev aldı; ön yüz, arka uç, veritabanı ve canlıya alma süreçlerini yönetti.' },
  ];
  for (const r of rules) if (r.k.some((x) => q.includes(x))) return r.a;
  if (q.includes('merhaba') || q.includes('selam')) return 'Merhaba! Recep Öztürk hakkında projeler, deneyim, yetenekler veya iletişim bilgisi sorabilirsin.';
  return 'Recep Öztürk; web geliştirme, MySQL, Classic ASP ve modern frontend konularında deneyimli bir bilgisayar mühendisidir. Daha spesifik bir soru sorabilirsin.';
}

export default function PlaygroundPage() {
  const [code, setCode] = useState(defaultCode);
  const [src, setSrc] = useState(defaultCode);
  const [question, setQuestion] = useState('Recep hangi teknolojilerle çalışıyor?');
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Merhaba! Ben Recep’in site asistanıyım. Kod çalıştırabilir veya Recep hakkında soru sorabilirsin.' }]);

  const run = () => setSrc(code);
  const reset = () => { setCode(defaultCode); setSrc(defaultCode); };
  const ask = () => {
    const q = question.trim();
    if (!q) return;
    const a = localAI(q);
    setMessages((m) => [...m, { role: 'user', text: q }, { role: 'bot', text: a }]);
    setQuestion('');
  };

  return (
    <div className="page">
      <section className="panel glass">
        <div className="eyebrow"><Wand2 size={14} /> Etkileşimli Laboratuvar</div>
        <h1>Kod yaz, çalıştır, <span className="gradient-text">AI’ya sor.</span></h1>
        <p className="lead">Bu sayfa siteyi statik bir portfolyodan çıkarır: ziyaretçi canlı HTML/CSS/JS dener, asistan Recep hakkında yanıt verir.</p>
      </section>

      <section className="playground">
        <div className="editor">
          <div className="editor-head">
            <span>Canlı Editör (HTML/CSS/JS)</span>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" onClick={reset}><RotateCcw size={14}/> Sıfırla</button>
              <button className="btn primary" onClick={run}><Play size={14} /> Çalıştır</button>
            </div>
          </div>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck="false" />
        </div>
        <div className="preview">
          <div className="preview-head"><span>Önizleme</span><span>Sandbox</span></div>
          <iframe title="preview" sandbox="allow-scripts allow-modals" srcDoc={src} />
        </div>
      </section>

      <section className="panel glass ai-box">
        <div className="section-title">
          <h2><Bot size={22} /> Recep AI Asistan</h2>
          <p>CV ve proje bilgilerine dayalı yerleşik asistan. Hızlı soru-cevap için idealdir.</p>
        </div>
        <div className="ai-log">
          {messages.map((m, i) => <div key={i} className={`msg ${m.role}`}>{m.text}</div>)}
        </div>
        <div className="ai-row">
          <input className="input" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Recep hakkında soru sor..." onKeyDown={(e) => e.key === 'Enter' && ask()} />
          <button className="btn primary" onClick={ask}>Gönder</button>
        </div>
        <small className="helper">Bilgi kaynağı: CV, proje listesi ve site içeriği.</small>
      </section>
    </div>
  );
}
