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
      <header className="sticky top-0 z-50 w-full h-16 border-b border-[#E6DEFA]/90 dark:border-[#261C40] bg-[#F8F5FF]/92 dark:bg-[#100B1D]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          <Link
            to="/"
            aria-label="RajMusicBox Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] rounded-lg"
          >
            <BrandLogo size="md" />
          </Link>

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
                      ? 'text-[#7C3AED] dark:text-[#A855F7] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[#7C3AED] dark:after:bg-[#06B6D4]'
                      : 'text-[#4C1D95]/80 dark:text-[#C5B8E0] hover:text-[#24133D] dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search music tools"
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-sm text-[#5B4B75] dark:text-[#C5B8E0] hover:border-[#7C3AED] hover:text-[#24133D] dark:hover:border-[#A855F7] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">Search tools</span>
              <kbd className="hidden xl:inline-block font-mono text-[11px] text-[#7A6A94] dark:text-[#8E7FB0] ml-1">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-[#4C1D95] dark:text-[#E5DCF8] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#F8F5FF] dark:bg-[#100B1D] border-t border-[#E6DEFA] dark:border-[#261C40] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-5 py-6 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#A855F7]/20 dark:text-[#E5DCF8]'
                      : 'text-[#24133D] dark:text-[#F5F2FF] hover:bg-[#EDE6FC] dark:hover:bg-[#1A132D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-4 pt-5 border-t border-[#E6DEFA] dark:border-[#261C40]">
              <p className="px-4 text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2] mb-3">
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

      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search RajMusicBox tools"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-[#100B1D]/60 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#160F29] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                Find a music or audio tool
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-mono text-[#5B4B75] hover:text-[#24133D] dark:text-[#B9ADD2] dark:hover:text-white px-2 py-1 rounded-md border border-[#DDD2FA] dark:border-[#342657] cursor-pointer"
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
