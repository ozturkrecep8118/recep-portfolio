import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2, RotateCcw, ArrowUpDown } from 'lucide-react';

const KEY = 'ro-admin-demo-v1';
const STATUSES = ['Yeni', 'Üretimde', 'Kargoda', 'Teslim'];
const COLORS = { 'Yeni': 'var(--sun)', 'Üretimde': 'var(--cobalt)', 'Kargoda': 'var(--blush)', 'Teslim': 'var(--mint)' };
const seed = [
  { id: 1048, who: 'Ayşe K.', item: 'Meşe yemek masası', amount: 18400, status: 'Üretimde' },
  { id: 1047, who: 'Mert D.', item: 'Ceviz kitaplık', amount: 9600, status: 'Kargoda' },
  { id: 1046, who: 'Selin A.', item: 'Sehpa seti (3)', amount: 4250, status: 'Teslim' },
  { id: 1045, who: 'Kaan Y.', item: 'Ofis masası', amount: 7300, status: 'Yeni' },
  { id: 1044, who: 'Deniz T.', item: 'Tv ünitesi', amount: 6900, status: 'Teslim' },
  { id: 1043, who: 'Ece B.', item: 'Bar taburesi ×4', amount: 5200, status: 'Yeni' },
];
const tl = (n) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(n);

function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) && v.length ? v : seed; } catch { return seed; } }

