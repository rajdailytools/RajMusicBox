import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { CountryProvider } from './context/CountryContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MonetagScripts } from './components/MonetagScripts';
import { HilltopAdsScript } from './components/HilltopAdsScript';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CountryPage } from './pages/CountryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import {
  AdvertisingPolicyPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#C084FC]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
        Page not found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#52406E] dark:text-[#B9ADD2]">
        The page you requested could not be found on RajMusicBox. Explore our 36 music &amp; audio
        tools or return home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] transition-colors"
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
          <div className="min-h-screen flex flex-col bg-[#F8F5FF] text-[#24133D] dark:bg-[#100B1D] dark:text-[#F5F2FF] transition-colors duration-200">
            <Header />
            <main className="flex-1">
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
                <Route path="/country/:code" element={<CountryPage />} />
                <Route path="/country/:code/" element={<CountryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/" element={<AboutPage />} />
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
          </div>
        </BrowserRouter>
      </CountryProvider>
    </ThemeProvider>
  );
}
