import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardIndex from './pages/dashboard/DashboardIndex';
import HealthScore from './pages/dashboard/HealthScore';
import Medicines from './pages/dashboard/Medicines';
import AIChat from './pages/dashboard/AIChat';
import Calendar from './pages/dashboard/Calendar';
import Reports from './pages/dashboard/Reports';
import Reminders from './pages/dashboard/Reminders';
import Settings from './pages/dashboard/Settings';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center gradient-hero">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
        <p className="text-white/70 text-sm">Loading NexCareX...</p>
      </div>
    </div>
  );
  return user ? children : <Navigate to="/login" replace />;
};

const PublicOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected dashboard */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<DashboardIndex />} />
        <Route path="health" element={<HealthScore />} />
        <Route path="medicines" element={<Medicines />} />
        <Route path="chat" element={<AIChat />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="reports" element={<Reports />} />
        <Route path="reminders" element={<Reminders />} />
        <Route path="settings" element={<Settings />} />
        {/* Fallback for role-specific routes */}
        <Route path="elderly" element={<DashboardIndex />} />
        <Route path="patients" element={<DashboardIndex />} />
        <Route path="users" element={<DashboardIndex />} />
        <Route path="alerts" element={<Reminders />} />
        <Route path="analytics" element={<Reports />} />
        <Route path="notifications" element={<Reminders />} />
        <Route path="ml-models" element={<DashboardIndex />} />
        <Route path="security" element={<Settings />} />
        <Route path="system" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              style: { borderRadius: '12px', fontSize: '14px', fontWeight: '500' },
              success: { style: { background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0' } },
              error: { style: { background: '#FEF2F2', color: '#991B1B', border: '1px solid #FECACA' } },
            }}
          />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
