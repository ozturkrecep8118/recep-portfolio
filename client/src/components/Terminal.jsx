import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePointerFx, useTypewriter } from '../lib/motion';
import { applyColorInput, resetAccent, NAMED } from '../lib/accent';
import { setTheme } from '../lib/themeMode';
import { copyText } from '../lib/toast';
import { downloadVCard } from '../lib/vcard';
import { domainOf } from '../lib/util';
import { fx } from './Effects';

const HELP = [
  ['yardim', 'komutları listeler'],
  ['hakkimda · projeler · github · iletisim · oyun', 'sayfaya gider'],
  ['tema <renk>', `vurgu rengini değiştirir (${Object.keys(NAMED).filter(k => /^[a-z]+$/.test(k)).slice(0, 6).join(', ')}, 0-360, #hex, rastgele)`],
  ['tema sifirla', 'varsayılan renklere döner'],
  ['acik · koyu', 'temayı değiştirir'],
  ['ara <kelime>', 'projelerde arar'],
  ['eposta · kartvizit', 'e-postayı kopyalar · rehber kartı indirir'],
  ['matrix · konfeti', 'sürpriz'],
  ['temizle', 'ekranı temizler'],
];

export function Terminal({ c }) {
  const p = c.profile;
  const nav = useNavigate();
  const intro = useMemo(() => [
    ['whoami', p.name.toLocaleLowerCase('tr').replace(/\s+/g, '-')],
    ['cat rol.txt', p.headline],
    ['cat stack.txt', (c.skills[0]?.items || []).join(' · ')],
    ['ls projeler | wc -l', String(c.projects.length)],
  ], [p.name, p.headline, c.skills, c.projects.length]);
  const t = useTypewriter(intro);
  const fxp = usePointerFx({ tilt: 4 });
  const [log, setLog] = useState([]);
  const [val, setVal] = useState('');
  const [hist, setHist] = useState([]);
  const [hi, setHi] = useState(-1);
  const input = useRef(null);
  const body = useRef(null);

  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight; }, [log, t.line]);

  const print = (cmd, out) => setLog(l => [...l, { cmd, out }].slice(-30));

  const exec = (raw) => {
    const line = raw.trim();
    if (!line) return;
    setHist(h => [line, ...h].slice(0, 30)); setHi(-1);
    const [cmd0, ...args] = line.split(/\s+/);
    const cmd = cmd0.toLocaleLowerCase('tr').replace(/^\//, '');
    const arg = args.join(' ');
    const pages = { hakkimda: '/hakkimda', 'hakkımda': '/hakkimda', projeler: '/projeler', github: '/github', iletisim: '/iletisim', 'iletişim': '/iletisim', oyun: '/oyun', anasayfa: '/' };
    if (['yardim', 'yardım', 'help', '?'].includes(cmd)) return print(line, HELP.map(([a, b]) => `${a}\n  └ ${b}`).join('\n'));
    if (['temizle', 'clear', 'cls'].includes(cmd)) { setLog([]); return; }
    if (pages[cmd]) { print(line, `→ ${pages[cmd]} açılıyor…`); setTimeout(() => nav(pages[cmd]), 350); return; }
    if (cmd === 'cd' && pages[arg.replace(/\W/g, '')]) { nav(pages[arg.replace(/\W/g, '')]); return; }
    if (cmd === 'tema' || cmd === 'renk' || cmd === 'color') {
      if (/^s[ıi]f[ıi]rla|reset$/.test(arg)) { resetAccent(); return print(line, 'Renkler sıfırlandı.'); }
      if (applyColorInput(arg || 'rastgele', { persist: true })) return print(line, `Vurgu rengi: ${arg || 'rastgele'} ✓ (bu tarayıcıda hatırlanır)`);
      return print(line, `Renk anlaşılmadı. Örnek: tema mor · tema 200 · tema #ff7a59`);
    }
    if (cmd === 'acik' || cmd === 'açık' || cmd === 'light') { setTheme('light'); return print(line, 'Açık tema ✓'); }
    if (cmd === 'koyu' || cmd === 'dark') { setTheme('dark'); return print(line, 'Koyu tema ✓'); }
    if (cmd === 'matrix') { fx('matrix'); return print(line, 'Takip et beyaz tavşanı…'); }
    if (cmd === 'konfeti' || cmd === 'party') { fx('confetti'); return print(line, '🎉'); }
    if (cmd === 'eposta' || cmd === 'email' || cmd === 'mail') { copyText(p.email, 'E-posta kopyalandı'); return print(line, `${p.email} (panoya kopyalandı)`); }
    if (cmd === 'kartvizit' || cmd === 'vcard') { downloadVCard(p); return print(line, 'Kartvizit indirildi.'); }
    if (cmd === 'ara' || cmd === 'grep') {
      const qq = arg.toLocaleLowerCase('tr');
      const hits = qq ? c.projects.filter(x => `${x.title} ${x.url}`.toLocaleLowerCase('tr').includes(qq)) : [];
      return print(line, hits.length ? hits.slice(0, 6).map(x => `• ${x.title}  ${domainOf(x.url)}`).join('\n') + (hits.length > 6 ? `\n… ve ${hits.length - 6} proje daha (projeler sayfasında ara)` : '') : 'Eşleşen proje yok.');
    }
    if (cmd === 'whoami') return print(line, intro[0][1]);
    if (cmd === 'ls') return print(line, 'hakkimda/  projeler/  github/  oyun/  iletisim/  stack.txt  rol.txt');
    if (cmd === 'cat' && /stack/.test(arg)) return print(line, intro[2][1]);
    if (cmd === 'cat' && /rol/.test(arg)) return print(line, intro[1][1]);
    if (cmd === 'date' || cmd === 'saat') return print(line, new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', dateStyle: 'full', timeStyle: 'short' }));
    if (cmd === 'sudo') return print(line, 'Güzel deneme 😄 Bu terminalde herkes misafir.');
    if (cmd === 'rm') return print(line, 'Bu site silinmeye karşı korumalı. 🛡️');
    if (cmd === 'exit') return print(line, 'Çıkış yok — ama “iletisim” yazarsan bana ulaşabilirsin.');
    return print(line, `komut bulunamadı: ${cmd0} — “yardim” yazmayı dene`);
  };

  const onKey = (e) => {
    if (e.key === 'Enter') { exec(val); setVal(''); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const n = Math.min(hist.length - 1, hi + 1); if (hist[n]) { setHi(n); setVal(hist[n]); } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); const n = hi - 1; setHi(Math.max(-1, n)); setVal(n >= 0 ? hist[n] : ''); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const all = ['yardim', 'hakkimda', 'projeler', 'github', 'iletisim', 'oyun', 'tema', 'acik', 'koyu', 'ara', 'eposta', 'kartvizit', 'matrix', 'konfeti', 'temizle'];
      const m = all.find(x => x.startsWith(val.toLocaleLowerCase('tr')));
      if (m && val) setVal(m + (m === 'tema' || m === 'ara' ? ' ' : ''));
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); setLog([]); }
  };

  return (
    <div className="term fx-card" {...fxp} onClick={() => t.done && input.current?.focus()}>
      <span className="fx-glow" aria-hidden="true" />
      <div className="term-bar"><i /><i /><i /><span className="mono">{c.github?.username || 'recep'}@portfolio: ~</span>{t.done && <span className="term-hint mono">yazmayı dene ↓</span>}</div>
      <div className="term-body mono" ref={body}>
        <div aria-hidden="true">
          {intro.map(([cmd, out], i) => i <= t.line && (
            <div key={cmd} className="term-row">
              <span className="term-cmd"><b>$</b> {i === t.line && !t.done ? cmd.slice(0, t.chars) : cmd}{i === t.line && !t.done && <span className="term-cursor" />}</span>
              {i < t.line && <span className="term-out">{out}</span>}
            </div>
          ))}
        </div>
        <dl className="sr-only">{intro.map(([cmd, out]) => <React.Fragment key={cmd}><dt>{cmd}</dt><dd>{out}</dd></React.Fragment>)}</dl>
        {t.done && log.length === 0 && <div className="term-row term-tip">“yardim” yaz ve Enter’a bas · ↑ geçmiş · Tab tamamla</div>}
        {log.map((l, i) => (
          <div key={i} className="term-row">
            <span className="term-cmd"><b>$</b> {l.cmd}</span>
            <pre className="term-out">{l.out}</pre>
          </div>
        ))}
        {t.done && (
          <label className="term-row term-input">
            <span className="term-cmd"><b>$</b></span>
            <input ref={input} value={val} onChange={e => setVal(e.target.value)} onKeyDown={onKey} spellCheck="false" autoComplete="off" autoCapitalize="off" aria-label="Terminal komutu yazın (yardim için yardim)" />
          </label>
        )}
      </div>
    </div>
  );
}
