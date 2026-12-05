import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Save, RotateCcw, Shuffle } from 'lucide-react';
import { resetAccent, restoreSavedAccent, setAccent } from '../lib/accent';
import { toast } from '../lib/toast';

const PRESETS = [
  { name: 'Varsayılan', a: '#8aa4ff', b: '#5eead4', r: 16 },
  { name: 'Gün batımı', a: '#ff8a5c', b: '#ffd36e', r: 20 },
  { name: 'Orman', a: '#7ee787', b: '#2dd4bf', r: 12 },
  { name: 'Neon mor', a: '#c084fc', b: '#f472b6', r: 22 },
  { name: 'Kırmızı', a: '#ff6b6b', b: '#ffa94d', r: 8 },
  { name: 'Keskin', a: '#e2e8f0', b: '#94a3b8', r: 2 },
];

const make = ({ a, b, r }) => `/* Değerleri değiştir, site anında boyansın */
:root {
  --vurgu: ${a};
  --ikinci: ${b};
  --kose: ${r}px;
}`;

const isColor = (v) => typeof CSS !== 'undefined' && CSS.supports('color', v);

function parse(code) {
  const get = (k) => code.match(new RegExp(`--${k}\\s*:\\s*([^;\\n]+);`))?.[1]?.trim();
  const a = get('vurgu'), b = get('ikinci'), r = get('kose');
  const radius = r && /^\d{1,2}(px)?$/.test(r) ? Math.min(40, parseInt(r, 10)) : null;
  return { a: a && isColor(a) ? a : null, b: b && isColor(b) ? b : null, radius, errors: [a && !isColor(a) && '--vurgu', b && !isColor(b) && '--ikinci', r && radius == null && '--kose'].filter(Boolean) };
}

/** Basit sözdizimi renklendirme; renk değerleri kendi renginde yazılır. */
function highlight(code) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return code.split('\n').map(line => {
    if (/^\s*\/\*/.test(line)) return `<span class="tk-c">${esc(line)}</span>`;
    return esc(line)
      .replace(/(:root)/, '<span class="tk-s">$1</span>')
      .replace(/(--[\wçğıöşü-]+)(\s*:\s*)([^;]*)(;?)/i, (_, k, sep, v, semi) => {
        const val = isColor(v.trim()) ? `<span class="tk-v" style="color:${v.trim()}">${v}</span>` : /\d/.test(v) ? `<span class="tk-n">${v}</span>` : `<span class="tk-e">${v}</span>`;
        return `<span class="tk-k">${k}</span>${sep}${val}${semi}`;
      });
  }).join('\n') + '\n';
}

export function ThemeCode({ compact = false }) {
  const [code, setCode] = useState(() => make(PRESETS[0]));
  const [touched, setTouched] = useState(false);
  const pre = useRef(null);
  const ta = useRef(null);
  const parsed = useMemo(() => parse(code), [code]);

  // Kullanıcı yazdıkça uygula; ilk açılışta mevcut temaya dokunma.
  useEffect(() => {
    if (!touched) return;
    const { a, b, radius } = parsed;
    if (a || b || radius != null) setAccent({ ...(a && { a }), ...(b && { b }), radius, hue: null });
  }, [parsed, touched]);
  // Saklanmamış denemeler sayfadan çıkınca geri alınır.
  useEffect(() => () => restoreSavedAccent(), []);

  const sync = () => { if (pre.current && ta.current) { pre.current.scrollTop = ta.current.scrollTop; pre.current.scrollLeft = ta.current.scrollLeft; } };
  const typeIn = (target) => {
    // Hazır temayı "yazarak" uygula.
    setTouched(true);
    let i = 0; const full = make(target);
    const start = full.indexOf(':root');
    const step = () => { i += 3; setCode(full.slice(0, start + i) + (start + i < full.length ? '' : '')); if (start + i < full.length) requestAnimationFrame(step); else setCode(full); };
    setCode(full.slice(0, start)); requestAnimationFrame(step);
  };
  const random = () => {
    const h = Math.floor(Math.random() * 360);
    const toHex = (h, s, l) => { l /= 100; const a = s * Math.min(l, 1 - l) / 100; const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1))).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`; };
    typeIn({ a: toHex(h, 92, 72), b: toHex((h + 55) % 360, 78, 64), r: [4, 10, 16, 22, 28][Math.floor(Math.random() * 5)] });
  };
  const save = () => {
    const { a, b, radius } = parsed;
    setAccent({ ...(a && { a }), ...(b && { b }), radius, hue: null }, { persist: true });
    toast('Tema bu tarayıcıda saklandı');
  };
  const reset = () => { resetAccent(); setTouched(false); setCode(make(PRESETS[0])); toast('Varsayılan renklere dönüldü', 'info'); };

  return (
    <div className={`tcode ${compact ? 'is-compact' : ''}`}>
      <div className="tcode-editor">
        <div className="term-bar"><i /><i /><i /><span className="mono">tema.css</span>{parsed.errors.length > 0 && <span className="tcode-err mono">geçersiz: {parsed.errors.join(', ')}</span>}</div>
        <div className="tcode-area">
          <pre ref={pre} className="tcode-pre mono" aria-hidden="true" dangerouslySetInnerHTML={{ __html: highlight(code) }} />
          <textarea ref={ta} className="tcode-ta mono" value={code} spellCheck="false" autoCapitalize="off" aria-label="Tema kodu: --vurgu, --ikinci ve --kose değerlerini değiştirin"
            onChange={e => { setTouched(true); setCode(e.target.value); }} onScroll={sync}
            onKeyDown={e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const s = t.selectionStart; setCode(code.slice(0, s) + '  ' + code.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; }); } }} />
        </div>
      </div>
      <div className="tcode-side">
        <p className="tcode-tip">Renk değerini değiştir: <code>#ff7a59</code>, <code>tomato</code>, <code>hsl(160 80% 60%)</code>… Köşe yuvarlaklığı <code>--kose</code> ile.</p>
        <div className="tcode-presets" role="group" aria-label="Hazır temalar">
          {PRESETS.map(p => (
            <button key={p.name} type="button" className="tpreset" onClick={() => typeIn(p)}>
              <span className="tpreset-sw" style={{ background: `linear-gradient(135deg, ${p.a}, ${p.b})`, borderRadius: Math.min(p.r, 12) }} />{p.name}
            </button>
          ))}
        </div>
        <div className="tcode-actions">
          <button type="button" className="btn btn-sm" onClick={random}><Shuffle size={14} /> Rastgele</button>
          <button type="button" className="btn btn-sm" onClick={save} disabled={!touched}><Save size={14} /> Sakla</button>
          <button type="button" className="btn btn-sm" onClick={reset}><RotateCcw size={14} /> Sıfırla</button>
        </div>
        {!compact && <div className="tcode-preview" aria-hidden="true"><span className="btn btn-primary btn-sm">Örnek düğme</span><span className="badge">etiket</span><span className="tcode-chip" /></div>}
      </div>
    </div>
  );
}
