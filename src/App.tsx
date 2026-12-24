import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { CountryProvider } from './context/CountryContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { MonetagScripts } from './components/MonetagScripts';
import { HilltopAdsScript } from './components/HilltopAdsScript';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { AboutPage } from './pages/AboutPage';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { ContactPage } from './pages/ContactPage';
import {
  AdvertisingPolicyPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { CATALOG_TOOLS } from './data/tools';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 120);
        return () => window.clearTimeout(timer);
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="font-mono text-sm font-bold text-[#007D58] dark:text-[#00F5A0]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#002420] dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85">
        The page you requested could not be found on RajMusicBox. Explore our {CATALOG_TOOLS.length} music &amp; audio tools or return home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold hover:brightness-110 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rmb-glass text-sm font-bold text-[#002420] dark:text-white hover:border-[#00F5A0] transition-colors"
        >
          Explore All Tools
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CountryProvider>
        <BrowserRouter>
          <ScrollToTop />
          <MonetagScripts />
          <HilltopAdsScript />
          <div className="min-h-screen flex flex-col bg-[#EDFAF5] text-[#002420] dark:bg-[#001E1B] dark:text-white transition-colors duration-200">
            <Header />
            <main className="flex-1 pb-24 md:pb-0">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tools" element={<AllToolsPage />} />
                <Route path="/tools/" element={<AllToolsPage />} />
                <Route path="/tools/:slug" element={<ToolDetailPage />} />
                <Route path="/tools/:slug/" element={<ToolDetailPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/categories/" element={<CategoriesPage />} />
                <Route path="/categories/:slug" element={<CategoryDetailPage />} />
                <Route path="/categories/:slug/" element={<CategoryDetailPage />} />
                <Route path="/guides" element={<GuidesPage />} />
                <Route path="/guides/" element={<GuidesPage />} />
                <Route path="/guides/:slug" element={<GuideDetailPage />} />
                <Route path="/guides/:slug/" element={<GuideDetailPage />} />
                <Route path="/saved" element={<SavedToolsPage />} />
                <Route path="/saved/" element={<SavedToolsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/" element={<AboutPage />} />
                <Route path="/about-founder" element={<AboutFounderPage />} />
                <Route path="/about-founder/" element={<AboutFounderPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/contact/" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/terms-and-conditions/" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="/disclaimer/" element={<DisclaimerPage />} />
                <Route path="/advertising-policy" element={<AdvertisingPolicyPage />} />
                <Route path="/advertising-policy/" element={<AdvertisingPolicyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <BottomNav />
          </div>
        </BrowserRouter>
      </CountryProvider>
    </ThemeProvider>
  );
}
