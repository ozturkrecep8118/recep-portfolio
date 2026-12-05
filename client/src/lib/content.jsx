import React, { createContext, useContext, useEffect, useState } from 'react';
import { BASE, DRAFT_KEY, PREVIEW_KEY } from './config';

// Site içeriği public/content.json dosyasından gelir. Bu dosyayı panel düzenler ve GitHub'a kaydeder.
// Önizleme modunda (?onizleme=1) panelde kaydedilmemiş taslak gösterilir.

const Ctx = createContext({ content: null, status: 'loading', preview: false });

function readPreviewFlag() {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.has('onizleme')) sessionStorage.setItem(PREVIEW_KEY, q.get('onizleme') === '0' ? '' : '1');
    return sessionStorage.getItem(PREVIEW_KEY) === '1';
  } catch { return false; }
}

export function ContentProvider({ children }) {
  const [state, setState] = useState({ content: null, status: 'loading', preview: false });

  useEffect(() => {
    const preview = readPreviewFlag();
    if (preview) {
      try {
        const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
        if (draft) { setState({ content: draft, status: 'ok', preview: true }); return; }
      } catch { /* taslak bozuksa yayındaki içeriğe düş */ }
    }
    // Dakikalık sürüm parametresi: panelden yayınlanan içerik önbellekte takılı kalmasın.
    const v = Math.floor(Date.now() / 60000);
    fetch(`${BASE}content.json?v=${v}`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(content => setState({ content, status: 'ok', preview: false }))
      .catch(() => setState({ content: null, status: 'error', preview: false }));
  }, []);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);

export function exitPreview() {
  try { sessionStorage.removeItem(PREVIEW_KEY); } catch {}
  window.location.href = window.location.pathname;
}
