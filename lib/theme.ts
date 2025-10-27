// client-side theme helpers (used by Navbar and ThemeInit)
export type Theme = 'light' | 'dark';

const THEME_KEY = 'site_theme';

export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  const t = localStorage.getItem(THEME_KEY);
  return (t === 'dark' || t === 'light') ? (t as Theme) : null;
}

export function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return;
  const el = document.documentElement;
  if (theme === 'dark') {
    el.classList.add('dark');
  } else {
    el.classList.remove('dark');
  }
}

export function setStoredTheme(theme: Theme) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
}

export function toggleTheme() {
  const current = getStoredTheme() || (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const next: Theme = current === 'dark' ? 'light' : 'dark';
  // debug log to confirm toggle is called
  try { console.log('[theme] toggling theme', current, '->', next); } catch {}
  setStoredTheme(next);
  return next;
}

export function initTheme() {
  // prefer stored theme, otherwise respect prefers-color-scheme
  const stored = getStoredTheme();
  if (stored) {
    applyTheme(stored);
    return stored;
  }

  if (typeof window !== 'undefined' && window.matchMedia) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const t: Theme = prefersDark ? 'dark' : 'light';
    applyTheme(t);
    return t;
  }

  applyTheme('light');
  return 'light';
}
