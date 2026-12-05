import React, { useEffect, useState } from 'react';
import { Mail, Phone, Github, Linkedin, MapPin, Send, Copy, Check, MessageCircle, Contact as ContactIcon, Clock } from 'lucide-react';
import { downloadVCard, whatsappUrl } from '../lib/vcard';
import { toast } from '../lib/toast';
import { useContent } from '../lib/content';
import { useSeo } from '../lib/util';

function Row({ icon: Icon, label, value, href }) {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); setOk(true); toast(label + ' kopyalandı'); setTimeout(() => setOk(false), 1500); } catch {} };
  return (
    <li className="crow">
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        <Icon size={18} /><span><small className="mono">{label}</small>{value}</span>
      </a>
      <button type="button" onClick={copy} aria-label={`${label} kopyala`}>{ok ? <Check size={15} /> : <Copy size={15} />}</button>
    </li>
  );
}

function LocalTime({ location }) {
  const fmt = () => new Date().toLocaleTimeString('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i); }, []);
  return <span className="local-time mono"><Clock size={14} /> {location}'de saat <b>{t}</b></span>;
}

export default function Contact() {
  const { content: c } = useContent();
  const p = c.profile;
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState('');
  useSeo({ title: `İletişim | ${p.name}`, description: `${p.name} ile iletişime geçin: e-posta, telefon, LinkedIn ve GitHub.`, path: '/iletisim' });

  const send = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.message.trim()) { setErr('Lütfen tüm alanları doldurun.'); return; }
    setErr('');
    const body = `${f.message}\n\n— ${f.name} (${f.email})`;
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Web sitesinden mesaj — ${f.name}`)}&body=${encodeURIComponent(body)}`;
  };
  const tel = (p.phone || '').replace(/\D/g, '').replace(/^0/, '90');

  return (
    <>
      <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
        <div className="wrap">
          <p className="mono hero-kicker anim-up">// iletişim</p>
          <h1 className="anim-up" style={{ '--d': '80ms' }}>İletişim</h1>
          <p className="hero-summary anim-up" style={{ '--d': '160ms' }}><MapPin size={16} /> {p.location}{p.availableText && ` · ${p.availableText}`}</p>
        </div>
      </section>
      <section className="section section-tight">
        <div className="wrap contact-grid">
          <ul className="channels">
            {p.email && <Row icon={Mail} label="E-posta" value={p.email} href={`mailto:${p.email}`} />}
            {p.phone && <Row icon={Phone} label="Telefon" value={p.phone} href={`tel:+${tel}`} />}
            {p.phone && <Row icon={MessageCircle} label="WhatsApp" value={p.phone} href={whatsappUrl(p.phone)} />}
            {p.linkedin && <Row icon={Linkedin} label="LinkedIn" value={decodeURIComponent(p.linkedin.replace(/^https?:\/\/(www\.)?/, ''))} href={p.linkedin} />}
            {p.github && <Row icon={Github} label="GitHub" value={p.github.replace(/^https?:\/\/(www\.)?/, '')} href={p.github} />}
            <li className="contact-extras">
              <LocalTime location={p.location} />
              <button type="button" className="btn btn-sm" onClick={() => downloadVCard(p)}><ContactIcon size={15} /> Kartviziti indir</button>
            </li>
          </ul>
          <form className="form" onSubmit={send} noValidate>
            <h2>Mesaj gönder</h2>
            <p className="muted">Form, mesajınızı e-posta uygulamanızda hazırlar.</p>
            <label><span>Adınız</span><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
            <label><span>E-posta adresiniz</span><input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
            <label><span>Mesajınız</span><textarea rows="6" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} /></label>
            {err && <p className="form-err" role="alert">{err}</p>}
            <button className="btn btn-primary" type="submit"><Send size={16} /> Gönder</button>
          </form>
        </div>
      </section>
    </>
  );
}
