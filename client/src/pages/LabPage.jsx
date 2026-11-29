import React, { useEffect, useRef, useState } from 'react';
import { Play, RefreshCw, Send, Pause, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal } from '../components/motion';
import { profile, featuredProjects } from '../data/profile';
import { pageSeo, areas, now } from '../data/site';
import { SignatureMaker } from '../components/Identity';
import { notes } from '../data/notes';

const defaultCode = `<style>
  body { font-family: system-ui; background: #F4F0E8; color: #17140F;
         display: grid; place-items: center; height: 100vh; margin: 0; }
  .card { padding: 40px; border: 2px solid #17140F; background: #FFC22E;
          box-shadow: 8px 8px 0 #17140F; text-align: center; }
  h1 { margin: 0 0 8px; font-size: 2.6rem; letter-spacing: -0.04em; }
  button { margin-top: 18px; padding: 12px 24px; border: 0; border-radius: 99px;
           background: #FF4F2B; color: #fff; font-weight: 700; cursor: pointer; }
</style>
<div class="card">
  <h1>Merhaba!</h1>
  <p>Recep’in laboratuvarında canlı kod yazıyorsun.</p>
  <button onclick="this.textContent='Harika! ✺'">Tıkla</button>
</div>`;

function answer(question) {
  const q = question.toLocaleLowerCase('tr');
  if (q.includes('kim') || q.includes('recep')) return `${profile.name}, ${profile.location} merkezli bir ${profile.title}. ${profile.summary}`;
  if (q.includes('uzman') || q.includes('ne yap') || q.includes('hizmet')) return `Uzmanlık alanlarım: ${areas.map(a => a.name).join(', ')}. Uzmanlık sayfasında her birinin çalışan bir demosu var.`;
  if (q.includes('not') || q.includes('blog') || q.includes('yazı')) return `Son notlarım: ${notes.slice(0, 3).map(n => n.title).join(' · ')}.`;
  if (q.includes('müsait') || q.includes('açık') || q.includes('şu an')) return `${now.status}. Şu an ${now.building.toLocaleLowerCase('tr')} üzerinde çalışıyorum.`;
  if (q.includes('yetenek') || q.includes('stack') || q.includes('teknoloji')) return `Öne çıkan yetkinlikler: ${profile.skills.map(s => s.name).join(', ')}.`;
  if (q.includes('proje')) return `${featuredProjects.length}+ canlı proje var. Örnekler: ${featuredProjects.slice(0, 6).map(p => p.title).join(', ')}. Projeler sayfasında sektöre göre filtreleyebilirsin.`;
  if (q.includes('iletişim') || q.includes('mail') || q.includes('telefon') || q.includes('ulaş')) return `E-posta: ${profile.email} · Telefon: ${profile.phone}`;
  if (q.includes('deneyim') || q.includes('iş')) return profile.experience.map(e => `${e.role} @ ${e.company} (${e.period})`).join(' · ');
  if (q.includes('eğitim') || q.includes('üniversite') || q.includes('okul')) return profile.education.map(e => `${e.school} — ${e.degree} (${e.period}, ${e.detail})`).join(' · ');
  if (q.includes('fiyat') || q.includes('ücret') || q.includes('kaç para')) return 'Fiyat işin kapsamına göre değişir. İletişim sayfasından kısaca anlatırsan birlikte netleştiririz.';
  return 'Deneyimim, projelerim, uzmanlık alanlarım, notlarım, eğitimim ya da iletişim hakkında sorabilirsin.';
}

