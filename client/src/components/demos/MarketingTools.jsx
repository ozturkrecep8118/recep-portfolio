import React, { useMemo, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { slugify } from '../../lib/projects';

/* Google başlıkları ~580px, açıklamaları masaüstünde ~920px (mobilde ~680px) civarında keser.
   Karakter genişliklerini yaklaşık hesaplıyoruz (ölçüm için canvas kullanılır). */
let ctx;
function measure(text, font) {
  if (typeof document === 'undefined') return text.length * 8;
  ctx = ctx || document.createElement('canvas').getContext('2d');
  ctx.font = font; return ctx.measureText(text).width;
}
function truncate(text, max, font) {
  if (measure(text, font) <= max) return { out: text, cut: false };
  let lo = 0, hi = text.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (measure(text.slice(0, mid) + ' …', font) <= max) lo = mid; else hi = mid - 1; }
  return { out: text.slice(0, lo).trimEnd() + ' …', cut: true };
}

export function SerpPreview() {
  const [title, setTitle] = useState('Düzce Web Tasarım | Kurumsal Site ve E-Ticaret — Recep Öztürk');
  const [path, setPath] = useState('web-tasarim');
  const [desc, setDesc] = useState('Şablonsuz, hızlı ve yönetilebilir kurumsal web siteleri. 240+ canlı proje deneyimiyle sitenizi tasarlıyor, kodluyor ve yayına alıyorum. Ücretsiz keşif görüşmesi için yazın.');
  const [device, setDevice] = useState('desk');
  const tFont = device === 'desk' ? '20px Arial' : '18px Arial';
  const dFont = '14px Arial';
  const tMax = device === 'desk' ? 580 : 500, dMax = device === 'desk' ? 920 : 680;
  const t = useMemo(() => truncate(title, tMax, tFont), [title, tMax, tFont]);
  const d = useMemo(() => truncate(desc, dMax, dFont), [desc, dMax]);
  const tPx = Math.round(measure(title, tFont)), dPx = Math.round(measure(desc, dFont));
  const score = (v, lo, hi) => v < lo ? 'kısa' : v > hi ? 'uzun' : 'ideal';
  const tState = score(title.length, 30, 60), dState = score(desc.length, 70, 160);

  return (
    <div className="serp">
      <div className="serp-form">
        <label className="field"><span>Sayfa başlığı (title) — {title.length} karakter · {tPx}px <em data-s={tState}>{tState}</em></span>
          <input className="input" value={title} onChange={e => setTitle(e.target.value)} /></label>
        <label className="field"><span>Adres</span>
          <div className="serp-url"><b>siteniz.com/</b><input className="input" value={path} onChange={e => setPath(slugify(e.target.value) || '')} aria-label="Sayfa yolu" /></div></label>
        <label className="field"><span>Açıklama (meta description) — {desc.length} karakter <em data-s={dState}>{dState}</em></span>
          <textarea className="input" rows="3" value={desc} onChange={e => setDesc(e.target.value)} /></label>
        <div className="serp-meter" aria-hidden="true">
          <span style={{ '--w': `${Math.min(100, tPx / tMax * 100)}%`, '--c': t.cut ? 'var(--tomato)' : 'var(--moss)' }}>Başlık genişliği</span>
          <span style={{ '--w': `${Math.min(100, dPx / dMax * 100)}%`, '--c': d.cut ? 'var(--tomato)' : 'var(--moss)' }}>Açıklama genişliği</span>
        </div>
      </div>
      <div className="serp-result">
        <div className="serp-tabs" role="group" aria-label="Cihaz">
          <button type="button" className={`chip ${device === 'desk' ? 'is-on' : ''}`} aria-pressed={device === 'desk'} onClick={() => setDevice('desk')}><Monitor size={14} /> Masaüstü</button>
          <button type="button" className={`chip ${device === 'mob' ? 'is-on' : ''}`} aria-pressed={device === 'mob'} onClick={() => setDevice('mob')}><Smartphone size={14} /> Mobil</button>
        </div>
        <div className={`serp-card ${device}`} aria-live="polite">
          <div className="serp-site"><span className="serp-fav">r</span><div><b>Recep Öztürk</b><small>https://siteniz.com › {path || ''}</small></div></div>
          <h4 className="serp-title">{t.out || 'Başlık yok'}</h4>
          <p className="serp-desc">{d.out || 'Açıklama yok — Google sayfadan rastgele bir metin seçer.'}</p>
        </div>
        <ul className="serp-tips">
          {t.cut && <li>Başlık kesiliyor: önemli kelimeyi başa alın.</li>}
          {d.cut && <li>Açıklama kesiliyor: ilk 120 karakterde değer önerisini verin.</li>}
          {!/\d/.test(desc) && <li>Bir rakam (ör. “240+ proje”) tıklama oranını artırabilir.</li>}
          {!t.cut && !d.cut && <li>Harika — başlık ve açıklama kesilmeden görünüyor.</li>}
        </ul>
      </div>
    </div>
  );
}

