import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChamadoFormPage from './pages/ChamadoFormPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/chamados"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chamados/novo"
            element={
              <ProtectedRoute>
                <ChamadoFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chamados/:id/editar"
            element={
              <ProtectedRoute>
                <ChamadoFormPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/chamados" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
