import React from 'react';
import ReactDOM from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import App from './App';
import { CivicProvider } from './context/CivicContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './styles/theme.css';
import './styles/app.css';

// Register lightweight offline service worker on production web builds only
if (import.meta.env.PROD && !Capacitor.isNativePlatform() && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration optional
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <CivicProvider>
        <App />
      </CivicProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
