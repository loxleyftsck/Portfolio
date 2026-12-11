import { useEffect, useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';
const initialTheme = (): Theme => 'dark';
const listeners = new Set<() => void>();
let fallbackTheme: Theme = 'dark';

function readTheme(): Theme {
  try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; }
  catch { return fallbackTheme; }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function toggle() {
  fallbackTheme = readTheme() === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', fallbackTheme); } catch { /* The current page still uses fallbackTheme. */ }
  listeners.forEach(listener => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, initialTheme);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  return { theme, toggle };
}
