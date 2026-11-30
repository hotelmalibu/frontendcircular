import React from 'react';
import { createRoot } from 'react-dom/client';

// Estilos (mismo orden que el HTML original)
import './vendor/fontawesome/css/fontawesome.css';
import './vendor/fontawesome/css/all.css';
import './vendor/owlcarousel/owl.carousel.css';
import './vendor/owlcarousel/owl.theme.default.css';
import './css/aos.css';
import './css/bootstrap.css';
import './css/styles.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

