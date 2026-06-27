import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AppProvider } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';
import MainLayout from './components/layout/MainLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DevicesPage from './pages/DevicesPage';
import UsersPage from './pages/UsersPage';
import AuditPage from './pages/AuditPage';
import SettingsPage from './pages/SettingsPage';
import OrdersPage from './pages/OrdersPage';
import InventoryPage from './pages/InventoryPage';
import PackingPage from './pages/PackingPage';
import DeliveryPage from './pages/DeliveryPage';
import PurchasePage from './pages/PurchasePage';
import ChecklistPage from './pages/ChecklistPage';
import SuppliersPage from './pages/SuppliersPage';
import AnalyticsPage from './pages/AnalyticsPage';
import FleetPage from './pages/FleetPage';
import HrPage from './pages/HrPage';
import AttendancePage from './pages/AttendancePage';
import FinancePage from './pages/FinancePage';
import WalletPage from './pages/WalletPage';
import AiChatPage from './pages/AiChatPage';
import PredictionsPage from './pages/PredictionsPage';
import ProfitLossPage from './pages/ProfitLossPage';
import PermissionGuard from './components/rbac/PermissionGuard';
import { PERMISSIONS } from './config/roles';

// ── Protected Route ──
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p style={{ color: 'var(--text-tertiary)', fontWeight: 500 }}>Loading ZIRODEA BOS...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ── Public Route (redirect if already logged in) ──
function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}


// ── 404 Page ──
function NotFoundPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <p style={{ fontSize: '6rem', lineHeight: 1, marginBottom: 'var(--space-4)' }}>🔍</p>
      <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 900, marginBottom: 'var(--space-2)' }}>404</h1>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
        Page not found. The page you're looking for doesn't exist.
      </p>
      <a href="/dashboard" className="btn btn-primary">← Back to Dashboard</a>
    </div>
  );
}

// ── App Router ──
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />

      {/* Protected - Main Layout */}
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="devices" element={<DevicesPage />} />
        <Route path="users" element={
          <PermissionGuard permission={PERMISSIONS.USERS_VIEW}>
            <UsersPage />
          </PermissionGuard>
        } />
        <Route path="audit" element={
          <PermissionGuard permission={PERMISSIONS.AUDIT_VIEW}>
            <AuditPage />
          </PermissionGuard>
        } />
        <Route path="settings" element={
          <PermissionGuard permission={PERMISSIONS.SETTINGS_VIEW}>
            <SettingsPage />
          </PermissionGuard>
        } />

        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="packing" element={<PackingPage />} />
        <Route path="delivery" element={<DeliveryPage />} />
        <Route path="purchase" element={<PurchasePage />} />
        <Route path="checklist" element={<ChecklistPage />} />
        <Route path="suppliers" element={<SuppliersPage />} />
        <Route path="fleet" element={<FleetPage />} />
        <Route path="hr" element={<HrPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="profit-loss" element={<ProfitLossPage />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="ai-chat" element={<AiChatPage />} />
        <Route path="predictions" element={<PredictionsPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function AppWithTheme() {
  const { isDark } = useTheme();
  
  return (
    <AppProvider i18n={enTranslations} colorScheme={isDark ? 'dark' : 'light'}>
      <AppRoutes />
    </AppProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppWithTheme />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
