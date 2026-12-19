import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';

export function Footer() {
  return (
    <footer className="border-t border-[#E6DEFA] dark:border-[#261C40] bg-white dark:bg-[#140E24] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" aria-label="RajMusicBox Home" className="inline-flex">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm font-semibold text-[#4C1D95] dark:text-[#06B6D4]">
              Create Music. Edit Audio. Sound Better.
            </p>
            <p className="text-sm leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2] max-w-sm">
              International browser-based music, audio editing, sound analysis, recording, and music productivity tools—processed locally on your device.
            </p>
            <div className="text-xs leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2] pt-1 space-y-0.5">
              <p>
                <strong className="text-[#24133D] dark:text-[#F5F2FF]">Part of RajToolBox Network</strong>
              </p>
              <p>Founded and owned by Raj Singh Sengar</p>
              <p className="font-mono text-[#7C3AED] dark:text-[#A855F7]">https://rajmusicbox.online</p>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
              Tool Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B4B75] dark:text-[#B9ADD2]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/tools" className="font-semibold text-[#7C3AED] dark:text-[#A855F7] hover:underline">
                  View All 36 Tools →
                </Link>
              </li>
            </ul>
          </div>

          {/* Regions */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
              Regions
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              {COUNTRIES.map((c) => (
                <li key={c.code}>
                  <Link
                    to={c.path}
                    className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors whitespace-nowrap"
                  >
                    <span className="mr-1.5" aria-hidden="true">{c.flag}</span>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
              About &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B4B75] dark:text-[#B9ADD2]">
              <li>
                <Link to="/about" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/advertising-policy" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
                  Advertising Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EDE6FC] dark:border-[#261C40] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B4B75] dark:text-[#A194BC]">
          <p>© 2026 RajMusicBox · Part of RajToolBox Network · Founded and owned by Raj Singh Sengar.</p>
          <p>Free browser-based music &amp; audio utilities worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
