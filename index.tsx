
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { SoundProvider } from './hooks/useSound.tsx';
import { LogProvider } from './hooks/useLogs.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Não foi possível encontrar o elemento raiz.");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <SoundProvider>
      <LogProvider>
        <App />
      </LogProvider>
    </SoundProvider>
  </React.StrictMode>
);
