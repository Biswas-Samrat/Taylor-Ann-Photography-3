import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import PageLoader from './components/ui/PageLoader';

const HomePage      = lazy(() => import('./pages/HomePage'));
const AboutPage     = lazy(() => import('./pages/AboutPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ServicesPage  = lazy(() => import('./pages/ServicesPage'));
const BookingPage   = lazy(() => import('./pages/BookingPage'));
const ContactPage   = lazy(() => import('./pages/ContactPage'));
const BlogPage      = lazy(() => import('./pages/BlogPage'));
const BlogPostPage  = lazy(() => import('./pages/BlogPostPage'));
const NotFoundPage  = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/"           element={<HomePage />} />
            <Route path="/about"      element={<AboutPage />} />
            <Route path="/portfolio"  element={<PortfolioPage />} />
            <Route path="/services"   element={<ServicesPage />} />
            <Route path="/booking"    element={<BookingPage />} />
            <Route path="/contact"    element={<ContactPage />} />
            <Route path="/blog"       element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
