import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Send, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile';
import { sendMessage } from '../lib/api';
import { Reveal, SplitLines, Magnetic } from './motion';

/* ---------- İletişim formu ---------- */
const topics = [
  { id: 'proje', label: 'Bir proje', color: 'var(--tomato)' },
  { id: 'is', label: 'İş fırsatı', color: 'var(--cobalt)' },
  { id: 'isbirligi', label: 'İş birliği', color: 'var(--sun)' },
  { id: 'merhaba', label: 'Sadece merhaba', color: 'var(--mint)' },
];

export function BriefForm({ preset = '', compact = false }) {
  const [topic, setTopic] = useState(preset);
  const [f, setF] = useState({ fullName: '', email: '', message: '' });
  const [state, setState] = useState({ kind: '', msg: '' });
  const on = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const topicLabel = topics.find(t => t.id === topic)?.label || 'Genel';
  const body = () => [`Ad: ${f.fullName}`, `E-posta: ${f.email}`, `Konu: ${topicLabel}`, '', f.message].join('\n');
  const subject = `${topicLabel} — ${f.fullName}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!f.fullName.trim() || !f.email.trim() || !f.message.trim()) { setState({ kind: 'err', msg: 'Ad, e-posta ve mesaj alanları zorunlu.' }); return; }
    setState({ kind: 'wait', msg: 'Gönderiliyor…' });
    try {
      await sendMessage({ fullName: f.fullName, email: f.email, subject, message: body() });
      setState({ kind: 'ok', msg: 'Teşekkürler! Mesajın bana ulaştı, en kısa sürede dönüş yapacağım.' });
      setF({ fullName: '', email: '', message: '' }); setTopic('');
    } catch {
      // Statik barındırmada sunucu yok: mesajı e-posta istemcisinde hazırla.
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`;
      setState({ kind: 'ok', msg: 'Mesajın e-posta uygulamanda hazırlandı — göndermen yeterli. Açılmadıysa WhatsApp’ı deneyebilirsin.' });
    }
  };
  const wa = `https://wa.me/905345206939?text=${encodeURIComponent(f.message || 'Merhaba Recep!')}`;

  return (
    <form className={`brief ${compact ? 'brief-compact' : ''}`} onSubmit={submit} noValidate>
      <fieldset className="brief-set">
        <legend>Ne hakkında?</legend>
        <div className="brief-chips">{topics.map(t => <button type="button" key={t.id} className="chip" aria-pressed={topic === t.id} onClick={() => setTopic(topic === t.id ? '' : t.id)} style={{ '--c': t.color }}><i className="chip-dot" />{t.label}</button>)}</div>
      </fieldset>
      <div className="brief-fields">
        <label className="field"><span>Adın *</span><input className="input" name="fullName" value={f.fullName} onChange={on} autoComplete="name" required /></label>
        <label className="field"><span>E-postan *</span><input className="input" type="email" name="email" value={f.email} onChange={on} autoComplete="email" required /></label>
        <label className="field brief-msg"><span>Mesajın *</span><textarea className="input" name="message" rows={compact ? 3 : 5} value={f.message} onChange={on} placeholder="Aklındakini birkaç cümleyle anlat." required /></label>
      </div>
      <div className="brief-actions">
        <Magnetic><button type="submit" className="btn btn-tomato" disabled={state.kind === 'wait'}><Send size={16} /> Gönder</button></Magnetic>
        <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a>
      </div>
      {state.msg && <p className={`brief-status is-${state.kind}`} role="status">{state.msg}</p>}
    </form>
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

/* ---------- Sayfa sonu çağrısı ---------- */
export function CtaBand({ title = ['Bir fikrin mi var?', 'Konuşalım.'], color = 'var(--sun)', text = 'Bir proje, bir iş fırsatı ya da sadece merhaba — hepsine açığım.' }) {
  return (
    <section className="cta-band" style={{ '--bg': color }}>
      <div className="wrap cta-inner">
        <SplitLines as="h2" className="display-l" lines={title} />
        <Reveal className="cta-side">
          <p>{text}</p>
          <Magnetic strength={.25}><Link to="/iletisim" className="cta-circle" data-cursor="Yaz"><span>Merhaba<br />de</span><ArrowUpRight size={28} /></Link></Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
