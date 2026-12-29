// Purpose: Entry point of the React frontend app that mounts <App /> inside #root with BrowserRouter and global styles.
// Key dependencies: react-dom/client, react-router-dom, App.jsx, styles.css.
// Affects: Bootstraps the entire Sernite frontend application (loaded by Frontend/index.html).

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';
import './styles/tokens.css';
import './styles/motion.css';
import './styles/layout-uniform.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </React.StrictMode>
);
