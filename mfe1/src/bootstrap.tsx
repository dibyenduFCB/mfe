import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// This bootstrap file handles standalone execution
const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<App />);
}

