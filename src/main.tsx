import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './core/entrypoint';
import './i18n';
import './scss/app.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
