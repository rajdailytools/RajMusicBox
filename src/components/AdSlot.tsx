import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ADSTERRA_UNITS,
  AdsterraBannerFormat,
  AdsterraUnitFormat,
} from '../config/adsterra';

export type AdPlacementId =
  | 'home-after-featured'
  | 'home-native-guides'
  | 'tools-below-list'
  | 'category-between-tools'
  | 'category-after-tools'
  | 'tool-below-interface'
  | 'tool-sidebar-right'
  | 'tool-before-related';

export const ADSTERRA_ENABLED = true;

interface PlacementPolicy {
  desktop: AdsterraUnitFormat | null;
  mobile: AdsterraUnitFormat | null;
  minDesktopWidth?: number;
  minMobileWidth?: number;
  staggerMs: number;
}

/**
 * Placement matrix matching desktop & mobile guidelines:
 * - Desktop: 300x250 after meaningful content, Native Banner between/below listings,
 *   optional 160x300 in wide (>=1280px) sidebar away from audio controls, 160x600 disabled, 320x50 never on desktop.
 * - Mobile: 320x50 below intro/listings, Native Banner after meaningful content,
 *   300x250 only if width fits cleanly, 160x300 & 160x600 hidden and never loaded on mobile.
 * - Each page mounts at most ONE Native Banner container ID at any viewport size.
 */
const PLACEMENT_POLICIES: Record<AdPlacementId, PlacementPolicy> = {
  'home-after-featured': {
    desktop: '300x250',
    mobile: '320x50',
    staggerMs: 80,
  },
  'home-native-guides': {
    desktop: 'native',
    mobile: 'native',
    staggerMs: 220,
  },
  'tools-below-list': {
    desktop: 'native',
    mobile: 'native',
    staggerMs: 120,
  },
  'category-between-tools': {
    desktop: 'native',
    mobile: '320x50',
    staggerMs: 80,
  },
  'category-after-tools': {
    desktop: '300x250',
    mobile: 'native',
    staggerMs: 220,
  },
  'tool-below-interface': {
    desktop: '300x250',
    mobile: '320x50',
    staggerMs: 120,
  },
  'tool-sidebar-right': {
    desktop: '160x300',
    mobile: null,
    minDesktopWidth: 1280,
    staggerMs: 260,
  },
  'tool-before-related': {
    desktop: 'native',
    mobile: 'native',
    staggerMs: 320,
  },
};

