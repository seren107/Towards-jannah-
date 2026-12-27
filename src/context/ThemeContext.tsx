import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_DARK_SHADE_ID,
  DEFAULT_LIGHT_SHADE_ID,
  findShadeById,
  type CuratedShade,
  type DarkBackgroundStyle,
  type LightBackgroundStyle,
} from '../data/themeShades';

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = 'light' | 'dark' | 'system' | 'custom';

export interface AppearancePreferences {
  preference: ThemePreference;
  lightShadeId: string;
  darkShadeId: string;
  customShadeId: string;
  lightBg: LightBackgroundStyle;
  darkBg: DarkBackgroundStyle;
  reducedMotion: boolean;
}

interface ThemeContextValue {
  /** Resolved effective mode ('light' | 'dark') for existing components */
  theme: ThemeMode;
  /** Full personalisation state */
  prefs: AppearancePreferences;
  /** Currently active curated shade */
  activeShade: CuratedShade;
  /** Currently active background style */
  activeBackground: LightBackgroundStyle | DarkBackgroundStyle;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  updatePrefs: (patch: Partial<AppearancePreferences>) => void;
  resetAppearance: () => void;
  saveSnapshot: () => void;
}

const LEGACY_STORAGE_KEY = 'tj-theme';
const APPEARANCE_STORAGE_KEY = 'tj-appearance-v2';

const DEFAULT_PREFS: AppearancePreferences = {
  preference: 'system',
  lightShadeId: DEFAULT_LIGHT_SHADE_ID,
  darkShadeId: DEFAULT_DARK_SHADE_ID,
  customShadeId: DEFAULT_DARK_SHADE_ID,
  lightBg: 'flower-garden',
  darkBg: 'starry-night',
  reducedMotion: false,
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function loadInitialPrefs(): AppearancePreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppearancePreferences>;
      return {
        preference:
          parsed.preference === 'light' ||
          parsed.preference === 'dark' ||
          parsed.preference === 'system' ||
          parsed.preference === 'custom'
            ? parsed.preference
            : DEFAULT_PREFS.preference,
        lightShadeId:
          typeof parsed.lightShadeId === 'string' && findShadeById(parsed.lightShadeId)?.mode === 'light'
            ? parsed.lightShadeId
            : DEFAULT_PREFS.lightShadeId,
        darkShadeId:
          typeof parsed.darkShadeId === 'string' && findShadeById(parsed.darkShadeId)?.mode === 'dark'
            ? parsed.darkShadeId
            : DEFAULT_PREFS.darkShadeId,
        customShadeId:
          typeof parsed.customShadeId === 'string' && findShadeById(parsed.customShadeId)
            ? parsed.customShadeId
            : DEFAULT_PREFS.customShadeId,
        lightBg: parsed.lightBg || DEFAULT_PREFS.lightBg,
        darkBg: parsed.darkBg || DEFAULT_PREFS.darkBg,
        reducedMotion: Boolean(parsed.reducedMotion),
      };
    }

    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy === 'dark' || legacy === 'light') {
      return { ...DEFAULT_PREFS, preference: legacy };
    }
  } catch {
    // Ignore restricted storage errors
  }
  return DEFAULT_PREFS;
}

function getSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyShadeCssVars(shade: CuratedShade) {
  const root = document.documentElement;
  root.style.setProperty('--bg-canvas', shade.bgCanvas);
  root.style.setProperty('--bg-surface', shade.bgSurface);
  root.style.setProperty('--bg-surface-muted', shade.bgSurfaceMuted);
  root.style.setProperty('--text-primary', shade.textPrimary);
  root.style.setProperty('--text-secondary', shade.textSecondary);
  root.style.setProperty('--text-muted', shade.textMuted);
  root.style.setProperty('--accent-primary', shade.accent);
  root.style.setProperty('--accent-primary-hover', shade.accentHover);
  root.style.setProperty('--accent-text', shade.accentText);
  root.style.setProperty('--accent-gold', shade.accent);
  root.style.setProperty('--accent-soft', shade.accentSoft);
  root.style.setProperty('--border-subtle', shade.borderSubtle);
  root.style.setProperty('--border-strong', shade.borderStrong);
  root.style.setProperty('--ambient-a', shade.ambientA);
  root.style.setProperty('--ambient-b', shade.ambientB);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<AppearancePreferences>(loadInitialPrefs);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemDark);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const activeShade = useMemo<CuratedShade>(() => {
    if (prefs.preference === 'custom') {
      return findShadeById(prefs.customShadeId) ?? findShadeById(DEFAULT_DARK_SHADE_ID)!;
    }
    const wantsDark =
      prefs.preference === 'dark' || (prefs.preference === 'system' && systemDark);
    if (wantsDark) {
      return findShadeById(prefs.darkShadeId) ?? findShadeById(DEFAULT_DARK_SHADE_ID)!;
    }
    return findShadeById(prefs.lightShadeId) ?? findShadeById(DEFAULT_LIGHT_SHADE_ID)!;
  }, [prefs, systemDark]);

  const theme: ThemeMode = activeShade.mode;
  const activeBackground = theme === 'dark' ? prefs.darkBg : prefs.lightBg;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    if (prefs.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    root.setAttribute('data-bg', activeBackground);
    applyShadeCssVars(activeShade);

    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(prefs));
      window.localStorage.setItem(LEGACY_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [prefs, theme, activeShade, activeBackground]);

  const updatePrefs = useCallback((patch: Partial<AppearancePreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setPrefs((prev) => ({ ...prev, preference: mode }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => {
      const currentIsDark =
        prev.preference === 'custom'
          ? (findShadeById(prev.customShadeId)?.mode ?? 'dark') === 'dark'
          : prev.preference === 'dark' || (prev.preference === 'system' && systemDark);
      return { ...prev, preference: currentIsDark ? 'light' : 'dark' };
    });
  }, [systemDark]);

  const resetAppearance = useCallback(() => {
    setPrefs(DEFAULT_PREFS);
  }, []);

  const saveSnapshot = useCallback(() => {
    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(prefs));
      window.localStorage.setItem(LEGACY_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [prefs, theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        prefs,
        activeShade,
        activeBackground,
        setTheme,
        toggleTheme,
        updatePrefs,
        resetAppearance,
        saveSnapshot,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
