import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/pages.css';
import App from './App.jsx';
import { ProgressProvider } from './store/ProgressContext.jsx';
import { ToastProvider } from './components/Toast.jsx';

// HashRouter để chạy được trên GitHub Pages mà không cần cấu hình 404
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ProgressProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ProgressProvider>
    </HashRouter>
  </React.StrictMode>
);
