import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Palette, Bug, RotateCcw, ArrowRight, Trophy, Save, Check, X } from 'lucide-react';
import { useContent } from '../lib/content';
import { useSeo } from '../lib/util';
import { restoreSavedAccent, setAccent, setHue, getAccent } from '../lib/accent';
import { toast } from '../lib/toast';
import { fx } from '../components/Effects';
import { ThemeCode } from '../components/ThemeCode';

/* =============== 1) Hız yarışı =============== */
const SNIPPETS = [
  { lang: 'JavaScript', code: `const projeler = await fetch('/api/projeler');\nconst liste = await projeler.json();\nconsole.log(liste.length + ' proje hazır');` },
  { lang: 'HTML', code: `<nav class="menu">\n  <a href="/projeler">Projeler</a>\n  <a href="/iletisim">İletişim</a>\n</nav>` },
  { lang: 'CSS', code: `.kart {\n  display: grid;\n  gap: 16px;\n  border-radius: 12px;\n}` },
  { lang: 'SQL', code: `SELECT ad, fiyat FROM urunler\nWHERE kategori_id = 5\nORDER BY fiyat DESC;` },
  { lang: 'Classic ASP', code: `<%\nDim rs\nSet rs = conn.Execute("SELECT * FROM haberler")\nDo While Not rs.EOF\n  Response.Write rs("baslik")\n  rs.MoveNext\nLoop\n%>` },
  { lang: 'Python', code: `def selamla(ad):\n    return f"Merhaba, {ad}!"\n\nprint(selamla("dünya"))` },
];
const BEST_KEY = 'ro-typing-best';