const N = 18;
const rnd = (snake) => { let f; do { f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; } while (snake.some(s => s.x === f.x && s.y === f.y)); return f; };
function Snake() {
  const cv = useRef(null);
  const st = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => { try { return +localStorage.getItem('ro-snake-best') || 0; } catch { return 0; } });
  const [run, setRun] = useState(false);
  const [over, setOver] = useState(false);
  const init = () => { const s = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }]; st.current = { s, d: { x: 1, y: 0 }, nd: { x: 1, y: 0 }, f: rnd(s) }; };
  if (!st.current) init();
  const reset = () => { init(); setScore(0); setOver(false); };
  const turn = (x, y) => { if (over) reset(); const g = st.current; if (g.d.x === -x && g.d.y === -y) return; g.nd = { x, y }; if (!run) setRun(true); };

  useEffect(() => {
    const onKey = (e) => {
      const m = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] }[e.key.toLowerCase()];
      if (m && cv.current && document.activeElement?.closest?.('.snake')) { e.preventDefault(); turn(...m); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });
  useEffect(() => {
    const draw = () => {
      const c = cv.current; if (!c) return; const ctx = c.getContext('2d'); const S = c.width / N; const g = st.current;
      ctx.fillStyle = '#FFFDF8'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = 'rgba(23,20,15,.06)'; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if ((i + j) % 2) ctx.fillRect(i * S, j * S, S, S);
      ctx.fillStyle = '#FF4F2B'; ctx.beginPath(); ctx.arc(g.f.x * S + S / 2, g.f.y * S + S / 2, S * .36, 0, Math.PI * 2); ctx.fill();
      g.s.forEach((p, i) => { ctx.fillStyle = i === 0 ? '#17140F' : (i % 2 ? '#2B45F5' : '#3D58FF'); ctx.fillRect(p.x * S + 1, p.y * S + 1, S - 2, S - 2); });
    };
    draw();
    if (!run) return;
    const t = setInterval(() => {
      const g = st.current; g.d = g.nd;
      const h = { x: g.s[0].x + g.d.x, y: g.s[0].y + g.d.y };
      if (h.x < 0 || h.y < 0 || h.x >= N || h.y >= N || g.s.some(p => p.x === h.x && p.y === h.y)) {
        setRun(false); setOver(true);
        setBest(b => { const nb = Math.max(b, (g.s.length - 3) * 10); try { localStorage.setItem('ro-snake-best', nb); } catch {} return nb; });
        return;
      }
      g.s.unshift(h);
      if (h.x === g.f.x && h.y === g.f.y) { g.f = rnd(g.s); setScore((g.s.length - 3) * 10); } else g.s.pop();
      draw();
    }, 110);
    return () => clearInterval(t);
  }, [run]);

  return (
    <div className="snake" tabIndex={0} aria-label="Yılan oyunu. Ok tuşları veya WASD ile yönlendirin.">
      <canvas ref={cv} width="540" height="540" />
      <div className="snake-side">
        <div className="snake-score"><span>Skor</span><b>{score}</b><span>En iyi</span><b>{best}</b></div>
        <p className="muted">{over ? 'Duvara ya da kendine çarptın. Tekrar?' : run ? 'Kırmızıyı yakala.' : 'Başlamak için bir yön tuşuna bas ya da butonları kullan.'}</p>
        <div className="snake-btns">
          <button type="button" className="btn btn-ink btn-sm" onClick={() => { if (over) reset(); setRun(r => !r); }}>{run ? <><Pause size={15} /> Duraklat</> : <><Play size={15} /> {over ? 'Yeniden' : 'Başla'}</>}</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setRun(false); reset(); }}><RotateCcw size={15} /> Sıfırla</button>
        </div>
        <div className="dpad" aria-label="Yön tuşları">
          <button type="button" onClick={() => turn(0, -1)} aria-label="Yukarı"><ArrowUp size={18} /></button>
          <button type="button" onClick={() => turn(-1, 0)} aria-label="Sol"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => turn(1, 0)} aria-label="Sağ"><ArrowRight size={18} /></button>
          <button type="button" onClick={() => turn(0, 1)} aria-label="Aşağı"><ArrowDown size={18} /></button>
        </div>
      </div>
    </div>
  );
}

