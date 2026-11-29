import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { techs, areas } from '../data/site';

const GROUPS = ['Tümü', ...Array.from(new Set(techs.map(t => t.group)))];
const groupColor = { 'Arayüz': 'var(--tomato)', 'Sunucu': 'var(--cobalt)', 'Veri': 'var(--sun)', 'Mobil': 'var(--mint)', 'Tasarım': 'var(--blush)', 'Yayın': 'var(--paper-3)', 'Temel': 'var(--paper-3)' };
const YEAR = new Date().getFullYear();

export default function TechExplorer() {
  const [group, setGroup] = useState('Tümü');
  const [sel, setSel] = useState('JavaScript');
  const t = techs.find(x => x.name === sel) || techs[0];
  const related = useMemo(() => new Set([...(t.with || []), ...techs.filter(x => (x.with || []).includes(t.name)).map(x => x.name)]), [t]);
  const usedIn = areas.filter(a => a.tools.includes(t.name));
  const years = Math.max(1, YEAR - t.since);

  return (
    <div className="tx">
      <div className="tx-field">
        <div className="tx-groups" role="group" aria-label="Kategori">
          {GROUPS.map(g => <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className="tx-cloud" role="listbox" aria-label="Teknolojiler">
          {techs.map(x => {
            const dim = group !== 'Tümü' && x.group !== group;
            const size = x.level ? .9 + (x.level - 70) / 40 : .9;
            return (
              <button key={x.name} type="button" role="option" aria-selected={sel === x.name}
                className={`tx-tag ${sel === x.name ? 'is-on' : ''} ${related.has(x.name) ? 'is-rel' : ''} ${dim ? 'is-dim' : ''}`}
                style={{ '--c': groupColor[x.group], fontSize: `${size}rem` }} onClick={() => setSel(x.name)}>
                {x.name}
              </button>
            );
          })}
        </div>
        <p className="tx-hint mono">Bir teknolojiye tıkla · çerçeveli olanlar birlikte kullandıklarım</p>
      </div>
      <div className="tx-card" aria-live="polite" style={{ '--c': groupColor[t.group] }}>
        <AnimatePresence mode="wait">
          <motion.div key={t.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}>
            <span className="mono tx-group">{t.group}</span>
            <h3 className="tx-name">{t.name}</h3>
            <div className="tx-stats">
              <div><span>İlk kullanım</span><b>{t.since}</b></div>
              <div><span>Süre</span><b>{years} yıl</b></div>
              <div><span>Seviye</span><b>{t.level ? `%${t.level}` : 'Gelişiyor'}</b></div>
            </div>
            {t.level && <div className="tx-bar" aria-hidden="true"><motion.i initial={{ width: 0 }} animate={{ width: `${t.level}%` }} transition={{ duration: .8 }} /></div>}
            <h4>Nerede kullandım?</h4>
            <ul className="tx-where">{t.where.map(w => <li key={w}>{w}</li>)}</ul>
            {t.with?.length > 0 && <>
              <h4>Birlikte kullandıklarım</h4>
              <div className="tx-with">{[...related].map(r => <button key={r} type="button" className="chip" onClick={() => setSel(r)}>{r}</button>)}</div>
            </>}
            {usedIn.length > 0 && <div className="tx-areas">{usedIn.map(a => <Link key={a.id} to={`/uzmanlik#${a.id}`} className="text-link">{a.name} <ArrowUpRight size={14} /></Link>)}</div>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
