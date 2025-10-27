"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { initTheme, toggleTheme as toggleThemeFn, Theme as ThemeType } from '@/lib/theme';

type ThemeContextType = {
  theme: ThemeType;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>('light');

  useEffect(() => {
    const t = initTheme();
    setTheme(t);
  }, []);

  const toggleTheme = () => {
    const next = toggleThemeFn();
    setTheme(next as ThemeType);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
