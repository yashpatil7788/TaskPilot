// In frontend/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx'; // 1. Import AuthProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router> {/* 2. Move Router here to be INSIDE AuthProvider */}
      <AuthProvider> {/* 3. Wrap your App */}
        <App />
      </AuthProvider>
    </Router>
  </React.StrictMode>
);