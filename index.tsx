import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LocalizationProvider } from './hooks/useLocalization';
import { ThemeProvider } from './hooks/useTheme';

const rootElement = document.getElementById('root');
if (rootElement) {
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
}
