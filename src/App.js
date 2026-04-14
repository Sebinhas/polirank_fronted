import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import '@/App.css';

import ErrorBoundary from './components/ErrorBoundary';
import Landing from './pages/Landing';
import Home from './pages/Home';
import ProfesorDetalle from './pages/ProfesorDetalle';
import CrearResena from './pages/CrearResena';
import Admin from './pages/Admin';
import Perfil from './pages/Perfil';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" replace />;
};

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  
  if (!token) return <Navigate to="/" replace />;
  if (usuario.rol !== 'admin') return <Navigate to="/home" replace />;
  
  return children;
};

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profesor/:id"
            element={
              <ProtectedRoute>
                <ProfesorDetalle />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profesor/:id/resenar"
            element={
              <ProtectedRoute>
                <CrearResena />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      </ErrorBoundary>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
