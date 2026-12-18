import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './AuthContext';
import { DesignProvider } from './designs/DesignContext';
import { LangProvider } from './lang/LangContext';
import './content/styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <DesignProvider>
        <LangProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </LangProvider>
      </DesignProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
