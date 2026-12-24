import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface MonetagZoneConfig {
  name: string;
  zone: string;
  src: string;
}

const MONETAG_ZONES: readonly MonetagZoneConfig[] = [
  {
    name: 'in-page-push',
    zone: '12490292',
    src: 'https://nap5k.com/tag.min.js',
  },
  {
    name: 'vignette-banner',
    zone: '12490296',
    src: 'https://n6wxm.com/vignette.min.js',
  },
] as const;

// Module-level singleton guard prevents duplicate injection across React StrictMode,
// re-renders, component remounts, and client-side route transitions.
const initializedZones = new Set<string>();

function isEligiblePublicRoute(pathname: string): boolean {
  if (pathname === '/') return true;
  if (pathname === '/tools' || pathname.startsWith('/tools/')) return true;
  if (pathname === '/categories' || pathname.startsWith('/categories/')) return true;
  if (pathname === '/guides' || pathname.startsWith('/guides/')) return true;
  if (pathname === '/about-founder' || pathname === '/about-founder/') return true;
  if (pathname === '/about' || pathname === '/about/' || pathname === '/contact' || pathname === '/contact/') return true;
  return false;
}

function injectMonetagZoneOnce(config: MonetagZoneConfig): void {
  if (typeof document === 'undefined') return;
  if (initializedZones.has(config.zone)) return;

  // Secondary DOM guard in case script already exists
  const existing = document.querySelector(
    `script[data-zone="${config.zone}"], script[src="${config.src}"]`
  );
  if (existing) {
    initializedZones.add(config.zone);
    return;
  }

  const target = [document.documentElement, document.body].filter(Boolean).pop();
  if (!target) return;

  initializedZones.add(config.zone);

  try {
    const script = document.createElement('script');
    script.async = true;
    script.dataset.zone = config.zone;
    script.src = config.src;
    script.onerror = () => {
      // Fail silently if blocked by network or ad blocker so music tools stay unaffected
    };
    target.appendChild(script);
  } catch {
    // Keep app and audio playback completely resilient on any injection error
  }
}

export function MonetagScripts() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isEligiblePublicRoute(pathname)) return;
    if (MONETAG_ZONES.every((z) => initializedZones.has(z.zone))) return;

    let cancelled = false;

    const loadAllZones = () => {
      if (cancelled) return;
      MONETAG_ZONES.forEach((zoneConfig) => {
        injectMonetagZoneOnce(zoneConfig);
      });
    };

    // Defer slightly after initial paint so first render and Web Audio setup are never blocked
    const timer = window.setTimeout(loadAllZones, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