export default function AdminDemo() {
  const [rows, setRows] = useState(load);
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('Tümü');
  const [sortDesc, setSortDesc] = useState(null);
  const [form, setForm] = useState({ who: '', item: '', amount: '' });
  const [err, setErr] = useState('');
  const [flash, setFlash] = useState(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch {} }, [rows]);

  const view = useMemo(() => {
    let r = rows.filter(x => (tab === 'Tümü' || x.status === tab) && `${x.id} ${x.who} ${x.item}`.toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr')));
    if (sortDesc !== null) r = [...r].sort((a, b) => sortDesc ? b.amount - a.amount : a.amount - b.amount);
    return r;
  }, [rows, q, tab, sortDesc]);

  const kpi = useMemo(() => {
    const total = rows.reduce((s, r) => s + r.amount, 0);
    const done = rows.filter(r => r.status === 'Teslim').length;
    return { count: rows.length, open: rows.filter(r => r.status !== 'Teslim').length, total, rate: rows.length ? Math.round(done / rows.length * 100) : 0 };
  }, [rows]);
  const byStatus = STATUSES.map(s => ({ s, v: rows.filter(r => r.status === s).reduce((a, r) => a + r.amount, 0), n: rows.filter(r => r.status === s).length }));
  const max = Math.max(1, ...byStatus.map(b => b.v));

  const add = (e) => {
    e.preventDefault();
    const amount = Number(String(form.amount).replace(/\./g, '').replace(',', '.'));
    if (!form.who.trim() || !form.item.trim()) return setErr('Müşteri ve ürün alanları zorunlu.');
    if (!amount || amount <= 0) return setErr('Geçerli bir tutar girin.');
    const id = Math.max(1000, ...rows.map(r => r.id)) + 1;
    setRows([{ id, who: form.who.trim(), item: form.item.trim(), amount, status: 'Yeni' }, ...rows]);
    setForm({ who: '', item: '', amount: '' }); setErr(''); setFlash(id); setTimeout(() => setFlash(null), 1400);
  };
  const setStatus = (id, status) => setRows(rows.map(r => r.id === id ? { ...r, status } : r));
  const remove = (id) => setRows(rows.filter(r => r.id !== id));
  const reset = () => { setRows(seed); setQ(''); setTab('Tümü'); setSortDesc(null); };

  return (
    <div className="adm" aria-label="Örnek yönetim paneli">
      <aside className="adm-side" aria-hidden="true">
        <strong className="adm-brand">Atölye<span>Panel</span></strong>
        {['Siparişler', 'Ürünler', 'Müşteriler', 'Raporlar', 'Ayarlar'].map((x, i) => <span key={x} className={i === 0 ? 'is-on' : ''}>{x}</span>)}
      </aside>
      <div className="adm-main">
        <div className="adm-top">
          <div><span className="mono muted">Bugün</span><h4>Siparişler</h4></div>
          <button type="button" className="adm-reset" onClick={reset}><RotateCcw size={14} /> Örnek veriye dön</button>
        </div>
        <div className="adm-kpis">
          <div><span>Toplam sipariş</span><strong>{kpi.count}</strong></div>
          <div><span>Açık iş</span><strong>{kpi.open}</strong></div>
          <div><span>Ciro</span><strong>{tl(kpi.total)}</strong></div>
          <div><span>Teslim oranı</span><strong>%{kpi.rate}</strong><i style={{ width: `${kpi.rate}%` }} /></div>
        </div>

        <div className="adm-grid">
          <div className="adm-chart" role="img" aria-label="Duruma göre ciro dağılımı">
            <span className="mono muted">Duruma göre ciro</span>
            <div className="adm-bars">
              {byStatus.map(b => (
                <button type="button" key={b.s} className={`adm-bar ${tab === b.s ? 'is-on' : ''}`} onClick={() => setTab(tab === b.s ? 'Tümü' : b.s)} aria-label={`${b.s}: ${tl(b.v)}, filtrele`}>
                  <i style={{ height: `${Math.max(4, b.v / max * 100)}%`, background: COLORS[b.s] }} />
                  <small>{b.s}</small><b>{b.n}</b>
                </button>
              ))}
            </div>
          </div>
          <form className="adm-form" onSubmit={add}>
            <span className="mono muted">Yeni sipariş</span>
            <input className="adm-in" placeholder="Müşteri" value={form.who} onChange={e => setForm({ ...form, who: e.target.value })} aria-label="Müşteri adı" />
            <input className="adm-in" placeholder="Ürün" value={form.item} onChange={e => setForm({ ...form, item: e.target.value })} aria-label="Ürün" />
            <input className="adm-in" placeholder="Tutar (₺)" inputMode="decimal" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} aria-label="Tutar" />
            <button type="submit" className="adm-add"><Plus size={15} /> Ekle</button>
            {err && <small className="adm-err" role="alert">{err}</small>}
          </form>
        </div>

        <div className="adm-tools">
          <div className="adm-tabs" role="tablist" aria-label="Durum filtresi">
            {['Tümü', ...STATUSES].map(s => <button key={s} type="button" role="tab" aria-selected={tab === s} className={tab === s ? 'is-on' : ''} onClick={() => setTab(s)}>{s}</button>)}
          </div>
          <label className="adm-search"><Search size={14} /><input placeholder="Ara: müşteri, ürün, no" value={q} onChange={e => setQ(e.target.value)} aria-label="Siparişlerde ara" /></label>
        </div>

        <div className="adm-table" role="table" aria-label="Sipariş listesi">
          <div className="adm-tr adm-th" role="row">
            <span role="columnheader">No</span><span role="columnheader">Müşteri</span><span role="columnheader">Ürün</span>
            <span role="columnheader"><button type="button" onClick={() => setSortDesc(sortDesc === null ? true : !sortDesc)}>Tutar <ArrowUpDown size={12} /></button></span>
            <span role="columnheader">Durum</span><span role="columnheader"><span className="sr-only">İşlem</span></span>
          </div>
          {view.map(r => (
            <div className={`adm-tr ${flash === r.id ? 'is-new' : ''}`} role="row" key={r.id}>
              <span role="cell" className="mono">#{r.id}</span>
              <span role="cell"><b>{r.who}</b></span>
              <span role="cell">{r.item}</span>
              <span role="cell">{tl(r.amount)}</span>
              <span role="cell">
                <select value={r.status} onChange={e => setStatus(r.id, e.target.value)} style={{ '--c': COLORS[r.status] }} aria-label={`#${r.id} durumu`}>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </span>
              <span role="cell"><button type="button" className="adm-del" onClick={() => remove(r.id)} aria-label={`#${r.id} siparişini sil`}><Trash2 size={14} /></button></span>
            </div>
          ))}
          {!view.length && <div className="adm-empty">Bu filtreye uyan sipariş yok.</div>}
        </div>
      </div>
    </div>
  );
}
