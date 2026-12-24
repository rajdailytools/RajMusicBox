import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FOUNDER_EMAIL, PARENT_NETWORK_URL } from '../data/network';

export function Footer() {
  return (
    <footer className="border-t border-[#CBECE0] dark:border-[#00F5A0]/18 bg-[#E4F7F0] dark:bg-[#001614] mt-20 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" aria-label="RajMusicBox Home" className="inline-flex">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm font-bold text-[#007D58] dark:text-[#00F5A0]">
              Create Music. Edit Audio. Sound Better.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-sm">
              Browser-local music tools, audio utilities, and original audio technology guides—part of the RajToolBox Network.
            </p>
            <div className="pt-1 space-y-1 text-xs text-[#1B544B] dark:text-[#D8F5EE]/80">
              <p className="font-bold text-[#002420] dark:text-white">Parent Network</p>
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#007D58] dark:text-[#16E6E0] hover:underline inline-flex items-center gap-1"
              >
                <span>https://www.rajtoolbox.com/</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
              <li>
                <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-4">Founder</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
              <li>
                <Link to="/about" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/about-founder" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                  About Founder
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#F000B8] transition-colors">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Network */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-4">Our Network</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
              <li>
                <a
                  href={PARENT_NETWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors inline-flex items-center gap-1"
                >
                  <span>RajToolBox Network</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  to="/about#network"
                  className="hover:text-[#007D58] dark:hover:text-[#16E6E0] transition-colors"
                >
                  Explore All Websites
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-3">Contact</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
                <li>
                  <Link to="/contact" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${FOUNDER_EMAIL}`}
                    className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors inline-flex items-center gap-1.5 break-all text-xs font-mono"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{FOUNDER_EMAIL}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#002420] dark:text-white mb-3">Legal</h3>
              <ul className="space-y-2 text-xs text-[#1B544B] dark:text-[#D8F5EE]/85">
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
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#CBECE0] dark:border-[#00F5A0]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75">
          <p>© 2026 RajMusicBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>
            <a
              href={PARENT_NETWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors"
            >
              www.rajtoolbox.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
