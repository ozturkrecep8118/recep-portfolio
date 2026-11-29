import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Shuffle, ImageDown } from 'lucide-react';
import { makeSignature, shapeMarkup, signatureSVG, cssVarResolver } from '../lib/signature';
import { useTheme } from '../lib/theme';

/* ---------- Fareye tepki veren isim ----------
   Her harfin kalınlığı (wght) ve genişliği (wdth) imlece olan uzaklığa göre değişir.
   Dokunmatik cihazlarda ve imleç yokken harfler kendi kendine dalgalanır. */
export function KineticName({ lines, className = '' }) {
  const ref = useRef(null);
  const t = useTheme();
  useEffect(() => {
    const root = ref.current; if (!root) return;
    const letters = [...root.querySelectorAll('.kn-l')];
    const reduce = !t.motion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { letters.forEach(l => { l.style.fontVariationSettings = '"wght" 760, "wdth" 92'; }); return; }
    let px = -9999, py = -9999, active = false, raf, idle = 0;
    const cur = letters.map(() => ({ w: 700, d: 90 }));
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(root);
    const move = (e) => { px = e.clientX; py = e.clientY; active = true; idle = performance.now(); };
    const tick = (now) => {
      if (!visible) { raf = requestAnimationFrame(tick); return; }
      const wave = !active || now - idle > 2500;
      // Önce tüm ölçümler (okuma), sonra tüm stiller (yazma): zorunlu reflow olmasın.
      const rects = wave ? null : letters.map(l => l.getBoundingClientRect());
      letters.forEach((l, i) => {
        let f;
        if (wave) f = (Math.sin(now / 520 - i * .55) + 1) / 2;
        else {
          const r = rects[i];
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          f = Math.max(0, 1 - d / 320);
        }
        const tw = 260 + f * 540, td = 75 + f * 25;
        cur[i].w += (tw - cur[i].w) * .14; cur[i].d += (td - cur[i].d) * .14;
        l.style.fontVariationSettings = `"wght" ${cur[i].w.toFixed(0)}, "wdth" ${cur[i].d.toFixed(1)}`;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('pointermove', move); };
  }, [t.motion]);
  let n = 0;
  return (
    <h1 ref={ref} className={`kn ${className}`} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className="kn-line" aria-hidden="true">
          {[...line].map((ch, ci) => (
            <motion.span key={ci} className="kn-l" initial={{ y: '105%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} transition={{ duration: .9, ease: [0.16, 1, 0.3, 1], delay: .2 + (n++) * .045 }}>{ch === ' ' ? ' ' : ch}</motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/* ---------- İmza hücresi ---------- */
function Cell({ c, onClick, interactive }) {
  const [spin, setSpin] = useState(0);
  return (
    <button type="button" tabIndex={interactive ? 0 : -1} className="sg-cell" style={{ background: c.bg }} aria-label={interactive ? 'Döndür' : undefined}
      onMouseEnter={() => interactive && setSpin(s => s + 90)} onClick={() => { if (!interactive) return; setSpin(s => s + 90); onClick?.(); }}>
      <svg viewBox="0 0 100 100" aria-hidden="true" style={{ fill: c.fg, transform: `rotate(${c.rot + spin}deg)` }} dangerouslySetInnerHTML={{ __html: shapeMarkup(c.shape) }} />
    </button>
  );
}

/** Hero'daki kişisel imza: ızgara + ortada portre. */
export function SignaturePortrait({ name, photo }) {
  const sig = useMemo(() => makeSignature(name, { cols: 4, rows: 5 }), [name]);
  // Portre 2×2 alan kaplar (2. ve 3. sütun, 2. ve 3. satır); bu hücreler gizlenir.
  const hidden = new Set([5, 6, 9, 10]);
  return (
    <div className="sgp" aria-label={`${name} dijital imzası ve portresi`} role="img">
      {sig.cells.map((c, i) => hidden.has(i) ? null : (
        <div key={i} className="sgp-slot" style={{ gridColumn: (i % 4) + 1, gridRow: Math.floor(i / 4) + 1 }}>
          <Cell c={c} interactive />
        </div>
      ))}
      <motion.figure className="sgp-photo" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: .5 }}>
        <img src={photo} alt={`${name} portresi`} width="400" height="400" />
      </motion.figure>
    </div>
  );
}

/** Ziyaretçinin kendi imzasını üretip indirebildiği araç. */
export function SignatureMaker({ initial = 'Recep Öztürk' }) {
  const [name, setName] = useState(initial);
  const [salt, setSalt] = useState(0);
  const sig = useMemo(() => makeSignature(name, { cols: 5, rows: 5, salt }), [name, salt]);
  const fileBase = (name.trim() || 'imza').toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]+/gi, '-');
  const download = (blob, ext) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${fileBase}-imza.${ext}`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const svgText = () => signatureSVG(sig, cssVarResolver());
  const dlSvg = () => download(new Blob([svgText()], { type: 'image/svg+xml' }), 'svg');
  const dlPng = () => {
    const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = 1000; c.height = 1000; c.getContext('2d').drawImage(img, 0, 0, 1000, 1000); c.toBlob(b => b && download(b, 'png')); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText());
  };
  return (
    <div className="sgm">
      <div className="sgm-grid" style={{ gridTemplateColumns: `repeat(${sig.cols}, 1fr)` }} aria-live="polite" aria-label={`${name} için üretilen imza`}>
        {sig.cells.map((c, i) => <Cell key={`${sig.seed}-${salt}-${i}`} c={c} interactive />)}
      </div>
      <div className="sgm-side">
        <label className="field"><span>İsmini yaz</span><input className="input sgm-input" value={name} maxLength={40} onChange={e => { setName(e.target.value); setSalt(0); }} placeholder="Adın soyadın" /></label>
        <p className="muted">Aynı isim her zaman aynı imzayı üretir — tıpkı bir parmak izi gibi. Hücrelere dokunup döndürebilir, varyasyon deneyebilirsin. Renkler sitenin o anki remix paletinden gelir.</p>
        <div className="sgm-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSalt(s => s + 1)}><Shuffle size={15} /> Varyasyon {salt ? `#${salt}` : ''}</button>
          <button type="button" className="btn btn-ink btn-sm" onClick={dlSvg}><Download size={15} /> SVG indir</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={dlPng}><ImageDown size={15} /> PNG indir</button>
        </div>
      </div>
    </div>
  );
}
