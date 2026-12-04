import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../context/ThemeContext';
import { SearchBar } from './SearchBar';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-16 border-b border-[#E7E5E0]/90 dark:border-[#24242E] bg-[#FFFDF7]/92 dark:bg-[#0F0F12]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            aria-label="RajMusicBox Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] rounded-lg"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#7C3AED] dark:text-[#A78BFA] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[#7C3AED] dark:after:bg-[#A78BFA]'
                      : 'text-[#525252] dark:text-[#A1A1AA] hover:text-[#171717] dark:hover:text-[#F5F5F7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Functional Controls (Search, Theme Toggle, Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search music tools"
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] text-sm text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED]/60 hover:text-[#171717] dark:hover:border-[#A78BFA]/60 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">Search tools</span>
              <kbd className="hidden xl:inline-block font-mono text-[11px] text-[#737373] dark:text-[#71717A] ml-1">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] text-[#525252] dark:text-[#D4D4D8] hover:border-[#7C3AED]/60 hover:text-[#7C3AED] dark:hover:border-[#A78BFA]/60 dark:hover:text-[#A78BFA] flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] flex items-center justify-center transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#FFFDF7] dark:bg-[#0F0F12] border-t border-[#E7E5E0] dark:border-[#24242E] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-5 py-6 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#A78BFA]'
                      : 'text-[#171717] dark:text-[#F5F5F7] hover:bg-[#F5F2EB] dark:hover:bg-[#18181D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-4 pt-5 border-t border-[#E7E5E0] dark:border-[#24242E]">
              <p className="px-4 text-xs font-semibold text-[#737373] dark:text-[#A1A1AA] mb-3">
                Quick Tool Search
              </p>
              <SearchBar
                size="md"
                placeholder="Search tools..."
                onSelectResult={() => setMobileMenuOpen(false)}
              />
            </div>
          </nav>
        </div>
      )}

      {/* Command Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search RajMusicBox tools"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/45 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#E7E5E0] dark:border-[#2C2C36] bg-[#FFFDF7] dark:bg-[#14141A] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]">
                Find a music tool
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-mono text-[#737373] hover:text-[#171717] dark:text-[#A1A1AA] dark:hover:text-white px-2 py-1 rounded-md border border-[#E7E5E0] dark:border-[#2C2C36]"
              >
                ESC
              </button>
            </div>
            <SearchBar
              autoFocus
              size="lg"
              onSelectResult={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
