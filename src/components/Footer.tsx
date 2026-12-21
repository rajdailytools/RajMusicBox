import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { CATALOG_TOOLS } from '../data/tools';

export function Footer() {
  return (
    <footer className="border-t border-[#CBECE0] dark:border-[#00F5A0]/18 bg-[#E4F7F0] dark:bg-[#001614] mt-20 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" aria-label="RajMusicBox Home" className="inline-flex">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm font-bold text-[#007D58] dark:text-[#00F5A0]">
              Create Music. Edit Audio. Sound Better.
            </p>
            <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-sm">
              International browser-based music, audio editing, conversion, recording, and sound analysis tools—processed locally on your device.
            </p>
            <div className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80 pt-1 space-y-0.5">
              <p>
                <strong className="text-[#002420] dark:text-white">Part of RajToolBox Network</strong>
              </p>
              <p>Founded and owned by Raj Singh Sengar</p>
              <p className="font-mono text-[#007D58] dark:text-[#16E6E0]">https://rajmusicbox.online</p>
            </div>
          </div>

          {/* All 15 Categories */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#002420] dark:text-white">
                15 Tool Categories
              </h3>
              <Link
                to="/tools"
                className="text-xs font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline"
              >
                All {CATALOG_TOOLS.length} Tools →
              </Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#1B544B] dark:text-[#D8F5EE]/85">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors line-clamp-1"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-4">
              <Link to="/countries" className="hover:text-[#00F5A0] transition-colors">
                Regions
              </Link>
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-xs text-[#1B544B] dark:text-[#D8F5EE]/85">
              {COUNTRIES.map((c) => (
                <li key={c.code}>
                  <Link
                    to={c.path}
                    className="hover:text-[#007D58] dark:hover:text-[#16E6E0] transition-colors whitespace-nowrap"
                  >
                    <span className="mr-1.5" aria-hidden="true">{c.flag}</span>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-4">
              About &amp; Policies
            </h3>
            <ul className="space-y-2 text-xs text-[#1B544B] dark:text-[#D8F5EE]/85">
              <li>
                <Link to="/saved" className="hover:text-[#F000B8] transition-colors">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/advertising-policy" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Advertising Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#CBECE0] dark:border-[#00F5A0]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75">
          <p>© 2026 RajMusicBox · Part of RajToolBox Network · Founded and owned by Raj Singh Sengar.</p>
          <p>Free browser-based music &amp; audio utilities worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
