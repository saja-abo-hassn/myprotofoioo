import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LocalizationProvider } from './hooks/useLocalization';
import { ThemeProvider } from './hooks/useTheme';

// Register Service Worker for PWA/Offline functionality
const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    // We use an absolute path to prevent any ambiguity about the service worker's location,
    // which can help avoid cross-origin registration errors.
    const swUrl = `${window.location.origin}/sw.js`;
    navigator.serviceWorker.register(swUrl)
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      })
      .catch(error => {
        console.log('ServiceWorker registration failed: ', error);
      });
  }
};

// To prevent the "The document is in an invalid state" error, we ensure
// the service worker is registered only when the document is ready. This is a more
// robust approach than registering immediately or only listening for 'load'.
if (document.readyState === 'complete') {
  registerServiceWorker();
} else {
  window.addEventListener('load', registerServiceWorker);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <LocalizationProvider>
        <App />
      </LocalizationProvider>
    </ThemeProvider>
  </React.StrictMode>
);