function useViewportWidth(): number | null {
  const [width, setWidth] = useState<number | null>(() =>
    typeof window === 'undefined' ? null : window.innerWidth
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return width;
}

/**
 * Isolated iframe banner renderer for Adsterra atOptions units.
 * Rendering inside a dedicated iframe isolates window.atOptions per ad unit so multiple
 * banners never collide, React re-renders never inject duplicate scripts, and Web Audio
 * playback in the parent document is completely unaffected.
 */
function IsolatedBannerFrame({
  format,
  staggerMs,
}: {
  format: AdsterraBannerFormat;
  staggerMs: number;
}) {
  const unit = ADSTERRA_UNITS[format];
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), staggerMs);
    return () => window.clearTimeout(timer);
  }, [staggerMs, format]);

  const srcDoc = useMemo(() => {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${unit.width}px;
    height: ${unit.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${unit.key}',
    'format' : 'iframe',
    'height' : ${unit.height},
    'width' : ${unit.width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${unit.scriptSrc}"></script>
</body>
</html>`;
  }, [unit.height, unit.key, unit.scriptSrc, unit.width]);

  if (!unit.enabled) return null;

  return (
    <div
      style={{ width: `${unit.width}px`, height: `${unit.height}px` }}
      className="max-w-full overflow-hidden flex items-center justify-center rounded-lg bg-[#FAF8F2]/60 dark:bg-[#121217]/60"
    >
      {ready && (
        <iframe
          key={unit.key}
          title={`Advertisement ${unit.width}x${unit.height}`}
          srcDoc={srcDoc}
          width={unit.width}
          height={unit.height}
          scrolling="no"
          frameBorder="0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation"
          className="block border-0 overflow-hidden max-w-full"
        />
      )}
    </div>
  );
}

/**
 * Duplicate-safe Adsterra Native Banner loader.
 * Ensures the unique container ID exists once per page and cleans up the script on unmount
 * or route change so client-side navigation never leaves stale or duplicated scripts in the DOM.
 */
function NativeBannerUnit({ staggerMs }: { staggerMs: number }) {
  const unit = ADSTERRA_UNITS.native;
  const hostRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!unit.enabled || typeof document === 'undefined') return;
    let cancelled = false;
    let injectedScript: HTMLScriptElement | null = null;

    const timer = window.setTimeout(() => {
      if (cancelled || !hostRef.current) return;

      // Guard against duplicate native containers on the same active view
      const existingContainers = document.querySelectorAll(`#${CSS.escape(unit.containerId)}`);
      if (existingContainers.length > 1) return;

      // Remove any previous native banner script from prior route renders
      document
        .querySelectorAll(`script[data-adsterra-native="${unit.key}"]`)
        .forEach((el) => el.remove());

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-adsterra-native', unit.key);
      script.src = unit.scriptSrc;
      script.onerror = () => {
        // Fail silently if blocked by network/adblocker so music tools keep working normally
      };

      hostRef.current.appendChild(script);
      injectedScript = script;
    }, staggerMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (injectedScript && injectedScript.parentNode) {
        injectedScript.parentNode.removeChild(injectedScript);
      }
      const container = document.getElementById(unit.containerId);
      if (container && hostRef.current?.contains(container)) {
        container.innerHTML = '';
      }
    };
  }, [pathname, staggerMs, unit.containerId, unit.enabled, unit.key, unit.scriptSrc]);

  if (!unit.enabled) return null;

  return (
    <div ref={hostRef} className="w-full min-h-[120px] overflow-hidden">
      <div id={unit.containerId} className="w-full" />
    </div>
  );
}

interface AdSlotProps {
  placement: AdPlacementId;
  className?: string;
}

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const viewportWidth = useViewportWidth();

  if (!ADSTERRA_ENABLED || viewportWidth === null) {
    return null;
  }

  const policy = PLACEMENT_POLICIES[placement];
  const isDesktop = viewportWidth >= 768;

  let activeFormat: AdsterraUnitFormat | null = null;
  if (isDesktop) {
    const minW = policy.minDesktopWidth ?? 768;
    if (viewportWidth >= minW) {
      activeFormat = policy.desktop;
    }
  } else {
    const minW = policy.minMobileWidth ?? 320;
    if (viewportWidth >= minW) {
      activeFormat = policy.mobile;
    }
  }

  // Prevent 300x250 overflow on narrow mobile screens (< 340px)
  if (activeFormat === '300x250' && viewportWidth < 340) {
    return null;
  }

  if (!activeFormat) {
    return null;
  }

  const unitConfig = ADSTERRA_UNITS[activeFormat];
  if (!unitConfig.enabled) {
    return null;
  }

  const isSidebar = placement === 'tool-sidebar-right';
  const isMobileBanner = activeFormat === '320x50';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      data-ad-format={activeFormat}
      className={
        isSidebar
          ? `w-[176px] shrink-0 flex flex-col items-center ${className}`
          : `w-full my-10 flex flex-col items-center justify-center overflow-hidden ${className}`
      }
    >
      <div
        className={
          isSidebar
            ? 'w-full rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-2 flex flex-col items-center'
            : `w-full max-w-full ${
                activeFormat === 'native'
                  ? 'max-w-5xl p-4 sm:p-5'
                  : isMobileBanner
                    ? 'max-w-fit px-1.5 py-2.5 sm:p-3'
                    : 'max-w-fit p-3 sm:p-4'
              } rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] flex flex-col items-center justify-center`
        }
      >
        <span className="text-[11px] font-medium tracking-wide text-[#737373] dark:text-[#8E8E9A] mb-2 select-none">
          Advertisement
        </span>

        {activeFormat === 'native' ? (
          <NativeBannerUnit staggerMs={policy.staggerMs} />
        ) : (
          <IsolatedBannerFrame format={activeFormat} staggerMs={policy.staggerMs} />
        )}
      </div>
    </aside>
  );
}
