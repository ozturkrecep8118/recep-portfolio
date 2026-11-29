import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initTheme } from './lib/theme';
import './styles/base.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/personal.css';
import './styles/showcase.css';
import './styles/demos.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Ziyaretçinin kayıtlı remix temasını ilk boyamadan önce uygula.
initTheme();

// Eski HashRouter adreslerini (ör. /#/projeler) yeni temiz adreslere taşı.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', base + window.location.hash.slice(1));
}
// GitHub Pages 404 yönlendirmesi: 404.html, istenen yolu ?p= ile buraya gönderir.
const p = new URLSearchParams(window.location.search).get('p');
if (p) window.history.replaceState(null, '', base + p);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
