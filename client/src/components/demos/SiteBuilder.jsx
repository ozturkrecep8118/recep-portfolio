import React, { useMemo, useState } from 'react';
import { Shuffle, Copy, Check, Monitor, Tablet, Smartphone } from 'lucide-react';

const palettes = [
  { id: 'kor', name: 'Kor', bg: '#FFF5EC', fg: '#2A1A12', a: '#E5482B', b: '#F7B733' },
  { id: 'orman', name: 'Orman', bg: '#EEF2EA', fg: '#1F2E24', a: '#2F6B4F', b: '#D9C27A' },
  { id: 'kobalt', name: 'Kobalt', bg: '#F3F4FA', fg: '#111632', a: '#2B45F5', b: '#FF9DB0' },
  { id: 'pudra', name: 'Pudra', bg: '#FBEDE8', fg: '#3A2430', a: '#C2456A', b: '#9ED2C6' },
  { id: 'gece', name: 'Gece', bg: '#18171B', fg: '#F2EDE4', a: '#FFC22E', b: '#7DD3B0' },
];
const styles = [
  { id: 'editorial', name: 'Editoryal', hint: 'Büyük başlık, ince çizgiler' },
  { id: 'brutal', name: 'Brütal', hint: 'Kalın kenar, sert gölge' },
  { id: 'soft', name: 'Yumuşak', hint: 'Yuvarlak, sıcak, dostane' },
  { id: 'luxe', name: 'Lüks', hint: 'Ortalı, geniş aralıklı' },
];
const fonts = [
  { id: 'grotesk', name: 'Grotesk', h: "'Bricolage Grotesque', sans-serif", b: "'Manrope', sans-serif" },
  { id: 'serif', name: 'Editoryal', h: "'Instrument Serif', Georgia, serif", b: "'Manrope', sans-serif" },
  { id: 'mono', name: 'Teknik', h: "'JetBrains Mono', monospace", b: "'Manrope', sans-serif" },
  { id: 'classic', name: 'Klasik', h: "Georgia, 'Times New Roman', serif", b: "Georgia, serif" },
];
const buttons = [
  { id: 'sharp', name: 'Keskin', r: '0px' },
  { id: 'soft', name: 'Yumuşak', r: '10px' },
  { id: 'pill', name: 'Hap', r: '999px' },
];
const devices = [
  { id: 'desk', name: 'Masaüstü', w: 1100, icon: Monitor },
  { id: 'tab', name: 'Tablet', w: 720, icon: Tablet },
  { id: 'mob', name: 'Mobil', w: 360, icon: Smartphone },
];

function Opt({ group, value, current, onPick, children, label, style }) {
  return (
    <button type="button" className={`sb-opt ${current === value ? 'is-on' : ''}`} aria-pressed={current === value}
      onClick={() => onPick(value)} aria-label={label} style={style}>{children}</button>
  );
}

