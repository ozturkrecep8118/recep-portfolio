import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight, Send, MessageCircle } from 'lucide-react';
import { faqs as allFaqs, services, testimonials } from '../data/site';
import { profile } from '../data/profile';
import { sendMessage } from '../lib/api';
import { Reveal, SplitLines, Magnetic, ease } from './motion';

/* ---------- SSS ---------- */
export function FAQ({ items = allFaqs, title = ['Sorular,', 'net cevaplar.'], intro }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq" aria-labelledby="sss">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <div className="sec-index"><b>SSS</b><span>Merak edilenler</span></div>
          <SplitLines as="h2" className="display-m" lines={title} />
          <p className="muted faq-intro">{intro || 'Burada olmayan bir sorunuz mu var? Bir e-posta uzağınızdayım.'}</p>
          <a className="text-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={15} /></a>
        </div>
        <div className="faq-list" id="sss">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="faq-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-q">{f.q}</span>
                    <span className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-a"
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .4, ease }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Proje brifi formu ---------- */
const budgets = ['50 bin ₺ altı', '50–150 bin ₺', '150 bin ₺ +', 'Henüz bilmiyorum'];
const times = ['Acil (1 ay)', '1–3 ay', 'Esnek'];

export function BriefForm({ preset = [], compact = false }) {
  const [svc, setSvc] = useState(preset);
  const [budget, setBudget] = useState('');
  const [time, setTime] = useState('');
  const [f, setF] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [state, setState] = useState({ kind: '', msg: '' });
  const toggle = (n) => setSvc(s => s.includes(n) ? s.filter(x => x !== n) : [...s, n]);
  const on = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const body = () => [
    `Ad Soyad: ${f.fullName}`, `E-posta: ${f.email}`, f.phone && `Telefon: ${f.phone}`,
    `Hizmetler: ${svc.join(', ') || '-'}`, `Bütçe: ${budget || '-'}`, `Zaman: ${time || '-'}`, '', f.message,
  ].filter(v => v !== false && v !== '').join('\n');
  const subject = `Proje talebi — ${svc[0] || 'Genel'} — ${f.fullName}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!f.fullName.trim() || !f.email.trim() || !f.message.trim()) { setState({ kind: 'err', msg: 'Ad, e-posta ve mesaj alanları zorunlu.' }); return; }
    setState({ kind: 'wait', msg: 'Gönderiliyor…' });
    try {
      await sendMessage({ fullName: f.fullName, email: f.email, subject, message: body() });
      setState({ kind: 'ok', msg: 'Teşekkürler! Mesajınız ulaştı, en geç bir iş günü içinde dönüş yapıyorum.' });
      setF({ fullName: '', email: '', phone: '', message: '' }); setSvc([]); setBudget(''); setTime('');
    } catch {
      // Sunucu yoksa (ör. statik barındırma) e-posta istemcisine düş.
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`;
      setState({ kind: 'ok', msg: 'Brifiniz e-posta uygulamanızda hazırlandı — göndermeniz yeterli. Açılmadıysa WhatsApp butonunu kullanın.' });
    }
  };
  const wa = `https://wa.me/905345206939?text=${encodeURIComponent(body() || 'Merhaba, bir proje hakkında konuşmak istiyorum.')}`;

  return (
    <form className={`brief ${compact ? 'brief-compact' : ''}`} onSubmit={submit} noValidate>
      <fieldset className="brief-set">
        <legend>Ne üzerinde çalışalım?</legend>
        <div className="brief-chips">{services.map(s => <button type="button" key={s.slug} className="chip" aria-pressed={svc.includes(s.name)} onClick={() => toggle(s.name)} style={{ '--c': s.color }}><i className="chip-dot" />{s.name}</button>)}</div>
      </fieldset>
      {!compact && (
        <div className="brief-two">
          <fieldset className="brief-set"><legend>Bütçe aralığı</legend><div className="brief-chips">{budgets.map(b => <button type="button" key={b} className="chip" aria-pressed={budget === b} onClick={() => setBudget(budget === b ? '' : b)}>{b}</button>)}</div></fieldset>
          <fieldset className="brief-set"><legend>Zamanlama</legend><div className="brief-chips">{times.map(b => <button type="button" key={b} className="chip" aria-pressed={time === b} onClick={() => setTime(time === b ? '' : b)}>{b}</button>)}</div></fieldset>
        </div>
      )}
      <div className="brief-fields">
        <label className="field"><span>Adınız *</span><input className="input" name="fullName" value={f.fullName} onChange={on} autoComplete="name" required /></label>
        <label className="field"><span>E-posta *</span><input className="input" type="email" name="email" value={f.email} onChange={on} autoComplete="email" required /></label>
        {!compact && <label className="field"><span>Telefon</span><input className="input" type="tel" name="phone" value={f.phone} onChange={on} autoComplete="tel" /></label>}
        <label className="field brief-msg"><span>Projenizden bahsedin *</span><textarea className="input" name="message" rows={compact ? 3 : 5} value={f.message} onChange={on} placeholder="Ne yapıyorsunuz, neyi değiştirmek istiyorsunuz, hedefiniz ne?" required /></label>
      </div>
      <div className="brief-actions">
        <Magnetic><button type="submit" className="btn btn-tomato" disabled={state.kind === 'wait'}><Send size={16} /> Brifi gönder</button></Magnetic>
        <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp'tan yaz</a>
      </div>
      {state.msg && <p className={`brief-status is-${state.kind}`} role="status">{state.msg}</p>}
    </form>
  );
}

