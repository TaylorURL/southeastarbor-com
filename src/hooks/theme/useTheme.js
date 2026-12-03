import { useCallback, useEffect, useState } from 'react';

/** `data-theme` on <html> picks a token block in index.css; unset follows the system.
 * index.html applies a stored choice before first paint, so this reads it, not sets it. */
export const THEME_KEY = 'theme';
export const THEMES = ['light', 'dark', 'gray'];

function syncBrowserChrome() {
  const ground = getComputedStyle(document.documentElement).getPropertyValue('--ground').trim();
  const meta = document.head.querySelector('meta[name="theme-color"]');
  if (meta && ground) meta.setAttribute('content', ground);
}

export function useTheme() {
  const [theme, setThemeState] = useState(null);

  useEffect(() => {
    setThemeState(document.documentElement.getAttribute('data-theme'));
  }, []);

  const setTheme = useCallback((next) => {
    const root = document.documentElement;
    if (next) root.setAttribute('data-theme', next);
    else root.removeAttribute('data-theme');
    try {
      if (next) localStorage.setItem(THEME_KEY, next);
      else localStorage.removeItem(THEME_KEY);
    } catch {
      // Storage blocked: the choice holds for this page and is forgotten after.
    }
    syncBrowserChrome();
    setThemeState(next);
  }, []);

  return [theme, setTheme];
}
