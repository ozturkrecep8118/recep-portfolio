import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';

export default function ContactPage() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setStatus('Gönderiliyor...');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Hata');
      setStatus('Mesajın kaydedildi. En kısa sürede dönüş yapılır.');
      setForm({ full_name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('Mesaj kaydedilemedi: ' + err.message);
    }
  };

  return (
    <div className="page">
      <section className="panel glass">
        <div className="eyebrow">İletişim</div>
        <h1>Bir fikrin mi var? <span className="gradient-text">Konuşalım.</span></h1>
        <p className="lead">Projeler, iş birlikleri veya teknik sorular için bana ulaşabilirsin. Form mesajları MySQL veritabanına kaydedilir.</p>
      </section>
      <section className="contact-grid">
        <div className="panel glass">
          <h2>İletişim Bilgileri</h2>
          <div className="contact-list">
            <div className="contact-item"><Mail color="var(--accent)" /><div><strong>E-posta</strong><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
            <div className="contact-item"><Phone color="var(--accent2)" /><div><strong>Telefon</strong><a href="tel:+905345206939">{profile.phone}</a></div></div>
            <div className="contact-item"><MapPin color="var(--warn)" /><div><strong>Konum</strong>{profile.location}</div></div>
            <div className="contact-item"><Github /><div><strong>GitHub</strong><a href={profile.github} target="_blank" rel="noreferrer">github.com/ozturkrecep8118</a></div></div>
            <div className="contact-item"><Linkedin color="#5BE7FF" /><div><strong>LinkedIn</strong><a href={profile.linkedin} target="_blank" rel="noreferrer">Profil</a></div></div>
          </div>
        </div>
        <div className="panel glass">
          <h2>Mesaj Gönder</h2>
          <form className="form" onSubmit={submit}>
            <input className="input" placeholder="Ad Soyad" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
            <input className="input" placeholder="E-posta" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input className="input" placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input className="input" placeholder="Konu" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea className="input" rows="5" placeholder="Mesajın..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            <button className="btn primary" type="submit"><Send size={15} /> Gönder</button>
            {status && <div className="muted">{status}</div>}
          </form>
        </div>
      </section>
    </div>
  );
}
