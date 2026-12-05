import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Home, User, FolderGit2, Github, Mail, Gamepad2, Copy, Contact, MessageCircle, SunMoon, Palette, RotateCcw, Sparkles, Linkedin, ArrowUpRight, CornerDownLeft,
} from 'lucide-react';
import { useContent } from '../lib/content';
import { copyText } from '../lib/toast';
import { downloadVCard, whatsappUrl } from '../lib/vcard';
import { toggleTheme } from '../lib/themeMode';
import { resetAccent, setHue } from '../lib/accent';
import { domainOf } from '../lib/util';
import { fx } from './Effects';

export const openPalette = () => window.dispatchEvent(new Event('ro-palette'));

export function CommandPalette() {
  const { content: c } = useContent();
  const p = c?.profile;
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o); }
      else if (e.key === '/' && !/input|textarea/i.test(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) { e.preventDefault(); setOpen(true); }
    };
    const ev = () => setOpen(true);
    window.addEventListener('keydown', key); window.addEventListener('ro-palette', ev);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('ro-palette', ev); };
  }, []);
  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 20); } }, [open]);

  const items = useMemo(() => {
    if (!p) return [];
    const go = (to) => () => nav(to);
    const ext = (url) => () => window.open(url, '_blank', 'noopener');
    const base = [
      { group: 'Sayfalar', icon: Home, label: 'Ana sayfa', run: go('/') },
      { group: 'Sayfalar', icon: User, label: 'Hakkımda', run: go('/hakkimda') },
      { group: 'Sayfalar', icon: FolderGit2, label: 'Projeler', run: go('/projeler') },
      { group: 'Sayfalar', icon: Github, label: 'GitHub depoları', run: go('/github') },
      { group: 'Sayfalar', icon: Gamepad2, label: 'Kod oyunu', hint: 'yaz, renkler değişsin', run: go('/oyun') },
      { group: 'Sayfalar', icon: Mail, label: 'İletişim', run: go('/iletisim') },
      p.email && { group: 'İşlemler', icon: Copy, label: 'E-posta adresini kopyala', hint: p.email, run: () => copyText(p.email, 'E-posta kopyalandı') },
      { group: 'İşlemler', icon: Contact, label: 'Kartviziti indir (rehbere ekle)', hint: '.vcf', run: () => downloadVCard(p) },
      p.phone && { group: 'İşlemler', icon: MessageCircle, label: 'WhatsApp’tan yaz', run: ext(whatsappUrl(p.phone)) },
      p.github && { group: 'İşlemler', icon: Github, label: 'GitHub profilini aç', run: ext(p.github) },
      p.linkedin && { group: 'İşlemler', icon: Linkedin, label: 'LinkedIn profilini aç', run: ext(p.linkedin) },
      { group: 'Eğlence', icon: SunMoon, label: 'Açık / koyu tema', run: toggleTheme },
      { group: 'Eğlence', icon: Palette, label: 'Rastgele vurgu rengi', run: () => setHue(Math.random() * 360, { persist: true }) },
      { group: 'Eğlence', icon: RotateCcw, label: 'Renkleri sıfırla', run: resetAccent },
      { group: 'Eğlence', icon: Sparkles, label: 'Matris modu', hint: 'ipucu: ↑↑↓↓←→←→BA', run: () => fx('matrix') },
    ].filter(Boolean);
    const projects = c.projects.map(x => ({ group: 'Projeler', icon: ArrowUpRight, label: x.title, hint: domainOf(x.url), run: ext(x.url) }));
    const qq = q.trim().toLocaleLowerCase('tr');
    if (!qq) return base;
    const match = (it) => `${it.label} ${it.hint || ''}`.toLocaleLowerCase('tr').includes(qq);
    return [...base.filter(match), ...projects.filter(match).slice(0, 30)];
  }, [p, c, q, nav]);

  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { listRef.current?.querySelector('.is-sel')?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  if (!open || !p) return null;
  const run = (it) => { setOpen(false); it.run(); };
  const onKey = (e) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(items.length - 1, s + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(0, s - 1)); }
    else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); run(items[sel]); }
  };
  let lastGroup = null;
  return (
    <div className="cmdk" role="dialog" aria-modal="true" aria-label="Komut paleti" onMouseDown={e => e.target === e.currentTarget && setOpen(false)}>
      <div className="cmdk-box">
        <label className="cmdk-input"><Search size={18} />
          <input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKey} placeholder="Sayfa, proje veya işlem ara…" aria-label="Ara" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={`cmdk-${sel}`} />
          <kbd>esc</kbd>
        </label>
        <ul className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
          {items.map((it, i) => {
            const head = it.group !== lastGroup; lastGroup = it.group;
            const Icon = it.icon;
            return (
              <React.Fragment key={it.group + it.label + i}>
                {head && <li className="cmdk-group" role="presentation">{it.group}</li>}
                <li id={`cmdk-${i}`} role="option" aria-selected={i === sel} className={`cmdk-item ${i === sel ? 'is-sel' : ''}`} onMouseMove={() => setSel(i)} onClick={() => run(it)}>
                  <Icon size={16} /><span>{it.label}</span>{it.hint && <small className="mono">{it.hint}</small>}{i === sel && <CornerDownLeft size={14} className="cmdk-enter" />}
                </li>
              </React.Fragment>
            );
          })}
          {!items.length && <li className="cmdk-empty">Sonuç yok.</li>}
        </ul>
        <div className="cmdk-foot mono"><span><kbd>↑</kbd><kbd>↓</kbd> gez</span><span><kbd>↵</kbd> aç</span><span><kbd>ctrl</kbd>+<kbd>k</kbd> aç/kapat</span></div>
      </div>
    </div>
  );
}
