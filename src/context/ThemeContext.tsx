'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PhosphorTheme } from '../types';

export type CurrencyCode = 'USD' | 'INR';

interface ThemeContextValue {
  phosphor: PhosphorTheme;
  setPhosphor: (theme: PhosphorTheme) => void;
  scanlines: boolean;
  setScanlines: (enabled: boolean) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  phosphor: 'green',
  setPhosphor: () => {},
  scanlines: true,
  setScanlines: () => {},
  currency: 'USD',
  setCurrency: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [phosphor, setPhosphorState] = useState<PhosphorTheme>('green');
  const [scanlines, setScanlinesState] = useState<boolean>(true);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('kd-phosphor') as PhosphorTheme | null;
    const savedScanlines = window.localStorage.getItem('kd-scanlines');
    const savedCurrency = window.localStorage.getItem('kd-currency') as CurrencyCode | null;

    if (savedTheme && ['green', 'amber', 'cyan'].includes(savedTheme)) {
      setPhosphorState(savedTheme);
    }
    if (savedScanlines !== null) {
      setScanlinesState(savedScanlines === 'true');
    }
    if (savedCurrency && ['USD', 'INR'].includes(savedCurrency)) {
      setCurrency(savedCurrency);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-phosphor', phosphor);
    window.localStorage.setItem('kd-phosphor', phosphor);
  }, [phosphor]);

  useEffect(() => {
    document.documentElement.setAttribute('data-scanlines', scanlines ? 'on' : 'off');
    window.localStorage.setItem('kd-scanlines', String(scanlines));
  }, [scanlines]);

  useEffect(() => {
    window.localStorage.setItem('kd-currency', currency);
  }, [currency]);

  return (
    <ThemeContext.Provider
      value={{
        phosphor,
        setPhosphor: setPhosphorState,
        scanlines,
        setScanlines: setScanlinesState,
        currency,
        setCurrency,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const usePipTheme = () => useContext(ThemeContext);