const tl = (n) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(n);
const num = (n) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(n);

function Slider({ label, value, set, min, max, step, fmt }) {
  return (
  <label className="cc-slider"><span>{label}<b>{fmt(value)}</b></span>
    <input type="range" className="range" min={min} max={max} step={step} value={value} onChange={e => set(+e.target.value)} /></label>
);
}

export function CampaignCalc() {
  const [budget, setBudget] = useState(15000);
  const [cpc, setCpc] = useState(6);
  const [cr, setCr] = useState(2.5);
  const [aov, setAov] = useState(1200);
  const r = useMemo(() => {
    const clicks = budget / cpc; const conv = clicks * cr / 100; const revenue = conv * aov;
    return { clicks, conv, revenue, cpa: conv ? budget / conv : 0, roas: budget ? revenue / budget : 0 };
  }, [budget, cpc, cr, aov]);
  const verdict = r.roas >= 4 ? ['Güçlü', 'var(--mint)'] : r.roas >= 2 ? ['Makul', 'var(--sun)'] : ['Riskli', 'var(--tomato)'];
  return (
    <div className="cc">
      <div className="cc-inputs">
        <Slider label="Aylık reklam bütçesi" value={budget} set={setBudget} min={2000} max={100000} step={1000} fmt={tl} />
        <Slider label="Tıklama başı maliyet (TBM)" value={cpc} set={setCpc} min={1} max={40} step={0.5} fmt={v => `${v.toLocaleString('tr-TR')} ₺`} />
        <Slider label="Dönüşüm oranı" value={cr} set={setCr} min={0.3} max={10} step={0.1} fmt={v => `%${v.toLocaleString('tr-TR')}`} />
        <Slider label="Ortalama sipariş / talep değeri" value={aov} set={setAov} min={100} max={20000} step={100} fmt={tl} />
      </div>
      <div className="cc-out" aria-live="polite">
        <div className="cc-big"><span>Tahmini gelir</span><strong>{tl(r.revenue)}</strong></div>
        <div className="cc-grid">
          <div><span>Tıklama</span><b>{num(r.clicks)}</b></div>
          <div><span>Dönüşüm</span><b>{num(r.conv)}</b></div>
          <div><span>Dönüşüm başı maliyet</span><b>{tl(r.cpa)}</b></div>
          <div><span>ROAS</span><b>{r.roas.toFixed(1).replace('.', ',')}×</b></div>
        </div>
        <div className="cc-verdict" style={{ '--c': verdict[1] }}><i /> {verdict[0]} bir kurgu</div>
        <p className="cc-fine">Bu basit bir tahmin modelidir; gerçek sonuçlar sektöre, rekabete ve sayfa kalitesine göre değişir. Gerçek planlamayı sizin verilerinizle yaparım.</p>
      </div>
    </div>
  );
}