function TypingRace() {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * SNIPPETS.length));
  const snip = SNIPPETS[idx];
  const text = snip.code;
  const [typed, setTyped] = useState('');
  const [errors, setErrors] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [start, setStart] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [best, setBest] = useState(() => { try { return +localStorage.getItem(BEST_KEY) || 0; } catch { return 0; } });
  const [saved, setSaved] = useState(false);
  const input = useRef(null);
  const board = useRef(null);
  const baseHue = useRef(Math.random() * 360);
  const done = typed.length === text.length;

  useEffect(() => { if (!start || done) return; const t = setInterval(() => setNow(Date.now()), 200); return () => clearInterval(t); }, [start, done]);
  useEffect(() => () => restoreSavedAccent(), []);

  const elapsed = start ? ((done ? now : Date.now()) - start) / 1000 : 0;
  const wpm = elapsed > 0 ? Math.round((typed.length / 5) / (elapsed / 60)) : 0;
  const acc = typed.length + errors > 0 ? Math.round((typed.length / (typed.length + errors)) * 100) : 100;
  const progress = typed.length / text.length;

  const finish = useCallback((finalWpm) => {
    setNow(Date.now());
    fx('confetti');
    if (finalWpm > best) { setBest(finalWpm); try { localStorage.setItem(BEST_KEY, String(finalWpm)); } catch {} toast(`Yeni rekor: ${finalWpm} WPM!`); }
  }, [best]);

  // Hızlı yazımda durum gecikmesin diye güncel değerler ref'te tutulur.
  const live = useRef({ typed: '', combo: 0, start: null });
  live.current.typed = typed;

  const typeChar = (raw) => {
    const L = live.current;
    if (L.typed.length >= text.length) return;
    if (!L.start) { L.start = Date.now(); setStart(L.start); }
    const expected = text[L.typed.length];
    const ch = raw === '\t' && expected === ' ' ? ' ' : raw;
    if (ch === expected) {
      let next = L.typed + ch;
      // Satır başındaki girintiyi otomatik atla.
      if (ch === '\n') while (text[next.length] === ' ') next += ' ';
      L.typed = next; setTyped(next);
      L.combo += 1; const c = L.combo; setCombo(c); setMaxCombo(m => Math.max(m, c));
      // Doğru yazdıkça sitenin rengi döner; seri arttıkça daha hızlı.
      setHue(baseHue.current + next.length * (3 + Math.min(c, 40) / 8));
      if (c % 25 === 0) toast(`${c} karakterlik seri! 🔥`);
      if (next.length === text.length) {
        const secs = (Date.now() - L.start) / 1000;
        finish(Math.round((next.length / 5) / (Math.max(secs, 1) / 60)));
      }
    } else {
      L.combo = 0; setErrors(n => n + 1); setCombo(0);
      // Hata: ekranı sars ve kırmızı parlat (odağı kaybetmeden animasyonu yeniden başlat).
      const el = board.current; if (el) { el.classList.remove('is-err'); void el.offsetWidth; el.classList.add('is-err'); }
    }
  };

  const onKey = (e) => {
    if (done) return;
    if (e.key === 'Backspace') { e.preventDefault(); live.current.typed = live.current.typed.slice(0, -1); setTyped(live.current.typed); return; }
    const ch = e.key === 'Enter' ? '\n' : e.key === 'Tab' ? '\t' : e.key.length === 1 ? e.key : null;
    if (ch == null) return; // mobil klavyeler: onChange ile işlenir
    e.preventDefault();
    typeChar(ch);
  };
  const onInput = (e) => { [...e.target.value].forEach(typeChar); e.target.value = ''; };

  const reset = (nextIdx = idx) => {
    live.current = { typed: '', combo: 0, start: null };
    setIdx(nextIdx); setTyped(''); setErrors(0); setCombo(0); setMaxCombo(0); setStart(null); setSaved(false);
    baseHue.current = Math.random() * 360;
    restoreSavedAccent();
    setTimeout(() => input.current?.focus(), 0);
  };

  const lines = useMemo(() => {
    // Her karakteri durumuna göre işaretle; satırlara böl.
    const out = [[]];
    [...text].forEach((ch, i) => {
      const state = i < typed.length ? 'ok' : i === typed.length ? 'cur' : 'todo';
      if (ch === '\n') { out[out.length - 1].push({ ch: '↵', i, state, nl: true }); out.push([]); }
      else out[out.length - 1].push({ ch, i, state });
    });
    return out;
  }, [text, typed]);

  return (
    <div className="race">
      <div className="race-top">
        <div className="race-langs" role="group" aria-label="Dil seç">
          {SNIPPETS.map((s, i) => <button key={s.lang} type="button" className={`chip ${i === idx ? 'is-on' : ''}`} onClick={() => reset(i)}>{s.lang}</button>)}
        </div>
        <div className="race-stats mono" aria-live="polite">
          <span><b>{wpm}</b> WPM</span><span><b>{acc}%</b> doğruluk</span><span><b>{combo}</b> seri</span><span><Trophy size={13} /> <b>{best}</b> rekor</span>
        </div>
      </div>
      <div ref={board} className={`race-board ${done ? 'is-done' : ''}`} onClick={() => input.current?.focus()}>
        <div className="race-progress" style={{ transform: `scaleX(${progress})` }} />
        <pre className="race-code mono" aria-hidden="true">
          {lines.map((ln, li) => <div key={li} className="race-line">{ln.map(c => <span key={c.i} className={`rc rc-${c.state} ${c.nl ? 'rc-nl' : ''}`}>{c.ch === ' ' ? ' ' : c.ch}</span>)}</div>)}
        </pre>
        <textarea ref={input} className="race-input" onKeyDown={onKey} onChange={onInput} defaultValue="" aria-label={`Bu kodu yazın: ${text}`} autoCapitalize="off" autoComplete="off" spellCheck="false" />
        {!start && !done && <div className="race-start mono">Başlamak için tıkla ve yazmaya başla ⌨️</div>}
      </div>
      {done && (
        <div className="race-result">
          <div><strong>{wpm}</strong><span>WPM</span></div>
          <div><strong>{acc}%</strong><span>doğruluk</span></div>
          <div><strong>{maxCombo}</strong><span>en uzun seri</span></div>
          <div><strong>{elapsed.toFixed(1)}s</strong><span>süre</span></div>
          <div className="race-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => reset((idx + 1) % SNIPPETS.length)}>Sonraki <ArrowRight size={14} /></button>
            <button type="button" className="btn btn-sm" onClick={() => reset(idx)}><RotateCcw size={14} /> Tekrar</button>
            <button type="button" className="btn btn-sm" disabled={saved} onClick={() => { setAccent({ ...getAccent() }, { persist: true }); setSaved(true); toast('Bu renk saklandı'); }}><Save size={14} /> {saved ? 'Saklandı' : 'Bu rengi sakla'}</button>
          </div>
        </div>
      )}
      <p className="muted race-note">İpucu: Her doğru tuşta sitenin rengi döner, seri uzadıkça daha hızlı döner. Hata yaparsan ekran sarsılır. Girintiler kendiliğinden atlanır.</p>
    </div>
  );
}

