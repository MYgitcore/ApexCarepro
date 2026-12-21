import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
const AdminLogin = lazy(() => import('./AdminLogin'));
const AdminDashboard = lazy(() => import('./AdminDashboard'));
export default function AdminShell() {
  return (
    <AuthProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route index element={<AdminLogin />} />
          <Route path="dashboard/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
