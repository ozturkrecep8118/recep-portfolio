import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Droplet, ListChecks, BarChart3, Settings2, Undo2 } from 'lucide-react';

const tabs = [
  { id: 'bugun', name: 'Bugün', icon: Droplet },
  { id: 'aliskanlik', name: 'Rutin', icon: ListChecks },
  { id: 'istatistik', name: 'Hafta', icon: BarChart3 },
  { id: 'ayarlar', name: 'Ayarlar', icon: Settings2 },
];
const week = [{ d: 'Pzt', v: 2100 }, { d: 'Sal', v: 2600 }, { d: 'Çar', v: 1800 }, { d: 'Per', v: 2400 }, { d: 'Cum', v: 2900 }, { d: 'Cmt', v: 1500 }];
const buzz = () => { try { navigator.vibrate?.(12); } catch {} };

export default function AppPrototype({ onScreen }) {
  const [tab, setTab] = useState('bugun');
  const [dir, setDir] = useState(1);
  const [log, setLog] = useState([250, 500]);
  const [goal, setGoal] = useState(2500);
  const [dark, setDark] = useState(false);
  const [remind, setRemind] = useState(true);
  const [habits, setHabits] = useState([
    { t: 'Sabah bir bardak su', on: true }, { t: 'Öğle yürüyüşü — 15 dk', on: false }, { t: 'Ekransız akşam yemeği', on: false }, { t: '23:30 öncesi uyku', on: true },
  ]);

  const total = log.reduce((a, b) => a + b, 0);
  const pct = Math.min(100, Math.round(total / goal * 100));
  const go = (id) => { const a = tabs.findIndex(t => t.id === tab), b = tabs.findIndex(t => t.id === id); setDir(b > a ? 1 : -1); setTab(id); buzz(); onScreen?.(id); };
  const add = (ml) => { setLog(l => [...l, ml]); buzz(); };
  const days = [...week, { d: 'Bugün', v: total }];
  const maxV = Math.max(goal, ...days.map(d => d.v));

  return (
    <div className={`phone ${dark ? 'is-dark' : ''}`}>
      <div className="phone-notch" aria-hidden="true" />
      <div className="phone-status" aria-hidden="true"><span>09:41</span><span>●●● ▮</span></div>
      <div className="phone-screen">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div key={tab} className="app-view" custom={dir}
            initial={{ x: `${dir * 30}%`, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: `${dir * -30}%`, opacity: 0 }} transition={{ duration: .35, ease: [0.16, 1, 0.3, 1] }}>
            {tab === 'bugun' && (
              <>
                <header className="app-head"><small>Günaydın 👋</small><h5>Bugün</h5></header>
                <div className="app-ring" role="img" aria-label={`Hedefin yüzde ${pct}'i tamamlandı`}>
                  <div className="app-water" style={{ height: `${pct}%` }}><i /><i /></div>
                  <div className="app-ring-txt"><strong>{(total / 1000).toFixed(2).replace('.', ',')} L</strong><span>/ {(goal / 1000).toFixed(1).replace('.', ',')} L · %{pct}</span></div>
                </div>
                <div className="app-adds">
                  {[150, 250, 500].map(ml => <button type="button" key={ml} onClick={() => add(ml)}>+{ml}<small>ml</small></button>)}
                </div>
                <button type="button" className="app-undo" disabled={!log.length} onClick={() => setLog(l => l.slice(0, -1))}><Undo2 size={13} /> Son kaydı geri al</button>
                {pct >= 100 && <motion.div className="app-toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>Hedef tamam! 🎉</motion.div>}
              </>
            )}
            {tab === 'aliskanlik' && (
              <>
                <header className="app-head"><small>{habits.filter(h => h.on).length}/{habits.length} tamam</small><h5>Rutin</h5></header>
                <div className="app-list">
                  {habits.map((h, i) => (
                    <button type="button" key={h.t} className={`app-habit ${h.on ? 'is-on' : ''}`} aria-pressed={h.on}
                      onClick={() => { setHabits(hs => hs.map((x, j) => j === i ? { ...x, on: !x.on } : x)); buzz(); }}>
                      <i aria-hidden="true">{h.on ? '✓' : ''}</i>{h.t}
                    </button>
                  ))}
                </div>
                <div className="app-streak"><strong>12</strong><span>günlük seri — bozma!</span></div>
              </>
            )}
            {tab === 'istatistik' && (
              <>
                <header className="app-head"><small>Ortalama {(days.reduce((a, d) => a + d.v, 0) / days.length / 1000).toFixed(1).replace('.', ',')} L</small><h5>Bu hafta</h5></header>
                <div className="app-chart">
                  <span className="app-goal" style={{ bottom: `${goal / maxV * 100}%` }}>hedef</span>
                  {days.map(d => (
                    <div key={d.d} className={`app-col ${d.d === 'Bugün' ? 'is-today' : ''}`}>
                      <motion.i initial={{ height: 0 }} animate={{ height: `${d.v / maxV * 100}%` }} transition={{ duration: .6, ease: [0.16, 1, 0.3, 1] }} className={d.v >= goal ? 'hit' : ''} />
                      <small>{d.d}</small>
                    </div>
                  ))}
                </div>
              </>
            )}
            {tab === 'ayarlar' && (
              <>
                <header className="app-head"><small>Kişisel</small><h5>Ayarlar</h5></header>
                <label className="app-set"><span>Günlük hedef <b>{(goal / 1000).toFixed(1).replace('.', ',')} L</b></span>
                  <input type="range" className="range" min="1500" max="4000" step="100" value={goal} onChange={e => setGoal(+e.target.value)} /></label>
                <button type="button" className="app-set app-toggle" aria-pressed={dark} onClick={() => setDark(v => !v)}><span>Koyu tema</span><i className={dark ? 'is-on' : ''} /></button>
                <button type="button" className="app-set app-toggle" aria-pressed={remind} onClick={() => setRemind(v => !v)}><span>Saatlik hatırlatma</span><i className={remind ? 'is-on' : ''} /></button>
                <p className="app-fine">Prototip v0.3 · SwiftUI ve PWA olarak iki hedefe derlenecek şekilde tasarlandı.</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <nav className="app-tabbar" aria-label="Uygulama sekmeleri">
        {tabs.map(t => { const I = t.icon; return <button type="button" key={t.id} className={tab === t.id ? 'is-on' : ''} aria-current={tab === t.id} onClick={() => go(t.id)}><I size={18} /><small>{t.name}</small></button>; })}
      </nav>
      <div className="phone-home" aria-hidden="true" />
    </div>
  );
}