/* =============== 3) Bug avı =============== */
const BUGS = [
  { lang: 'JavaScript', lines: ['const yas = 20;', 'if (yas = 18) {', "  console.log('Tam 18!');", '}'], bug: 1, why: 'Atama (=) yerine karşılaştırma (===) olmalı; bu hâliyle koşul hep doğru olur ve yas değişir.' },
  { lang: 'SQL', lines: ['-- 5 numaralı kategoriye %10 zam', 'UPDATE urunler', 'SET fiyat = fiyat * 1.10;', 'WHERE kategori_id = 5;'], bug: 2, why: 'SET satırındaki noktalı virgül sorguyu bitirir: WHERE çalışmaz ve TÜM ürünlere zam yapılır.' },
  { lang: 'HTML', lines: ['<a href="/">', '  <img src="logo.png">', '</a>'], bug: 1, why: 'Görselde alt metni yok; ekran okuyucular bağlantının nereye gittiğini söyleyemez. alt="Ana sayfa" eklenmeli.' },
  { lang: 'CSS', lines: ['.kart {', '  display: flex;', '  justify-content: center', '  align-items: center;', '}'], bug: 2, why: 'Noktalı virgül eksik; tarayıcı bu satırı ve sonraki align-items kuralını birlikte geçersiz sayar.' },
  { lang: 'JavaScript', lines: ['async function urunleriGetir() {', "  const yanit = fetch('/api/urunler');", '  const veri = await yanit.json();', '  return veri;', '}'], bug: 1, why: 'fetch bir Promise döndürür; await unutulmuş. yanit.json() bir fonksiyon değil hatası alınır.' },
  { lang: 'Classic ASP', lines: ['<%', 'Dim sql', 'sql = "SELECT * FROM uyeler WHERE id = " & Request("id")', 'Set rs = conn.Execute(sql)', '%>'], bug: 2, why: 'Kullanıcı girdisi doğrudan sorguya ekleniyor: SQL enjeksiyonu. CLng() ile doğrulanmalı ya da parametreli komut kullanılmalı.' },
  { lang: 'JavaScript', lines: ['const dizi = [1, 2, 3];', 'for (let i = 0; i <= dizi.length; i++) {', '  console.log(dizi[i]);', '}'], bug: 1, why: 'Döngü bir fazla dönüyor (<=). Son turda dizi[3] undefined olur; < kullanılmalı.' },
];

