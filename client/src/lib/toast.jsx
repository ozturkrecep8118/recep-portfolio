import React, { useEffect, useState } from 'react';
import { Check, Info } from 'lucide-react';

// Basit bildirim sistemi: toast('E-posta kopyalandı') her yerden çağrılabilir.
export function toast(message, type = 'ok') {
  window.dispatchEvent(new CustomEvent('ro-toast', { detail: { message, type, id: Math.random() } }));
}

export async function copyText(text, label = 'Kopyalandı') {
  try { await navigator.clipboard.writeText(text); toast(`${label}: ${text}`); return true; }
  catch { toast('Kopyalanamadı, elle seçip kopyalayın.', 'info'); return false; }
}

export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const on = (e) => {
      const t = e.detail;
      setItems(list => [...list.slice(-2), t]);
      setTimeout(() => setItems(list => list.filter(x => x.id !== t.id)), 2600);
    };
    window.addEventListener('ro-toast', on); return () => window.removeEventListener('ro-toast', on);
  }, []);
  return (
    <div className="toaster" role="status" aria-live="polite">
      {items.map(t => <div key={t.id} className={`toast is-${t.type}`}>{t.type === 'ok' ? <Check size={15} /> : <Info size={15} />}<span>{t.message}</span></div>)}
    </div>
  );
}
