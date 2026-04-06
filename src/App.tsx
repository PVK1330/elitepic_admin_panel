import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './components/layout';
import { LoginPage, ForgotPasswordPage, ResetPasswordPage } from './pages/auth';
import { DashboardPage } from './pages/dashboard';
import { CasesPage } from './pages/cases';
import { BusinessesPage } from './pages/businesses';
import { CandidatesPage } from './pages/candidates';
import { CaseworkersPage } from './pages/caseworkers';
import { FinancePage } from './pages/finance';
import { ReportsPage } from './pages/reports';
import { NotificationsPage } from './pages/notifications';
import { SettingsPage } from './pages/settings';
import { AuditPage } from './pages/audit';

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/" replace />
          ) : (
            <LoginPage />
          )
        }
      />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="cases" element={<CasesPage />} />
        <Route path="businesses" element={<BusinessesPage />} />
        <Route path="candidates" element={<CandidatesPage />} />
        <Route path="caseworkers" element={<CaseworkersPage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="audit" element={<AuditPage />} />
      </Route>

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
