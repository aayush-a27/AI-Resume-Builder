import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/features/landing';
import { DashboardPage } from '@/features/dashboard';
import { BuilderPage } from '@/features/builder';
import { AuthPage } from '@/features/auth';
import { ProtectedRoute } from '@/components/layout';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/builder" element={<ProtectedRoute><BuilderPage /></ProtectedRoute>} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
