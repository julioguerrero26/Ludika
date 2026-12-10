/**
 * @file main.tsx
 * Punto de entrada del cliente React. Monta el componente <App /> en el nodo
 * `#root` del DOM y activa `React.StrictMode` para resaltar problemas
 * potenciales durante el desarrollo. También carga los estilos globales.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Crea la raíz de React y renderiza la aplicación envuelta en StrictMode.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
