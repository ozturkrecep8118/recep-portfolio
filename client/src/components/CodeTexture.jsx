import React, { useEffect, useRef, useState } from 'react';

// Dokuda kullanılan satırlar: gerçekte çalıştığım dillerden kısa, okunur parçalar.
const LINES = [
  "<% If Request(\"sayfa\") = \"projeler\" Then %>",
  "  <section class=\"sahne\" data-proje=\"kefeli-sanat\">",
  "SELECT ad, url, sektor FROM projeler WHERE yayinda = 1",
  ".vitrin { display: grid; grid-template-columns: 2fr 1fr; }",
  "const proje = { ad: 'Esmak Makine', durum: 'yayında' };",
  "  <img loading=\"lazy\" src=\"/galeri/pronom-01.webp\" alt=\"\">",
  "@media (max-width: 390px) { .menu { inset: 0; } }",
  "export default function Proje({ baslik, gorseller }) {",
  "  return gorseller.map(g => <Kare key={g.id} {...g} />);",
  "UPDATE icerik SET baslik = ? WHERE id = ?",
  "<meta name=\"description\" content=\"Düzce merkezli…\">",
  "git commit -m \"ana sayfa: yeni vitrin\"",
  ".kart:hover img { transform: scale(1.04); }",
  "fetch('/api/projeler').then(r => r.json())",
  "<% Response.Write(Server.HTMLEncode(baslik)) %>",
  "--vurgu: #FF4F2B; --kagit: #F4F0E8;",
];

/** Hero arka planı: düşük opaklıklı kod satırları, imlecin etrafında hafifçe belirginleşir. */
export function CodeBg({ lines = 14, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer:fine)').matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', `${e.clientX - r.left}px`);
      el.style.setProperty('--sy', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  const rows = Array.from({ length: lines }, (_, i) => LINES[i % LINES.length]);
  return (
    <div ref={ref} className={`code-bg ${className}`} aria-hidden="true">
      <pre>{rows.map((l, i) => <span key={i} className="cb-line" style={{ '--i': i, '--ch': l.length }}><i>{String(i + 1).padStart(2, '0')}</i>{l}</span>)}</pre>
      <pre className="code-bg-lit">{rows.map((l, i) => <span key={i} className="cb-line" style={{ '--i': i, '--ch': l.length }}><i>{String(i + 1).padStart(2, '0')}</i>{l}</span>)}</pre>
    </div>
  );
}

/** Bölüm geçişi: görünüme girince harf harf yazılan yorum satırı. */
export function CodeRule({ text, className = '' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`code-rule ${on ? 'is-on' : ''} ${className}`} aria-hidden="true">
      <span className="cr-text" style={{ '--ch': text.length }}>{text}</span><span className="cr-caret" />
      <i className="cr-line" />
    </div>
  );
}

/** Küçük teknik not kartı — proje detaylarında. */
export function TechNote({ rows }) {
  return (
    <div className="tech-note" aria-label="Teknik not">
      <span className="tn-file mono">proje.json</span>
      <pre>
        <span className="tn-p">{'{'}</span>{'\n'}
        {rows.map(([k, v], i) => (
          <React.Fragment key={k}>
            {'  '}<span className="tn-k">"{k}"</span>: {Array.isArray(v)
              ? <>[{v.map((x, j) => <React.Fragment key={x}><span className="tn-s">"{x}"</span>{j < v.length - 1 ? ', ' : ''}</React.Fragment>)}]</>
              : <span className="tn-s">"{v}"</span>}{i < rows.length - 1 ? ',' : ''}{'\n'}
          </React.Fragment>
        ))}
        <span className="tn-p">{'}'}</span>
      </pre>
    </div>
  );
}
