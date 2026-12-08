'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PhosphorTheme } from '../types';

interface ThemeContextValue {
  phosphor: PhosphorTheme;
  setPhosphor: (theme: PhosphorTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  phosphor: 'green',
  setPhosphor: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [phosphor, setPhosphorState] = useState<PhosphorTheme>('green');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('kd-phosphor') as PhosphorTheme | null;
    if (savedTheme && ['green', 'amber', 'cyan'].includes(savedTheme)) {
      setPhosphorState(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-phosphor', phosphor);
    window.localStorage.setItem('kd-phosphor', phosphor);
  }, [phosphor]);

  return (
    <ThemeContext.Provider value={{ phosphor, setPhosphor: setPhosphorState }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const usePipTheme = () => useContext(ThemeContext);
