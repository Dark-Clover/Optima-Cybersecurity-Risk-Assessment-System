import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './Web App.tsx';
import './index.css';
import { demoLogger } from './utils/demoLogger';

// Display system information in console for evaluators
demoLogger.system.info();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