/* ---------- Hizmet vinyetleri: her hizmete özel mini sahne ---------- */
export function Vignette({ slug }) {
  if (slug === 'web-tasarim') return (
    <div className="vg vg-web" aria-hidden="true"><i className="a" /><i className="b" /><i className="c" /><i className="d" /><span className="vg-cursor" /></div>
  );
  if (slug === 'ozel-yazilim') return (
    <div className="vg vg-soft" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <div key={i} style={{ '--d': `${i * .35}s` }}><b /><i /><em /></div>)}</div>
  );
  if (slug === 'e-ticaret') return (
    <div className="vg vg-shop" aria-hidden="true"><div className="vg-prod"><span className="vg-tag">₺490</span></div><div className="vg-cart"><b>1</b></div></div>
  );
  if (slug === 'mobil-uygulama') return (
    <div className="vg vg-mob" aria-hidden="true"><div className="vg-phone"><i /><i /><i /></div></div>
  );
  return (
    <div className="vg vg-mkt" aria-hidden="true">{[30, 46, 40, 64, 58, 82, 96].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--d': `${i * .08}s` }} />)}<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 52 L16 44 L32 46 L48 30 L64 33 L80 16 L100 6" /></svg></div>
  );
}

/* ---------- Şablon / özel tasarım karşılaştırma kaydırıcısı ---------- */
export function CompareSlider() {
  const [v, setV] = useState(52);
  const box = useRef(null);
  const drag = (e) => {
    const r = box.current.getBoundingClientRect();
    setV(Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div className="cmp" ref={box} style={{ '--v': `${v}%` }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }}
      onPointerMove={(e) => { if (e.buttons) drag(e); }}>
      <div className="cmp-side cmp-tpl" aria-hidden="true">
        <div className="tpl-nav"><span className="tpl-logo">LOGO</span><span>Anasayfa</span><span>Hakkımızda</span><span>Hizmetler</span><span>İletişim</span></div>
        <div className="tpl-slider"><span>Hoşgeldiniz</span><small>Firmamız sektörün öncü firmalarındandır.</small><i /><div className="tpl-dots"><b /><b /><b /></div></div>
        <div className="tpl-boxes"><div><i />Kalite</div><div><i />Güven</div><div><i />Hizmet</div></div>
      </div>
      <div className="cmp-side cmp-studio" aria-hidden="true">
        <div className="st-nav"><strong>Esmer<em>.</em></strong><span>Koleksiyon</span><span>Atölye</span><span className="st-pill">Teklif al</span></div>
        <div className="st-hero">
          <h4>Ahşaba<br /><em>ikinci</em> ömür.</h4>
          <div className="st-art"><i /><i /><i /></div>
        </div>
        <div className="st-foot"><span>01 — El işçiliği</span><span>02 — 48 saatte teklif</span><span>03 — 10 yıl garanti</span></div>
      </div>
      <div className="cmp-handle" aria-hidden="true"><span>⟷</span></div>
      <span className="cmp-label l">Hazır şablon</span><span className="cmp-label r">Özel tasarım</span>
      <input className="cmp-range" type="range" min="4" max="96" value={Math.round(v)} onChange={e => setV(+e.target.value)} aria-label="Karşılaştırma kaydırıcısı: hazır şablon ve özel tasarımı" />
    </div>
  );
}

/* ---------- Kaydırmaya bağlı kelime vurgusu ---------- */
function Word({ children, progress, range }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity: o }} className="sw">{children} </motion.span>;
}
export function ScrollText({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  );
}

/* ---------- Yorumlar ---------- */
export function Testimonials() {
  const list = testimonials.filter(t => !t.placeholder || import.meta.env.DEV);
  const [i, setI] = useState(0);
  if (!list.length) return null;
  const t = list[i % list.length];
  const go = (d) => setI((i + d + list.length) % list.length);
  return (
    <section className="section quotes" aria-label="Müşteri yorumları">
      <div className="wrap">
        <div className="sec-index"><b>09</b><span>Onlar anlatsın</span>{t.placeholder && <em className="dev-note">ÖRNEK İÇERİK — yalnızca geliştirme modunda görünür, data/site.js içinden gerçek yorumla değiştirin</em>}</div>
        <div className="quote-stage">
          <span className="quote-mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .6, ease }}>
              <p className="quote-text">{t.quote}</p>
              <footer><b>{t.name}</b> — {t.role}, {t.company}</footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="quote-nav">
            <span className="mono">{String(i + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => go(-1)} aria-label="Önceki yorum"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Sonraki yorum"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sayfa sonu çağrısı ---------- */
export function CtaBand({ title = ['Sıradaki iz', 'sizinki olsun.'], color = 'var(--sun)', text = 'Kısa bir keşif görüşmesiyle başlayalım. Ücretsiz, bağlayıcı değil, bol kahveli.' }) {
  return (
    <section className="cta-band" style={{ '--bg': color }}>
      <div className="wrap cta-inner">
        <SplitLines as="h2" className="display-l" lines={title} />
        <Reveal className="cta-side">
          <p>{text}</p>
          <Magnetic strength={.25}><Link to="/iletisim" className="cta-circle" data-cursor="Başla"><span>Projeyi<br />başlat</span><ArrowUpRight size={28} /></Link></Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
