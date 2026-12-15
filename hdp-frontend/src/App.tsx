import { lazy, Suspense, useCallback, useEffect, useState } from 'react'; // 1. Add these imports

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyGrid } from './components/PropertyGrid';
import { PropertyDetailWrapper } from './components/PropertyDetailWrapper';
import { PropertyCatalog } from './components/PropertyCatalog';
import { AdditionalServices } from './components/AdditionalServices';
import { ScrollToTop } from './components/ScrollToTop';
import { AboutUs } from './components/AboutUs';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { WelcomeModal } from './components/WelcomeModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';

const AdminLogin = lazy(() =>
  import('./components/admin/AdminLogin').then((m) => ({ default: m.AdminLogin }))
);
const AdminDashboard = lazy(() =>
  import('./components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const PropertyCalendarPage = lazy(() =>
  import('./components/admin/PropertyCalendarPage').then((m) => ({ default: m.PropertyCalendarPage }))
);

const WELCOME_MODAL_STORAGE_KEY = 'hpd-welcome-modal-seen';

const AppContent = () => {
  const location = useLocation();

  // 1. ADD THIS: Define the API base URL for deployment
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';
  
  const [realProperties, setRealProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminPage) return;

    try {
      setShowWelcomeModal(!window.localStorage.getItem(WELCOME_MODAL_STORAGE_KEY));
    } catch {
      // Keep the welcome message available when browser storage is unavailable.
      setShowWelcomeModal(true);
    }
  }, [isAdminPage]);

  const dismissWelcomeModal = useCallback(() => {
    try {
      window.localStorage.setItem(WELCOME_MODAL_STORAGE_KEY, 'true');
    } catch {
      // The modal still closes for this visit if storage access is blocked.
    }

    setShowWelcomeModal(false);
  }, []);

  useEffect(() => {
    const fetchPublicProperties = async () => {
      try {
        // 2. UPDATE THIS: Use backticks and the API_BASE variable
        const response = await fetch(`${API_BASE}/api/properties`);
        const data = await response.json();
        setRealProperties(data);
      } catch (error) {
        console.error("Error fetching properties for the front-end:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProperties();
  }, [API_BASE]); // Added API_BASE to dependencies

  return (
    <div className="relative min-h-screen bg-white font-sans text-slate-900">
      {!isAdminPage && <Navbar />}
      {!isAdminPage && <WelcomeModal isOpen={showWelcomeModal} onClose={dismissWelcomeModal} />}
      {!isAdminPage && <WhatsAppFloat />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <main>
            <Hero />
            <div id="properties">
              <PropertyGrid properties={realProperties} isLoading={loading} />
            </div>

            <section id="about" className="bg-slate-50 py-24 px-6 text-center">
              {/* ... Keep your AboutUs logic */}
            </section>
          </main>
        } />

        <Route path="/catalog" element={<PropertyCatalog properties={realProperties} isLoading={loading} />} />
        <Route path="/services" element={<AdditionalServices />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/property/:slug" element={<PropertyDetailWrapper />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
              <AdminLogin />
            </Suspense>
          }
        />

        {/* Protected admin routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/admin/dashboard"
            element={
              <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
                <AdminDashboard />
              </Suspense>
            }
          />
          <Route
            path="/admin/calendar/:id"
            element={
              <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
                <PropertyCalendarPage />
              </Suspense>
            }
          />
        </Route>

      </Routes>

      {/* 3. Conditionally show Footer */}
      {!isAdminPage && (
        <footer className="border-t border-gray-100 py-12 px-6 text-center text-xs uppercase tracking-widest text-slate-400">
          © 2026 Hospedaje por Dias.
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;