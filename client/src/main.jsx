import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ContentProvider } from './lib/content';
import { initAccent } from './lib/accent';
import './styles.css';

initAccent();

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Eski HashRouter adreslerini (ör. /#/projeler) temiz adreslere taşı.
if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', base + window.location.hash.slice(1));

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={base}>
      <ContentProvider>
        <App />
      </ContentProvider>
    </BrowserRouter>
  </React.StrictMode>
);
