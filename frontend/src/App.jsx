import { Outlet, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/layout/ProtectedRoute';
import GuestRoute from './components/layout/GuestRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardOverviewPage from './pages/DashboardOverviewPage';
import LinksPage from './pages/LinksPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import PublicProfilePage from './pages/PublicProfilePage';
import NotFoundPage from './pages/NotFoundPage';

const AppShell = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Routes>
        {/* App shell routes with Navbar */}
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverviewPage />} />
            <Route path="links" element={<LinksPage />} />
            <Route path="settings" element={<ProfileSettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Clean public link-in-bio page without SaaS Navbar */}
        <Route path="/:username" element={<PublicProfilePage />} />
      </Routes>
    </div>
  );
};

export default App;
