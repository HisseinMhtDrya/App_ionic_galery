import { jsx as _jsx } from "react/jsx-runtime";
import { defineCustomElements } from "@ionic/pwa-elements/loader";
// Appeler la fonction pour définir les éléments personnalisés
defineCustomElements(window);
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
const container = document.getElementById('root');
const root = createRoot(container);
root.render(_jsx(React.StrictMode, { children: _jsx(App, {}) }));
