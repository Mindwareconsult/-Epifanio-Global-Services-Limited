import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import QuoteModal from './components/common/QuoteModal';
import WhatsAppWidget from './components/common/WhatsAppWidget';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const OurProcessPage = lazy(() => import('./pages/OurProcessPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Scroll to top automatically when navigating between pages
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] px-4 py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="w-10 h-10 border-4 border-[#D3DCE5] border-t-[#082757] rounded-full animate-spin mb-4" />
      <p className="font-tech text-xs uppercase tracking-widest text-[#082757] font-bold">
        Loading Epifanio Global Services...
      </p>
    </div>
  );
}

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setIsQuoteOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteOpen(false);
    setPreselectedService(undefined);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#4F575B] selection:bg-[#082757] selection:text-white font-sans">
        <ScrollToTop />

        {/* Persistent Global Header */}
        <Header onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Dynamic Route Pages (Route-level code splitting) */}
        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/about" element={<AboutPage onOpenQuoteModal={() => handleOpenQuote()} />} />
              <Route path="/services" element={<ServicesPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/services/:slug" element={<ServiceDetailPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/our-process" element={<OurProcessPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/projects" element={<ProjectsPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/gallery" element={<GalleryPage onOpenQuoteModal={() => handleOpenQuote()} />} />
              <Route path="/welding-training" element={<Navigate to="/our-process" replace />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage onOpenQuoteModal={handleOpenQuote} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              {/* Branded 404 page for unknown routes */}
              <Route path="*" element={<NotFoundPage onOpenQuoteModal={() => handleOpenQuote()} />} />
            </Routes>
          </Suspense>
        </main>

        {/* Persistent Global Footer */}
        <Footer onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Global Floating Interactive Features */}
        <WhatsAppWidget />
        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={handleCloseQuote}
          preselectedService={preselectedService}
        />
      </div>
    </BrowserRouter>
  );
}
