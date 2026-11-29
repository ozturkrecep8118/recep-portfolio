import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Minus, Plus, X, Check, Truck } from 'lucide-react';

const bodies = [
  { id: 'krem', name: 'Krem', c: '#EFE4CF' }, { id: 'domates', name: 'Domates', c: '#FF4F2B' }, { id: 'kobalt', name: 'Kobalt', c: '#2B45F5' },
  { id: 'nane', name: 'Nane', c: '#A9DEC0' }, { id: 'kom', name: 'Kömür', c: '#2A2722' },
];
const handles = [{ id: 'ink', name: 'Siyah', c: '#17140F' }, { id: 'sun', name: 'Safran', c: '#FFC22E' }, { id: 'nat', name: 'Doğal', c: '#C9A97A' }];
const prints = [{ id: 'yok', name: 'Sade', p: 0 }, { id: 'cizgi', name: 'Çizgili', p: 60 }, { id: 'nokta', name: 'Puantiye', p: 60 }, { id: 'gunes', name: 'Güneş', p: 90 }];
const sizes = [{ id: 'S', name: 'Küçük', p: 0, s: .86 }, { id: 'M', name: 'Orta', p: 80, s: 1 }, { id: 'L', name: 'Büyük', p: 150, s: 1.1 }];
const BASE = 490, TEXT_FEE = 75, FREE = 1500;
const tl = (n) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(n);
const textColor = (hex) => { const n = parseInt(hex.slice(1), 16); const l = (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)); return l > 150 ? '#17140F' : '#FFFDF8'; };

function Tote({ body, handle, print, text, scale }) {
  const ink = textColor(body);
  return (
    <svg viewBox="0 0 300 340" className="pc-tote" style={{ transform: `scale(${scale})` }} role="img" aria-label="Kişiselleştirilmiş çanta önizlemesi">
      <defs>
        <pattern id="pc-stripes" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="9" height="22" fill={ink} opacity=".16" /></pattern>
        <pattern id="pc-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4.5" fill={ink} opacity=".2" /></pattern>
        <clipPath id="pc-clip"><path d="M40 110 L260 110 L282 322 Q283 332 272 332 L28 332 Q17 332 18 322 Z" /></clipPath>
      </defs>
      <path d="M95 118 C95 30 205 30 205 118" fill="none" stroke={handle} strokeWidth="16" strokeLinecap="round" />
      <path d="M40 110 L260 110 L282 322 Q283 332 272 332 L28 332 Q17 332 18 322 Z" fill={body} stroke="#17140F" strokeWidth="2.5" />
      <g clipPath="url(#pc-clip)">
        {print === 'cizgi' && <rect x="0" y="100" width="300" height="240" fill="url(#pc-stripes)" />}
        {print === 'nokta' && <rect x="0" y="100" width="300" height="240" fill="url(#pc-dots)" />}
        {print === 'gunes' && <g><circle cx="150" cy="300" r="92" fill="#FFC22E" stroke="#17140F" strokeWidth="2.5" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x="147" y="168" width="6" height="26" fill="#17140F" transform={`rotate(${i * 15 - 82} 150 300)`} />)}</g>}
      </g>
      <rect x="40" y="110" width="220" height="14" fill="#17140F" opacity=".1" />
      {text && <text x="150" y={print === 'gunes' ? 200 : 232} textAnchor="middle" fontFamily="'Bricolage Grotesque', sans-serif" fontWeight="800" fontSize={text.length > 9 ? 26 : 34} letterSpacing="-1" fill={ink}>{text}</text>}
    </svg>
  );
}

function Swatches({ items, cur, set, label }) {
  return (
  <div className="pc-row"><span className="sb-label">{label}: <b>{cur.name}</b></span>
    <div className="pc-swatches">{items.map(i => <button type="button" key={i.id} className={`pc-sw ${cur.id === i.id ? 'is-on' : ''}`} style={{ background: i.c }} aria-label={i.name} aria-pressed={cur.id === i.id} onClick={() => set(i)} />)}</div>
  </div>
);
}

