import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './App';
import './styles/global.css';
import './styles/course.css';

// HashRouter is deliberate: it lets deep links like /#/journal work on GitHub
// Pages with zero server configuration (no 404.html redirect needed). To switch
// to clean URLs later (e.g. on a custom domain), swap HashRouter -> BrowserRouter
// and add an SPA fallback for your host.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
