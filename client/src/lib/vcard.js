import { SITE_URL } from './config';
import { toast } from './toast';

/** Profil bilgilerinden kartvizit (.vcf) oluşturup indirir; telefon rehberine tek dokunuşla eklenir. */
export function downloadVCard(p) {
  const [first, ...rest] = p.name.split(' ');
  const esc = (s = '') => s.replace(/[,;\\]/g, m => '\\' + m);
  const tel = (p.phone || '').replace(/\D/g, '').replace(/^0/, '+90');
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `N:${esc(rest.join(' '))};${esc(first)};;;`,
    `FN:${esc(p.name)}`,
    p.title && `TITLE:${esc(p.title)}`,
    p.email && `EMAIL;TYPE=INTERNET:${p.email}`,
    tel && `TEL;TYPE=CELL:${tel}`,
    p.location && `ADR;TYPE=HOME:;;;${esc(p.location)};;;Türkiye`,
    `URL:${SITE_URL}/`,
    p.github && `X-SOCIALPROFILE;TYPE=github:${p.github}`,
    p.linkedin && `X-SOCIALPROFILE;TYPE=linkedin:${p.linkedin}`,
    'END:VCARD',
  ].filter(Boolean);
  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${p.name.replace(/\s+/g, '-')}.vcf`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Kartvizit indirildi — rehbere ekleyebilirsiniz');
}

export function whatsappUrl(phone) {
  const n = (phone || '').replace(/\D/g, '').replace(/^0/, '90');
  return n ? `https://wa.me/${n}` : '';
}
