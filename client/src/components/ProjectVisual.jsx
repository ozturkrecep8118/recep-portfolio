import React, { useState } from 'react';
import { domainOf, faviconUrl, initials, screenshotUrl, sectorOf, sectorColor } from '../lib/projects';

export function ProjectLogo({ project, size = 40 }) {
  const [err, setErr] = useState(false);
  const src = faviconUrl(project.url);
  return (
    <span className="project-logo" style={{ width: size, height: size }}>
      {!err && src
        ? <img src={src} alt="" width={size * 0.56} height={size * 0.56} loading="lazy" decoding="async" onError={() => setErr(true)} />
        : <b>{initials(project.title)}</b>}
    </span>
  );
}

/** Proje ekran görüntüsü. Görsel yüklenene kadar sektör renginde, baş harfli bir poster gösterilir. */
export default function ProjectVisual({ project, eager = false, crop = 750, width = 1200, className = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  const src = screenshotUrl(project.url, { width, crop });
  const sector = sectorOf(project);
  return (
    <div className={`shot ${loaded ? 'is-loaded' : ''} ${className}`} style={{ '--sc': sectorColor(sector), aspectRatio: `${width} / ${crop}` }}>
      <div className="shot-poster" aria-hidden="true">
        <span className="shot-initials">{initials(project.title)}</span>
        <span className="shot-domain">{domainOf(project.url)}</span>
      </div>
      {!err && src && (
        <img src={src} alt={`${project.title} web sitesi ekran görüntüsü`} width={width} height={crop}
          loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setLoaded(true)} onError={() => setErr(true)} />
      )}
    </div>
  );
}
