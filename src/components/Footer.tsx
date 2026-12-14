import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';

export function Footer() {
  return (
    <footer className="border-t border-[#E7E5E0] dark:border-[#24242E] bg-white dark:bg-[#131318] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajMusicBox Home" className="inline-flex">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-sm">
              Smart Music Tools for Everyone. Fast, reliable browser-based music calculators,
              rhythm utilities, audio engineering math, and practice tools built for musicians,
              producers, students, and educators.
            </p>
            <p className="text-xs font-mono text-[#737373] dark:text-[#71717A]">
              rajmusicbox.online
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F5F5F7] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#525252] dark:text-[#A1A1AA]">
              <li>
                <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/tools/bpm-counter" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  BPM Counter
                </Link>
              </li>
              <li>
                <Link to="/tools/metronome" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Metronome
                </Link>
              </li>
              <li>
                <Link to="/tools/frequency-to-note" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Frequency to Note
                </Link>
              </li>
            </ul>
          </div>

          {/* Tool Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F5F5F7] mb-4">
              Tool Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#525252] dark:text-[#A1A1AA]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F5F5F7] mb-4">
              About &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#525252] dark:text-[#A1A1AA]">
              <li>
                <Link to="/about" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/advertising-policy" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
                  Advertising Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EFECE5] dark:border-[#24242E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373] dark:text-[#8E8E9A]">
          <p>© 2026 RajMusicBox. All Rights Reserved.</p>
          <p>Built for musicians, producers, students, and audio engineers worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
