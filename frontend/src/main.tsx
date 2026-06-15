import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: { background: '#1A1A1A', color: '#fff', border: '1px solid #F97316' },
        success: { iconTheme: { primary: '#F97316', secondary: '#fff' } },
      }}
    />
  </React.StrictMode>
);
