import React from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../components/Seo';
import { nav } from '../data/site';

export default function NotFoundPage() {
  useSeo({ title: 'Sayfa bulunamadı | Recep Öztürk', description: 'Aradığınız sayfa bulunamadı.' });
  return (
    <section className="page-hero nf">
      <div className="wrap">
        <span className="kicker">Hata 404</span>
        <h1 className="display-xl nf-title">Dört<span className="serif">yüz</span>dört.</h1>
        <p className="lead">Bu sayfa ya taşındı ya da hiç var olmadı. Belki bunlardan biri işinize yarar:</p>
        <div className="nf-links">
          <Link to="/" className="btn btn-ink">Ana sayfa</Link>
          
          {nav.map(l => <Link key={l.to} to={l.to} className="chip">{l.label}</Link>)}
        </div>
      </div>
    </section>
  );
}