export default function ProductCustomizer() {
  const [body, setBody] = useState(bodies[0]);
  const [handle, setHandle] = useState(handles[0]);
  const [print, setPrint] = useState(prints[0]);
  const [size, setSize] = useState(sizes[1]);
  const [text, setText] = useState('');
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [step, setStep] = useState(0);
  const [bump, setBump] = useState(0);

  const unit = BASE + print.p + size.p + (text.trim() ? TEXT_FEE : 0);
  const subtotal = useMemo(() => cart.reduce((s, c) => s + c.unit * c.qty, 0), [cart]);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const shipLeft = Math.max(0, FREE - subtotal);

  const addToCart = () => {
    const key = [body.id, handle.id, print.id, size.id, text.trim()].join('|');
    setCart(c => {
      const ex = c.find(x => x.key === key);
      if (ex) return c.map(x => x.key === key ? { ...x, qty: x.qty + qty } : x);
      return [...c, { key, unit, qty, label: `${size.name} çanta · ${body.name} / ${handle.name}`, extra: [print.id !== 'yok' && print.name, text.trim() && `“${text.trim()}”`].filter(Boolean).join(' · '), body: body.c }];
    });
    setBump(b => b + 1); setDrawer(true); setStep(0);
  };
  const changeQty = (key, d) => setCart(c => c.map(x => x.key === key ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  const removeItem = (key) => setCart(c => c.filter(x => x.key !== key));

  return (
    <div className="pc">
      <div className="pc-stage" style={{ '--bg': body.c }}>
        <span className="pc-badge mono">Elde basılır · 3 günde kargoda</span>
        <motion.div key={body.id + print.id} initial={{ rotate: -4, scale: .96 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
          <Tote body={body.c} handle={handle.c} print={print.id} text={text.trim()} scale={size.s} />
        </motion.div>
        <button type="button" className="pc-cart-btn" onClick={() => setDrawer(true)} aria-label={`Sepeti aç, ${count} ürün`}>
          <ShoppingBag size={18} /><motion.b key={bump} initial={{ scale: 1.8 }} animate={{ scale: 1 }}>{count}</motion.b>
        </button>
      </div>

      <div className="pc-panel">
        <div className="pc-head"><span className="mono muted">Ürün · KNV-01</span><h4>Kanvas Çanta</h4><strong className="pc-price">{tl(unit)}</strong></div>
        <Swatches items={bodies} cur={body} set={setBody} label="Kumaş" />
        <Swatches items={handles} cur={handle} set={setHandle} label="Sap" />
        <div className="pc-row"><span className="sb-label">Baskı</span>
          <div className="sb-opts">{prints.map(p => <button type="button" key={p.id} className={`sb-opt ${print.id === p.id ? 'is-on' : ''}`} aria-pressed={print.id === p.id} onClick={() => setPrint(p)}>{p.name}{p.p ? <small>+{p.p}₺</small> : null}</button>)}</div>
        </div>
        <div className="pc-row"><span className="sb-label">Boyut</span>
          <div className="sb-opts">{sizes.map(s => <button type="button" key={s.id} className={`sb-opt ${size.id === s.id ? 'is-on' : ''}`} aria-pressed={size.id === s.id} onClick={() => setSize(s)}>{s.id} · {s.name}{s.p ? <small>+{s.p}₺</small> : null}</button>)}</div>
        </div>
        <label className="pc-row"><span className="sb-label">Kişisel yazı <small>(+{TEXT_FEE}₺, en çok 14 karakter)</small></span>
          <input className="input" maxLength={14} value={text} onChange={e => setText(e.target.value)} placeholder="Örn. PAZAR SABAHI" />
        </label>
        <div className="pc-buy">
          <div className="pc-qty" role="group" aria-label="Adet">
            <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Azalt"><Minus size={14} /></button><span aria-live="polite">{qty}</span><button type="button" onClick={() => setQty(q => Math.min(20, q + 1))} aria-label="Arttır"><Plus size={14} /></button>
          </div>
          <button type="button" className="btn btn-ink" onClick={addToCart}><ShoppingBag size={16} /> Sepete ekle · {tl(unit * qty)}</button>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.aside className="pc-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .45, ease: [0.16, 1, 0.3, 1] }} aria-label="Sepet">
            <div className="pc-dhead"><strong>{step === 0 ? `Sepet (${count})` : step === 3 ? 'Sipariş alındı' : 'Ödeme'}</strong><button type="button" onClick={() => setDrawer(false)} aria-label="Sepeti kapat"><X size={18} /></button></div>
            {step > 0 && step < 3 && <div className="pc-steps">{['Sepet', 'Teslimat', 'Ödeme'].map((s, i) => <span key={s} className={i <= step ? 'is-on' : ''}>{i + 1}. {s}</span>)}</div>}
            {step === 0 && (<>
              <div className="pc-ship"><Truck size={15} />{shipLeft > 0 ? <span><b>{tl(shipLeft)}</b> daha ekleyin, kargo bedava.</span> : <span><b>Kargo bedava!</b></span>}<i style={{ width: `${Math.min(100, subtotal / FREE * 100)}%` }} /></div>
              <div className="pc-items">
                {cart.map(c => (
                  <div className="pc-item" key={c.key}>
                    <span className="pc-thumb" style={{ background: c.body }} />
                    <div><b>{c.label}</b>{c.extra && <small>{c.extra}</small>}
                      <div className="pc-qty pc-qty-s"><button type="button" onClick={() => changeQty(c.key, -1)} aria-label="Azalt"><Minus size={12} /></button><span>{c.qty}</span><button type="button" onClick={() => changeQty(c.key, 1)} aria-label="Arttır"><Plus size={12} /></button></div>
                    </div>
                    <div className="pc-iright"><b>{tl(c.unit * c.qty)}</b><button type="button" onClick={() => removeItem(c.key)}>Kaldır</button></div>
                  </div>
                ))}
                {!cart.length && <p className="muted">Sepet boş. Bir çanta tasarlayın.</p>}
              </div>
              <div className="pc-total"><span>Ara toplam</span><b>{tl(subtotal)}</b></div>
              <button type="button" className="btn btn-tomato" disabled={!cart.length} onClick={() => setStep(1)}>Ödemeye geç</button>
            </>)}
            {step === 1 && (<form className="pc-form" onSubmit={e => { e.preventDefault(); setStep(2); }}>
              <input className="input" required placeholder="Ad Soyad" autoComplete="off" /><input className="input" required placeholder="Adres" autoComplete="off" /><input className="input" required placeholder="İl / İlçe" autoComplete="off" />
              <button className="btn btn-ink" type="submit">Devam</button>
            </form>)}
            {step === 2 && (<div className="pc-form">
              <p className="pc-note">Bu bir tasarım demosudur — kart bilgisi istenmez, ödeme alınmaz.</p>
              {['Kredi kartı (3D Secure)', 'Havale / EFT', 'Kapıda ödeme'].map((m, i) => <label key={m} className="pc-pay"><input type="radio" name="pay" defaultChecked={i === 0} /> {m}</label>)}
              <div className="pc-total"><span>Toplam {shipLeft > 0 && '(+ kargo 89₺)'}</span><b>{tl(subtotal + (shipLeft > 0 ? 89 : 0))}</b></div>
              <button className="btn btn-tomato" type="button" onClick={() => { setStep(3); setCart([]); }}>Siparişi tamamla</button>
            </div>)}
            {step === 3 && (<div className="pc-done"><span><Check size={28} /></span><h5>Teşekkürler!</h5><p className="muted">Gerçek bir mağazada şimdi onay e-postası, stok düşümü ve kargo etiketi otomatik oluşurdu.</p><button type="button" className="btn btn-ghost btn-sm" onClick={() => { setDrawer(false); setStep(0); }}>Yeni tasarım</button></div>)}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
