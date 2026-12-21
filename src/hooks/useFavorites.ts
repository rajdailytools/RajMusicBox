import { useCallback, useEffect, useState } from 'react';
import { ToolSlug } from '../data/tools';

const FAVORITES_KEY = 'rajmusicbox-favorites';

export function useFavorites() {
  const [favoriteSlugs, setFavoriteSlugs] = useState<ToolSlug[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ToolSlug[]) : [];
    } catch {
      return [];
    }
  });

  const persist = (next: ToolSlug[]) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in restricted modes
    }
    window.dispatchEvent(new CustomEvent('rajmusicbox-favorites-updated', { detail: next }));
  };

  const toggleFavorite = useCallback((slug: ToolSlug) => {
    setFavoriteSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev];
      persist(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (slug: ToolSlug) => favoriteSlugs.includes(slug),
    [favoriteSlugs]
  );

  const clearFavorites = useCallback(() => {
    setFavoriteSlugs([]);
    persist([]);
  }, []);

  useEffect(() => {
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<ToolSlug[]>).detail;
      if (Array.isArray(detail)) setFavoriteSlugs(detail);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === FAVORITES_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) setFavoriteSlugs(parsed as ToolSlug[]);
        } catch {
          // Ignore malformed data
        }
      }
    };
    window.addEventListener('rajmusicbox-favorites-updated', onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('rajmusicbox-favorites-updated', onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return { favoriteSlugs, toggleFavorite, isFavorite, clearFavorites };
}