export default function SiteBuilder({ withWidth = false, compact = false }) {
  const [pal, setPal] = useState('kor');
  const [sty, setSty] = useState('editorial');
  const [fnt, setFnt] = useState('grotesk');
  const [btn, setBtn] = useState('pill');
  const [width, setWidth] = useState(1100);
  const [copied, setCopied] = useState(false);

  const P = palettes.find(p => p.id === pal), F = fonts.find(f => f.id === fnt), B = buttons.find(b => b.id === btn);
  const vars = useMemo(() => ({ '--sb-bg': P.bg, '--sb-fg': P.fg, '--sb-a': P.a, '--sb-b': P.b, '--sb-h': F.h, '--sb-body': F.b, '--sb-btn': B.r }), [P, F, B]);

  const shuffle = () => {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
    setPal(pick(palettes)); setSty(pick(styles)); setFnt(pick(fonts)); setBtn(pick(buttons));
  };
  const css = `:root {\n  --color-bg: ${P.bg};\n  --color-text: ${P.fg};\n  --color-primary: ${P.a};\n  --color-secondary: ${P.b};\n  --font-heading: ${F.h};\n  --font-body: ${F.b};\n  --radius-button: ${B.r};\n  /* stil: ${styles.find(s => s.id === sty).name} */\n}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(css); } catch {
      const t = document.createElement('textarea'); t.value = css; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`sb ${compact ? 'sb-compact' : ''}`}>
      <div className="sb-controls" role="group" aria-label="Tasarım ayarları">
        <div className="sb-row">
          <span className="sb-label">Renk paleti</span>
          <div className="sb-opts">
            {palettes.map(p => (
              <Opt key={p.id} value={p.id} current={pal} onPick={setPal} label={`${p.name} paleti`}>
                <span className="sb-pal" aria-hidden="true"><i style={{ background: p.bg }} /><i style={{ background: p.a }} /><i style={{ background: p.b }} /><i style={{ background: p.fg }} /></span>
                <span>{p.name}</span>
              </Opt>
            ))}
          </div>
        </div>
        <div className="sb-row">
          <span className="sb-label">Tasarım stili</span>
          <div className="sb-opts">
            {styles.map(s => <Opt key={s.id} value={s.id} current={sty} onPick={setSty} label={`${s.name}: ${s.hint}`}><span>{s.name}</span></Opt>)}
          </div>
        </div>
        <div className="sb-row">
          <span className="sb-label">Tipografi</span>
          <div className="sb-opts">
            {fonts.map(f => <Opt key={f.id} value={f.id} current={fnt} onPick={setFnt} label={`${f.name} yazı tipi`}><span style={{ fontFamily: f.h }}>Aa</span><span>{f.name}</span></Opt>)}
          </div>
        </div>
        <div className="sb-row">
          <span className="sb-label">Buton şekli</span>
          <div className="sb-opts">
            {buttons.map(b => <Opt key={b.id} value={b.id} current={btn} onPick={setBtn} label={`${b.name} buton`}><span className="sb-btnprev" style={{ borderRadius: b.r }} aria-hidden="true" /><span>{b.name}</span></Opt>)}
          </div>
        </div>
        {withWidth && (
          <div className="sb-row">
            <span className="sb-label">Ekran genişliği — <b>{width}px</b></span>
            <div className="sb-opts">
              {devices.map(d => { const I = d.icon; return <Opt key={d.id} value={d.w} current={width} onPick={setWidth} label={d.name}><I size={15} /><span>{d.name}</span></Opt>; })}
            </div>
            <input type="range" className="range" min="340" max="1100" value={width} onChange={e => setWidth(+e.target.value)} aria-label="Önizleme genişliği" />
          </div>
        )}
        <div className="sb-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={shuffle}><Shuffle size={15} /> Rastgele dene</button>
          <button type="button" className="btn btn-ink btn-sm" onClick={copy}>{copied ? <><Check size={15} /> Kopyalandı</> : <><Copy size={15} /> CSS tokenlarını kopyala</>}</button>
        </div>
      </div>

      <div className="sb-stage">
        <div className="sb-frame" style={{ maxWidth: withWidth ? width : undefined }}>
          <div className="sb-bar" aria-hidden="true"><i /><i /><i /><span>kiyikahve.com</span></div>
          <div className="sb-preview" data-style={sty} style={vars} aria-label="Canlı site önizlemesi">
            <div className="sbp-nav">
              <strong className="sbp-logo">Kıyı<span>.</span></strong>
              <nav className="sbp-links" aria-hidden="true"><span>Kahveler</span><span>Atölye</span><span>Hikâye</span></nav>
              <span className="sbp-btn sbp-btn-sm">Sepet (2)</span>
            </div>
            <div className="sbp-hero">
              <div className="sbp-copy">
                <span className="sbp-eyebrow">Küçük parti · Taze kavrum</span>
                <h3 className="sbp-title">Sabahın ilk yudumu, sahilden.</h3>
                <p className="sbp-text">Her hafta yalnızca 40 kilo kavuruyoruz. Çekirdek kapınıza geldiğinde hâlâ sıcak.</p>
                <div className="sbp-ctas"><span className="sbp-btn">Kahveni seç</span><span className="sbp-btn sbp-btn-ghost">Atölyeyi gez</span></div>
              </div>
              <div className="sbp-art" aria-hidden="true">
                <div className="sbp-sun" />
                <div className="sbp-cup"><div className="sbp-steam"><i /><i /><i /></div><div className="sbp-handle" /></div>
                <div className="sbp-wave" />
              </div>
            </div>
            <div className="sbp-feats">
              {[['01', 'Tek menşe', 'Etiyopya, Kolombiya, Guatemala'], ['02', 'Haftalık kavrum', 'Pazartesi kavrulur, salı kargoda'], ['03', 'Abonelik', 'İstediğin zaman durdur']].map(([n, t, d]) => (
                <div className="sbp-feat" key={n}><span>{n}</span><strong>{t}</strong><small>{d}</small></div>
              ))}
            </div>
          </div>
        </div>
        {!compact && <pre className="sb-code" aria-label="Üretilen CSS">{css}</pre>}
      </div>
    </div>
  );
}
