import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DaterLayout from '../layouts/DaterLayout';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';

import Dashboard from '../pages/dater/Dashboard';
import Profile from '../pages/dater/Profile';
import Photos from '../pages/dater/Photos';
import Preferences from '../pages/dater/Preferences';
import Discover from '../pages/dater/Discover';
import Likes from '../pages/dater/Likes';
import Matches from '../pages/dater/Matches';
import Messages from '../pages/dater/Messages';
import Engage from '../pages/dater/Engage';
import Guardian from '../pages/dater/Guardian';
import Notifications from '../pages/dater/Notifications';
import Settings from '../pages/dater/Settings';

import RoleGuard from '../components/auth/RoleGuard';
import { USER_ROLES } from '../services/mockAuthService';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing & Auth Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Dater Panel Routes */}
      <Route
        path="/dater"
        element={
          <RoleGuard allowedRoles={[USER_ROLES.DATER]}>
            <DaterLayout />
          </RoleGuard>
        }
      >
        <Route index element={<Navigate to="/dater/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="photos" element={<Photos />} />
        <Route path="preferences" element={<Preferences />} />
        <Route path="discover" element={<Discover />} />
        <Route path="likes" element={<Likes />} />
        <Route path="matches" element={<Matches />} />
        <Route path="messages" element={<Messages />} />
        <Route path="engage" element={<Engage />} />
        <Route path="guardian" element={<Guardian />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dater/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
