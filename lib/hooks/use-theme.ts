'use client';

import { useSyncExternalStore, useEffect } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('theme-change', callback);
  };
}

function getSnapshot(): 'light' | 'dark' {
  return (localStorage.getItem('sf_theme') as 'light' | 'dark') || 'light';
}

function getServerSnapshot(): 'light' | 'dark' {
  return 'light';
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('sf_theme', next);
    window.dispatchEvent(new Event('theme-change'));
  };

  return { theme, toggleTheme };
}