export default function LabPage() {
  useSeo({ ...pageSeo['/laboratuvar'], path: '/laboratuvar' });
  const [code, setCode] = useState(defaultCode);
  const [src, setSrc] = useState(defaultCode);
  const [msgs, setMsgs] = useState([{ role: 'bot', text: 'Merhaba! Ben bu sitenin küçük asistanıyım. Recep’in projeleri, uzmanlık alanları ya da notları hakkında bir şey sor.' }]);
  const [input, setInput] = useState('');
  const logRef = useRef(null);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs]);
  const send = (e) => { e.preventDefault(); const q = input.trim(); if (!q) return; setMsgs(m => [...m, { role: 'user', text: q }, { role: 'bot', text: answer(q) }]); setInput(''); };

  return (
    <div className="labpage">
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Laboratuvar</span>
          <SplitLines as="h1" immediate delay={.3} className="display-xl" lines={['Kurcalamak', 'serbest.']} />
          <p className="lead" style={{ marginTop: 28 }}>Aklıma gelen küçük fikirleri denediğim yer. Uzmanlık alanlarıma ait demolar için Uzmanlık sayfasına bak.</p>
        </div>
      </section>

      <section className="section-tight lp-sec" id="imza">
        <div className="wrap">
          <div className="sec-head"><div><div className="sec-index"><b>01</b><span>Dijital imza</span></div><SplitLines className="display-m" lines={['Adından', 'bir imza üret.']} /></div><p className="lead">Sitemin kimliği adımdan üretilen bir desen. Aynı algoritma senin adın için de çalışıyor — üret, döndür, indir.</p></div>
          <SignatureMaker />
        </div>
      </section>

      <section className="section-tight lp-sec">
        <div className="wrap">
          <div className="sec-index"><b>02</b><span>Canlı kod</span></div>
          <div className="code-lab">
            <div className="cl-editor">
              <div className="cl-bar"><span className="mono">index.html</span><div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setCode(defaultCode); setSrc(defaultCode); }}><RefreshCw size={14} /> Sıfırla</button>
                <button type="button" className="btn btn-ink btn-sm" onClick={() => setSrc(code)}><Play size={14} /> Çalıştır</button>
              </div></div>
              <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck="false" aria-label="HTML kod editörü"
                onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') setSrc(code); }} />
              <small className="cl-hint mono">Ctrl + Enter ile çalıştır</small>
            </div>
            <div className="cl-preview"><div className="cl-bar"><span className="mono">Önizleme</span></div><iframe title="Kod önizleme" sandbox="allow-scripts" srcDoc={src} /></div>
          </div>
        </div>
      </section>

      <section className="section-tight lp-sec">
        <div className="wrap lp-two">
          <Reveal className="ai-box">
            <div className="sec-index"><b>03</b><span>Portfolyo asistanı</span></div>
            <h2 className="display-s">Bana sor.</h2>
            <div className="ai-log" ref={logRef} aria-live="polite">{msgs.map((m, i) => <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>)}</div>
            <div className="ai-sugs">{['Ne yapıyorsun?', 'Kaç proje var?', 'Son notlar?', 'Şu an müsait misin?'].map(s => <button type="button" key={s} className="chip" onClick={() => setMsgs(m => [...m, { role: 'user', text: s }, { role: 'bot', text: answer(s) }])}>{s}</button>)}</div>
            <form className="ai-form" onSubmit={send}><input className="input" value={input} onChange={e => setInput(e.target.value)} placeholder="Sorunu yaz…" aria-label="Asistana soru" /><button type="submit" className="btn btn-ink btn-sm" aria-label="Gönder"><Send size={15} /></button></form>
          </Reveal>
          <div id="oyun">
            <div className="sec-index"><b>04</b><span>Kısa mola</span></div>
            <h2 className="display-s">Yılan.</h2>
            <Snake />
          </div>
        </div>
      </section>
    </div>
  );
}