function BugHunt() {
  const order = useMemo(() => [...BUGS.keys()].sort(() => Math.random() - .5), []);
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const finished = step >= order.length;
  const q = !finished ? BUGS[order[step]] : null;

  const choose = (i) => {
    if (pick != null) return;
    setPick(i);
    if (i === q.bug) { setScore(s => s + 1); setHue((getAccent()?.hue ?? 220) + 40); }
  };
  const next = () => {
    const last = step + 1 >= order.length;
    setPick(null); setStep(s => s + 1);
    if (last && score >= order.length - 1) fx('confetti');
  };
  useEffect(() => () => restoreSavedAccent(), []);

  if (finished) return (
    <div className="bug-done">
      <Trophy size={40} />
      <h3>{score} / {order.length}</h3>
      <p className="muted">{score === order.length ? 'Kusursuz! Kod incelemesinde seni yanımda isterim.' : score >= order.length - 2 ? 'Çok iyi — gözünden az şey kaçıyor.' : 'Fena değil, bir tur daha?'}</p>
      <button type="button" className="btn btn-primary" onClick={() => { setStep(0); setScore(0); setPick(null); }}><RotateCcw size={15} /> Yeniden oyna</button>
    </div>
  );

  return (
    <div className="bug">
      <div className="bug-top mono"><span>Soru {step + 1} / {order.length} · {q.lang}</span><span>Puan: {score}</span></div>
      <p className="bug-q">Hatalı satıra tıkla:</p>
      <ol className="bug-code mono">
        {q.lines.map((l, i) => {
          const state = pick == null ? '' : i === q.bug ? 'is-bug' : i === pick ? 'is-wrong' : '';
          return (
            <li key={i}>
              <button type="button" className={`bug-line ${state}`} onClick={() => choose(i)} disabled={pick != null}>
                <span className="bug-ln">{i + 1}</span><span className="bug-src">{l || ' '}</span>
                {state === 'is-bug' && <Check size={15} />}{state === 'is-wrong' && <X size={15} />}
              </button>
            </li>
          );
        })}
      </ol>
      {pick != null && (
        <div className={`bug-why ${pick === q.bug ? 'is-ok' : 'is-no'}`} role="status">
          <strong>{pick === q.bug ? 'Doğru! ' : 'Olmadı. '}</strong>{q.why}
          <button type="button" className="btn btn-sm" onClick={next}>{step + 1 >= order.length ? 'Sonucu gör' : 'Sonraki'} <ArrowRight size={14} /></button>
        </div>
      )}
    </div>
  );
}

/* =============== Sayfa =============== */
const TABS = [
  { id: 'yaris', label: 'Hız yarışı', icon: Keyboard, desc: 'Kodu olabildiğince hızlı yaz. Her doğru tuşta ekranın rengi değişir.' },
  { id: 'tema', label: 'Tema kodla', icon: Palette, desc: 'CSS değişkenlerini düzenle; sitenin tamamı anında yeniden boyansın.' },
  { id: 'bug', label: 'Bug avı', icon: Bug, desc: 'Her kod parçasında bir hata saklı. Bulabilecek misin?' },
];

export default function Game() {
  const { content: c } = useContent();
  const [tab, setTab] = useState(() => { const h = window.location.hash.slice(1); return TABS.some(t => t.id === h) ? h : 'yaris'; });
  useSeo({ title: `Kod Oyunu | ${c.profile.name}`, description: 'Kod yazarak oyna: hız yarışında yazdıkça ekranın rengi değişir, tema editöründe siteyi yeniden boya, bug avında hatayı bul.', path: '/oyun' });
  const cur = TABS.find(t => t.id === tab);
  return (
    <>
      <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
        <div className="wrap">
          <p className="mono hero-kicker anim-up">// oyun alanı</p>
          <h1 className="anim-up" style={{ '--d': '80ms' }}>Kod Oyunu</h1>
          <p className="hero-summary anim-up" style={{ '--d': '160ms' }}>Kod yaz, ekran renk değiştirsin. Üç mini oyun; skorların bu tarayıcıda saklanır.</p>
        </div>
      </section>
      <section className="section section-tight">
        <div className="wrap">
          <div className="game-tabs" role="tablist" aria-label="Oyunlar">
            {TABS.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`game-tab ${tab === t.id ? 'is-on' : ''}`} onClick={() => { setTab(t.id); window.history.replaceState(null, '', `#${t.id}`); }}>
                  <Icon size={18} /><span><b>{t.label}</b><small>{t.desc}</small></span>
                </button>
              );
            })}
          </div>
          <div className="game-panel" role="tabpanel" aria-label={cur.label} key={tab}>
            {tab === 'yaris' && <TypingRace />}
            {tab === 'tema' && <ThemeCode />}
            {tab === 'bug' && <BugHunt />}
          </div>
        </div>
      </section>
    </>
  );
}
