import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send, Clock3, Sparkles, ShieldCheck } from 'lucide-react';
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
        <div className="section-head">
          <div><h1>Bir fikir mi var?<br/><span className="gradient-text">Konuşalım.</span></h1></div>
          <p>Proje, iş birliği veya mevcut bir ürünün geliştirilmesi için yazabilirsin. İhtiyacı netleştirip doğru kapsamı birlikte çıkaralım.</p>
        </div>

        <div className="contact-layout">
          <div className="contact-side">
            <div className="contact-promise">
              <div className="promise-item"><Clock3 size={18} /><div><strong>Hızlı dönüş</strong><span>Mesajlara genelde kısa sürede geri dönerim.</span></div></div>
              <div className="promise-item"><Sparkles size={18} /><div><strong>Net kapsam</strong><span>Gereksiz özellik yerine gerçekten işe yarayan çözümü konuşuruz.</span></div></div>
              <div className="promise-item"><ShieldCheck size={18} /><div><strong>Sürdürülebilir yapı</strong><span>Yayından sonrası için de geliştirilebilir bir temel kurarız.</span></div></div>
            </div>

            <div className="contact-list">
              <div className="contact-item"><Mail size={20} color="var(--accent)" /><div><strong>E-posta</strong><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
              <div className="contact-item"><Phone size={20} color="var(--accent)" /><div><strong>Telefon</strong><a href="tel:+905345206939">{profile.phone}</a></div></div>
              <div className="contact-item"><MapPin size={20} color="var(--accent)" /><div><strong>Konum</strong><span>{profile.location}</span></div></div>
              <div className="contact-item"><Github size={20} color="var(--accent)" /><div><strong>GitHub</strong><a href={profile.github} target="_blank" rel="noreferrer">ozturkrecep8118</a></div></div>
              <div className="contact-item"><Linkedin size={20} color="var(--accent)" /><div><strong>LinkedIn</strong><a href={profile.linkedin} target="_blank" rel="noreferrer">Profili Görüntüle</a></div></div>
            </div>
          </div>

          <div className="panel panel-pad contact-form-panel">
            <div className="eyebrow">Mesaj Gönder</div>
            <h3 style={{ marginBottom: 20, fontSize:'2rem' }}>Projeni anlat.</h3>
            <form className="form" onSubmit={submit}>
              <input className="input" name="fullName" placeholder="Ad Soyad" value={form.fullName} onChange={onChange} required />
              <input className="input" name="email" type="email" placeholder="E-posta" value={form.email} onChange={onChange} />
              <input className="input" name="subject" placeholder="Konu" value={form.subject} onChange={onChange} />
              <textarea className="input" name="message" rows="6" placeholder="İhtiyacın, hedefin veya mevcut problem..." value={form.message} onChange={onChange} required />
              <button className="btn primary" type="submit"><Send size={16}/> Gönder</button>
              {status && <small className="helper">{status}</small>}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
