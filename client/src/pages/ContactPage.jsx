import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Copy, Check, Mail, Phone, MessageCircle, Github, Linkedin } from 'lucide-react';
import { useSeo } from '../components/Seo';
import { SplitLines, Reveal } from '../components/motion';
import { BriefForm } from '../components/sections';
import { useClock } from '../components/Layout';
import { profile } from '../data/profile';
import { pageSeo, now } from '../data/site';

function CopyRow({ icon: Icon, label, value, href, color }) {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1600); } catch {} };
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
  const time = useClock();
  const hour = Number(time.split(':')[0]);
  const awake = hour >= 8 && hour < 23;
  return (
    <div className="contact">
      <section className="page-hero ct-hero">
        <div className="wrap ct-hero-grid">
          <div>
            <span className="kicker">İletişim</span>
            <SplitLines as="h1" immediate delay={.3} className="display-xl" lines={['Bana', 'yaz.']} />
          </div>
          <Reveal delay={.5} className="ct-clock">
            <span className="mono">Düzce’de şu an</span>
            <strong>{time}</strong>
            <span>{awake ? 'Büyük ihtimalle uyanığım — yaz, görürüm.' : 'Muhtemelen uyuyorum; sabah ilk iş bakarım.'}</span>
            <span className="ct-status"><span className="pulse" /> {now.status}</span>
          </Reveal>
        </div>
      </section>

      <section className="section-tight ct-body">
        <div className="wrap ct-grid">
          <Reveal className="ct-form">
            <h2 className="display-s">Merhaba de</h2>
            <p className="muted">Bir proje, bir iş fırsatı ya da sadece bir soru. Kısa yazman yeterli; dönüş yaparım.</p>
            <BriefForm preset={params.get('konu') || ''} />
          </Reveal>
          <aside className="ct-side">
            <CopyRow icon={Mail} label="E-posta" value={profile.email} href={`mailto:${profile.email}`} color="var(--tomato)" />
            <CopyRow icon={Phone} label="Telefon" value={profile.phone} href="tel:+905345206939" color="var(--sun)" />
            <CopyRow icon={MessageCircle} label="WhatsApp" value="Mesaj gönder" href="https://wa.me/905345206939" color="var(--mint)" />
            <CopyRow icon={Linkedin} label="LinkedIn" value="Recep Öztürk" href={profile.linkedin} color="var(--cobalt)" />
            <CopyRow icon={Github} label="GitHub" value="ozturkrecep8118" href={profile.github} color="var(--blush)" />
            <div className="ct-after">
              <h3 className="mono">Neler için yazabilirsin?</h3>
              <ul>
                <li><b>Bir proje</b> — web sitesi, panel ya da bir fikrin ilk prototipi.</li>
                <li><b>İş fırsatı</b> — ekibine katılabileceğim bir pozisyon.</li>
                <li><b>Sadece merhaba</b> — bu siteyle ilgili bir soru ya da fikir.</li>
              </ul>
            </div>
            <div className="ct-loc"><span className="pulse" /> {profile.location} — uzaktan her yere</div>
          </aside>
        </div>
      </section>
    </div>
  );
}
