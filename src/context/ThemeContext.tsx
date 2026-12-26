import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { sfx } from '../utils/sfx';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: (e?: React.MouseEvent<HTMLElement>) => void;
  setTheme: (next: ThemeMode, origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem('sc-crt-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sc-crt-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const applyWithRipple = useCallback(
    (next: ThemeMode, origin?: { x: number; y: number }) => {
      if (next === theme) return;

      const root = document.documentElement;
      const x = origin?.x ?? window.innerWidth - 48;
      const y = origin?.y ?? 42;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.style.setProperty('--theme-x', `${x}px`);
      root.style.setProperty('--theme-y', `${y}px`);
      root.style.setProperty('--theme-r', `${maxRadius}px`);

      sfx.themeSwitch(next === 'light');

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (doc.startViewTransition && !prefersReduced) {
        root.classList.add('theme-animating');
        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            root.setAttribute('data-theme', next);
            setThemeState(next);
          });
        });
        transition.finished.finally(() => {
          root.classList.remove('theme-animating');
        });
      } else {
        // Graceful fallback
        root.setAttribute('data-theme', next);
        setThemeState(next);
      }
    },
    [theme]
  );

  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      let origin: { x: number; y: number } | undefined;
      if (e) {
        const rect = e.currentTarget.getBoundingClientRect();
        origin = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }
      applyWithRipple(theme === 'dark' ? 'light' : 'dark', origin);
    },
    [theme, applyWithRipple]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: applyWithRipple }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
