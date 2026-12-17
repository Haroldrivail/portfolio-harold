import { useCallback, useEffect, useState } from 'react';

export type ColorSchemePreference = 'light dark' | 'light' | 'dark';
export type ResolvedScheme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-color-scheme';

function readStoredScheme(): ColorSchemePreference {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    /* ignore storage errors */
  }
  return 'light dark';
}

function getSystemScheme(): ResolvedScheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncMetaTag(preference: ColorSchemePreference): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', preference);
  }
}

export function useTheme() {
  const [preference, setPreference] = useState<ColorSchemePreference>(() => readStoredScheme());
  const [systemScheme, setSystemScheme] = useState<ResolvedScheme>(() => getSystemScheme());

  const resolvedScheme: ResolvedScheme =
    preference === 'light dark' ? systemScheme : preference;

  useEffect(() => {
    syncMetaTag(preference);
  }, [preference]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handleMediaChange);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPreference(readStoredScheme());
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Two-state MWG toggle: target = opposite of currently rendered scheme.
  // If target matches current system scheme, remove stored override so OS switching works again.
  const toggleTheme = useCallback(() => {
    const target: ResolvedScheme = resolvedScheme === 'dark' ? 'light' : 'dark';
    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      setPreference('light dark');
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        /* ignore */
      }
      setPreference(target);
    }
  }, [resolvedScheme, systemScheme]);

  return {
    preference,
    resolvedScheme,
    toggleTheme,
  };
}
