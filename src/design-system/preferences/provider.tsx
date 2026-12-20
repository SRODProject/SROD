'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createBrowserClient } from '@supabase/ssr';
import {
  preferenceDefaults,
  type DensityPreference,
  type MotionPreference,
  type SrodPreferences,
  type ThemePreference,
} from './contracts';

interface PreferencesContextValue {
  preferences: SrodPreferences;
  setTheme: (value: ThemePreference) => void;
  setDensity: (value: DensityPreference) => void;
  setTextScale: (value: number) => void;
  setMotion: (value: MotionPreference) => void;
  restorePreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const storageKey = 'srod-preferences-v1';

function readLocalPreferences(): SrodPreferences {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return preferenceDefaults;
    return { ...preferenceDefaults, ...JSON.parse(stored) };
  } catch {
    return preferenceDefaults;
  }
}

function resolveTheme(theme: ThemePreference) {
  if (theme === 'auto') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return theme;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<SrodPreferences>(() =>
    typeof window === 'undefined' ? preferenceDefaults : readLocalPreferences(),
  );

  const persist = useCallback((next: SrodPreferences) => {
    window.localStorage.setItem(storageKey, JSON.stringify(next));

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (url && key) {
      const supabase = createBrowserClient(url, key);
      void Promise.all(
        (
          Object.entries(next) as Array<
            [keyof SrodPreferences, SrodPreferences[keyof SrodPreferences]]
          >
        ).map(([preferenceKey, value]) =>
          supabase.rpc('set_srod_preference', {
            p_key: preferenceKey,
            p_value: typeof value === 'object' ? value : value,
          }),
        ),
      ).catch(() => undefined);
    }
  }, []);

  const apply = useCallback((next: SrodPreferences) => {
    const root = document.documentElement;
    const resolvedTheme = resolveTheme(next.theme);
    root.dataset.theme = resolvedTheme;
    root.dataset.density = next.density;
    root.dataset.motion = next.motion;
    root.style.colorScheme = resolvedTheme;
    root.style.fontSize = `${next.textScale}%`;
  }, []);

  useEffect(() => {
    apply(preferences);
  }, [apply, preferences]);

  useEffect(() => {
    if (preferences.theme !== 'auto') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => apply(preferences);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [apply, preferences]);

  const update = useCallback(
    (patch: Partial<SrodPreferences>) => {
      setPreferences((current) => {
        const next = { ...current, ...patch };
        apply(next);
        persist(next);
        return next;
      });
    },
    [apply, persist],
  );

  const restorePreferences = useCallback(() => {
    apply(preferenceDefaults);
    setPreferences(preferenceDefaults);
    window.localStorage.removeItem(storageKey);

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (url && key) {
      const supabase = createBrowserClient(url, key);
      void supabase
        .rpc('restore_srod_preferences')
        .then(() => undefined)
        .then(
          () => undefined,
          () => undefined,
        );
    }
  }, [apply]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      setTheme: (theme) => update({ theme }),
      setDensity: (density) => update({ density }),
      setTextScale: (textScale) => update({ textScale: Math.min(150, Math.max(100, textScale)) }),
      setMotion: (motion) => update({ motion }),
      restorePreferences,
    }),
    [preferences, restorePreferences, update],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function useSrodPreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('useSrodPreferences precisa de PreferencesProvider');
  return context;
}
