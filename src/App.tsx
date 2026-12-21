import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';
import MoneyPage from './components/MoneyPage';
import ServicesPage from './components/ServicesPage';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import CookieConsent from './components/CookieConsent';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy load pages
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPostDetail = lazy(() => import('./pages/BlogPostDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const AdminShell = lazy(() => import('./pages/AdminShell'));
const NotFound = lazy(() => import('./pages/NotFound'));

function AppContent() {

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<MoneyPage route="/" />} />
            <Route path="/about" element={<MoneyPage route="/about/" />} />
            <Route path="/about/" element={<MoneyPage route="/about/" />} />
            <Route path="/air-duct-cleaning-houston" element={<MoneyPage route="/air-duct-cleaning-houston/" />} />
            <Route path="/air-duct-cleaning-houston/" element={<MoneyPage route="/air-duct-cleaning-houston/" />} />
            <Route path="/dryer-vent-cleaning-houston" element={<MoneyPage route="/dryer-vent-cleaning-houston/" />} />
            <Route path="/dryer-vent-cleaning-houston/" element={<MoneyPage route="/dryer-vent-cleaning-houston/" />} />
            <Route path="/air-duct-cleaning-cost-houston" element={<MoneyPage route="/air-duct-cleaning-cost-houston/" />} />
            <Route path="/air-duct-cleaning-cost-houston/" element={<MoneyPage route="/air-duct-cleaning-cost-houston/" />} />
            <Route path="/commercial-air-duct-cleaning" element={<MoneyPage route="/commercial-air-duct-cleaning/" />} />
            <Route path="/commercial-air-duct-cleaning/" element={<MoneyPage route="/commercial-air-duct-cleaning/" />} />
            <Route path="/hvac-restoration-houston" element={<MoneyPage route="/hvac-restoration-houston/" />} />
            <Route path="/hvac-restoration-houston/" element={<MoneyPage route="/hvac-restoration-houston/" />} />
            <Route path="/coil-cleaning-houston" element={<MoneyPage route="/coil-cleaning-houston/" />} />
            <Route path="/coil-cleaning-houston/" element={<MoneyPage route="/coil-cleaning-houston/" />} />
            <Route path="/indoor-air-quality-testing-houston" element={<MoneyPage route="/indoor-air-quality-testing-houston/" />} />
            <Route path="/indoor-air-quality-testing-houston/" element={<MoneyPage route="/indoor-air-quality-testing-houston/" />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/privacy/" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/terms/" element={<TermsOfService />} />
            <Route path="/admin-ddk/*" element={<AdminShell />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <StickyMobileBar />
      <ScrollToTopButton />
      <CookieConsent />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
