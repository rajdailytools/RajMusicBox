import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HILLTOP_SCRIPT_SRC =
  '//puzzled-society.com/b/XjVls.d/G/li0fYdWKcu/YeGmD9wuDZsUOl/kzPCT/cX3EMyjJk-1IO-D/UztENnzucIynOZTDUd4aORQw';

interface HilltopScriptElement extends HTMLScriptElement {
  settings?: Record<string, unknown>;
}

// Module-level singleton guard prevents duplicate injection across React StrictMode,
// re-renders, component remounts, and client-side navigation.
let hilltopInitialized = false;

function isEligiblePublicRoute(pathname: string): boolean {
  if (pathname === '/') return true;
  if (pathname === '/tools' || pathname.startsWith('/tools/')) return true;
  if (pathname === '/categories' || pathname.startsWith('/categories/')) return true;
  if (pathname === '/guides' || pathname.startsWith('/guides/')) return true;
  if (pathname === '/about-founder' || pathname === '/about-founder/') return true;
  if (pathname === '/about' || pathname === '/about/' || pathname === '/contact' || pathname === '/contact/') return true;
  return false;
}

function injectHilltopAdsOnce(): void {
  if (typeof document === 'undefined' || hilltopInitialized) return;

  // Secondary DOM guard in case the script is already present
  const existing = document.querySelector(
    'script[data-hilltopads="primary"], script[src*="puzzled-society.com/b/XjVls.d"]'
  );
  if (existing) {
    hilltopInitialized = true;
    return;
  }

  hilltopInitialized = true;

  try {
    (function (ruvzlic: Record<string, unknown>) {
      const d = document;
      const s = d.createElement('script') as HilltopScriptElement;
      const l = d.currentScript || d.scripts[d.scripts.length - 1];
      s.settings = ruvzlic || {};
      s.src = HILLTOP_SCRIPT_SRC;
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      s.setAttribute('data-hilltopads', 'primary');
      s.onerror = () => {
        // Fail silently if blocked by network or ad blocker so music tools stay unaffected
      };

      if (l && l.parentNode) {
        l.parentNode.insertBefore(s, l);
      } else {
        (d.body || d.documentElement)?.appendChild(s);
      }
    })({});
  } catch {
    // Keep app and audio playback completely resilient on any injection error
  }
}

export function HilltopAdsScript() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (hilltopInitialized || !isEligiblePublicRoute(pathname)) return;

    let cancelled = false;

    // Defer slightly after initial paint and staggered after Monetag to avoid blocking render
    const timer = window.setTimeout(() => {
      if (!cancelled) {
        injectHilltopAdsOnce();
      }
    }, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
