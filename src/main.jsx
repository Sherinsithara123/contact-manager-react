import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Loads global reset first
import './App.css';   // Loads your custom design second

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
