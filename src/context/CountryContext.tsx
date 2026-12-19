import React, { createContext, useCallback, useContext, useState } from 'react';
import { CountryCode, isValidCountryCode } from '../data/countries';

const COUNTRY_STORAGE_KEY = 'rajmusicbox-country';

interface CountryContextValue {
  selectedCountry: CountryCode | null;
  setSelectedCountry: (code: CountryCode | null) => void;
}

const CountryContext = createContext<CountryContextValue>({
  selectedCountry: null,
  setSelectedCountry: () => {},
});

export function CountryProvider({ children }: { children: React.ReactNode }) {
  const [selectedCountry, setSelectedCountryState] = useState<CountryCode | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(COUNTRY_STORAGE_KEY);
      return saved && isValidCountryCode(saved) ? saved : null;
    } catch {
      return null;
    }
  });

  const setSelectedCountry = useCallback((code: CountryCode | null) => {
    setSelectedCountryState(code);
    try {
      if (code) {
        localStorage.setItem(COUNTRY_STORAGE_KEY, code);
      } else {
        localStorage.removeItem(COUNTRY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <CountryContext.Provider value={{ selectedCountry, setSelectedCountry }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry(): CountryContextValue {
  return useContext(CountryContext);
}
