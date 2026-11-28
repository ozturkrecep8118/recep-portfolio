import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { domainOf, faviconUrl, initials, screenshotUrl } from '../lib/projects';

export function ProjectLogo({ project, size=44 }) {
  const [err, setErr] = useState(false);
  const src = faviconUrl(project.url);
  const ini = initials(project.title);
  return (
    <div className="project-logo" style={{width:size,height:size,borderRadius:Math.max(10,size*0.27)}}>
      {!err && src ? <img src={src} alt="" loading="lazy" onError={()=>setErr(true)} style={{width:size*0.55,height:size*0.55}}/> : <div className="logo-fallback">{ini}</div>}
    </div>
  );
}

export default function ProjectVisual({ project, className='', eager=false }) {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  const src = screenshotUrl(project.url);
  const d = domainOf(project.url);
  const ini = initials(project.title);
  return (
    <div className={`project-visual ${className}`}>
      <div className="browser-mock">
        <div className="browser-bar">
          <div className="browser-dots"><span/><span/><span/></div>
          <div className="browser-url"><Globe size={12}/><span>{d || 'proje'}</span></div>
        </div>
        <div className="browser-screen">
          <div className="mock-content">
            <div className="mock-top">
              <div className="mock-brand"><ProjectLogo project={project} size={38} /><div><strong>{project.title}</strong><span>{project.type}</span></div></div>
              <div className="mock-pill">Canlı Proje</div>
            </div>
            <div className="mock-body">
              <div className="mock-left">
                <div className="mock-line lg"></div>
                <div className="mock-line"></div>
                <div className="mock-line sm"></div>
                <div className="mock-btns"><span></span><span className="ghost"></span></div>
              </div>
              <div className="mock-right"><div className="mock-panel"><div className="mock-ui-a"></div><div className="mock-ui-b"></div><div className="mock-ui-c"></div></div></div>
            </div>
          </div>
          {!err && src && <img src={src} alt={`${project.title} önizleme`} loading={eager?'eager':'lazy'} onLoad={()=>setLoaded(true)} onError={()=>setErr(true)} className={`shot ${loaded?'loaded':''}`} />}
        </div>
      </div>
    </div>
  );
}
