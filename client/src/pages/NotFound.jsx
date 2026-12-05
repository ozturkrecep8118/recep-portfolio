import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../lib/content';
import { useSeo } from '../lib/util';

export default function NotFound() {
  const { content: c } = useContent();
  useSeo({ title: `Sayfa bulunamadı | ${c.profile.name}`, description: 'Aradığınız sayfa bulunamadı.' });
  return (
    <section className="page-head">
        <div className="page-glow" aria-hidden="true" />
      <div className="wrap">
        <p className="mono hero-kicker anim-up">// 404</p>
        <h1 className="anim-up" style={{ '--d': '80ms' }}>Sayfa bulunamadı</h1>
        <p className="hero-summary anim-up" style={{ '--d': '160ms' }}>Adres değişmiş ya da hiç var olmamış olabilir.</p>
        <Link to="/" className="btn btn-primary">Ana sayfaya dön</Link>
      </div>
    </section>
  );
}
