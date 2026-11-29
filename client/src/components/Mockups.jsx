import React, { useState } from 'react';
import { domainOf, initials, screenshotUrl, mobileShotUrl, tabletShotUrl } from '../lib/projects';

// Tüm maketler, sitelerin canlı hâlinden alınmış gerçek ilk ekran görüntülerini gösterir.

/** Görsel yüklenene ya da yüklenemezse gösterilen sade poster (uydurma görsel üretmez). */
function Poster({ project }) {
  return (
    <div className="mk-poster" aria-hidden="true">
      <b>{initials(project.title)}</b>
      <span>{domainOf(project.url)}</span>
    </div>
  );
}

function Shot({ src, alt, eager }) {
  const [state, setState] = useState('load');
  if (!src || state === 'err') return null;
  return <img className={`mk-img ${state === 'ok' ? 'is-ok' : ''}`} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setState('ok')} onError={() => setState('err')} />;
}

/** Tarayıcı çerçevesi — masaüstü ilk ekranı. hover: üzerine gelince yavaşça yakınlaşıp kayar. */
export function BrowserMock({ project, eager = false, ratio = '16 / 10', hover = false, className = '' }) {
  return (
    <div className={`mk-browser ${hover ? 'mk-hover' : ''} ${className}`}>
      <div className="mk-bar" aria-hidden="true">
        <span className="mk-dots"><i /><i /><i /></span>
        <span className="mk-url"><i className="mk-lock" />{domainOf(project.url)}</span>
      </div>
      <div className="mk-screen" style={{ aspectRatio: ratio }}>
        <Poster project={project} />
        <Shot src={screenshotUrl(project.url, { width: 1200, crop: 750 })} alt={`${project.title} — masaüstü görünüm`} eager={eager} />
      </div>
    </div>
  );
}

/** Tablet çerçevesi — 820px görünüm. */
export function TabletMock({ project, eager = false, className = '' }) {
  return (
    <div className={`mk-tablet ${className}`}>
      <div className="mk-tablet-screen">
        <Poster project={project} />
        <Shot src={tabletShotUrl(project.url)} alt={`${project.title} — tablet görünüm`} eager={eager} />
      </div>
    </div>
  );
}

/** Telefon çerçevesi — 390px görünüm. */
export function PhoneMock({ project, eager = false, className = '' }) {
  return (
    <div className={`mk-phone ${className}`}>
      <span className="mk-notch" aria-hidden="true" />
      <div className="mk-phone-screen">
        <Poster project={project} />
        <Shot src={mobileShotUrl(project.url)} alt={`${project.title} — mobil görünüm`} eager={eager} />
      </div>
    </div>
  );
}
