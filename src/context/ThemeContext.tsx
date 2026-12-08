'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PhosphorTheme } from '../types';

interface ThemeContextValue {
  phosphor: PhosphorTheme;
  setPhosphor: (theme: PhosphorTheme) => void;
  scanlines: boolean;
  setScanlines: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  phosphor: 'green',
  setPhosphor: () => {},
  scanlines: true,
  setScanlines: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [phosphor, setPhosphorState] = useState<PhosphorTheme>('green');
  const [scanlines, setScanlinesState] = useState<boolean>(true);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('kd-phosphor') as PhosphorTheme | null;
    const savedScanlines = window.localStorage.getItem('kd-scanlines');

    if (savedTheme && ['green', 'amber', 'cyan'].includes(savedTheme)) {
      setPhosphorState(savedTheme);
    }
    if (savedScanlines !== null) {
      setScanlinesState(savedScanlines === 'true');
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

  return (
    <ThemeContext.Provider
      value={{
        phosphor,
        setPhosphor: setPhosphorState,
        scanlines,
        setScanlines: setScanlinesState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const usePipTheme = () => useContext(ThemeContext);
