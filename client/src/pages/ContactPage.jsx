import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { sendMessage } from '../lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus('Gönderiliyor...');
    try {
      await sendMessage(form);
      setStatus('Mesajın alındı. En kısa sürede dönüş yapacağım.');
      setForm({ fullName: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus(err.message || 'Mesaj gönderilemedi. E-posta ile ulaşabilirsin.');
    }
  };

  return (
    <div className="page">
      <section className="section">
        <div className="eyebrow">İletişim</div>
        <div className="section-head">
          <div><h1>Bir fikir mi var?<br/><span className="gradient-text">Konuşalım.</span></h1></div>
          <p>Proje, iş birliği veya sadece merhaba demek için ulaşabilirsin.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-list">
            <div className="contact-item"><Mail size={20} color="var(--accent)" /><div><strong>E-posta</strong><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
            <div className="contact-item"><Phone size={20} color="var(--accent)" /><div><strong>Telefon</strong><a href="tel:+905345206939">{profile.phone}</a></div></div>
            <div className="contact-item"><MapPin size={20} color="var(--accent)" /><div><strong>Konum</strong><span>{profile.location}</span></div></div>
            <div className="contact-item"><Github size={20} color="var(--accent)" /><div><strong>GitHub</strong><a href={profile.github} target="_blank" rel="noreferrer">ozturkrecep8118</a></div></div>
            <div className="contact-item"><Linkedin size={20} color="var(--accent)" /><div><strong>LinkedIn</strong><a href={profile.linkedin} target="_blank" rel="noreferrer">Profili Görüntüle</a></div></div>
          </div>
          <div className="panel panel-pad">
            <h3 style={{ marginBottom: 20 }}>Mesaj Gönder</h3>
            <form className="form" onSubmit={submit}>
              <input className="input" name="fullName" placeholder="Ad Soyad" value={form.fullName} onChange={onChange} required />
              <input className="input" name="email" type="email" placeholder="E-posta" value={form.email} onChange={onChange} />
              <input className="input" name="subject" placeholder="Konu" value={form.subject} onChange={onChange} />
              <textarea className="input" name="message" rows="5" placeholder="Mesajın..." value={form.message} onChange={onChange} required />
              <button className="btn primary" type="submit"><Send size={16}/> Gönder</button>
              {status && <small className="helper">{status}</small>}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
