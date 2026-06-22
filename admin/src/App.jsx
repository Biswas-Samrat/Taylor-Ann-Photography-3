import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ui/ProtectedRoute';
import PageLoader from './components/ui/PageLoader';

const LoginPage        = lazy(() => import('./pages/LoginPage'));
const DashboardPage    = lazy(() => import('./pages/DashboardPage'));
const BookingsPage     = lazy(() => import('./pages/BookingsPage'));
const GalleryPage      = lazy(() => import('./pages/GalleryPage'));
const BlogsPage        = lazy(() => import('./pages/BlogsPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ContactsPage     = lazy(() => import('./pages/ContactsPage'));
const SettingsPage     = lazy(() => import('./pages/SettingsPage'));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"    element={<DashboardPage />} />
              <Route path="/bookings"     element={<BookingsPage />} />
              <Route path="/gallery"      element={<GalleryPage />} />
              <Route path="/blogs"        element={<BlogsPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/contacts"     element={<ContactsPage />} />
              <Route path="/settings"     element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
