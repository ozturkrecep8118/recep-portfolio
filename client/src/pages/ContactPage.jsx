import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Copy, Check, Mail, Phone, MessageCircle, Github, Linkedin } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal } from '../components/motion';
import { BriefForm, FAQ } from '../components/sections';
import { profile } from '../data/profile';
import { pageSeo, services, faqs } from '../data/site';

function CopyRow({ icon: Icon, label, value, href, color }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1600); } catch {}
  };
  return (
    <div className="ct-row" style={{ '--c': color }}>
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="ct-main">
        <span className="ct-ic"><Icon size={20} /></span>
        <span className="ct-txt"><small className="mono">{label}</small><b>{value}</b></span>
      </a>
      <button type="button" className="ct-copy" onClick={copy} aria-label={`${label} kopyala`}>{ok ? <Check size={16} /> : <Copy size={16} />}</button>
    </div>
  );
}

export default function ContactPage() {
  useSeo({ ...pageSeo['/iletisim'], path: '/iletisim' });
  const [params] = useSearchParams();
  const pre = services.filter(s => s.slug === params.get('hizmet')).map(s => s.name);
  return (
    <div className="contact">
      <section className="page-hero ct-hero">
        <div className="wrap">
          <span className="kicker">İletişim</span>
          <SplitLines as="h1" immediate delay={.3} className="display-xl" lines={['Bir fikirle', 'gelin,']} />
          <SplitLines as="p" immediate delay={.55} className="display-xl serif ct-sub" lines={['planla dönün.']} />
        </div>
      </section>

      <section className="section-tight ct-body">
        <div className="wrap ct-grid">
          <Reveal className="ct-form">
            <h2 className="display-s">Proje brifi</h2>
            <p className="muted">Ne kadar çok anlatırsanız ilk görüşme o kadar verimli olur. Bir iş günü içinde dönüş yapıyorum.</p>
            <BriefForm preset={pre} />
          </Reveal>
          <aside className="ct-side">
            <CopyRow icon={Mail} label="E-posta" value={profile.email} href={`mailto:${profile.email}`} color="var(--tomato)" />
            <CopyRow icon={Phone} label="Telefon" value={profile.phone} href="tel:+905345206939" color="var(--sun)" />
            <CopyRow icon={MessageCircle} label="WhatsApp" value="Mesaj gönder" href="https://wa.me/905345206939" color="var(--mint)" />
            <CopyRow icon={Linkedin} label="LinkedIn" value="Recep Öztürk" href={profile.linkedin} color="var(--cobalt)" />
            <CopyRow icon={Github} label="GitHub" value="ozturkrecep8118" href={profile.github} color="var(--blush)" />
            <div className="ct-after">
              <h3 className="mono">Gönderdikten sonra</h3>
              <ol>
                <li><b>1 iş günü</b> içinde dönüş ve kısa bir ön görüşme.</li>
                <li><b>Keşif görüşmesi</b> — ihtiyaçları ve hedefleri birlikte netleştiririz.</li>
                <li><b>Yazılı teklif</b> — kapsam, takvim ve bütçe tek sayfada.</li>
              </ol>
            </div>
            <div className="ct-loc"><span className="pulse" /> {profile.location} — uzaktan her yere</div>
          </aside>
        </div>
      </section>
      <FAQ items={[faqs[3], faqs[0], faqs[6]]} title={['Teklif öncesi', 'merak edilenler.']} />
    </div>
  );
}
