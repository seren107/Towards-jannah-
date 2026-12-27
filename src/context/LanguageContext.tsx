import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LOCALE,
  ENGLISH_UI_DICT,
  SUPPORTED_LOCALES,
  getLocaleMeta,
  getSafeTranslation,
  loadLearningDictionary,
} from '../i18n';
import type {
  LocaleCode,
  LocaleMeta,
  TextDirection,
  TranslationDictionary,
} from '../i18n/types';
import { QURAN_TRANSLATION_EDITIONS } from '../lib/quranDataLoader';

const LEARNING_STORAGE_KEY = 'tj-learning-locale';
const RECENT_LOCALES_KEY = 'tj-recent-locales';
const QURAN_TRANS_KEY = 'tj-quran-translation';
const LEGACY_LOCALE_KEY = 'tj-locale';

export interface LanguageContextValue {
  /** Interface language — locked to English by default so nav, menus, buttons, search & settings stay consistent */
  interfaceLocale: 'en';
  /** Learning content language — controls homepage copy, library, Prophet stories, reading instructions */
  locale: LocaleCode;
  learningLocale: LocaleCode;
  localeMeta: LocaleMeta;
  learningMeta: LocaleMeta;
  /** Direction for global UI shell (always 'ltr' so English navigation never flips) */
  dir: TextDirection;
  /** Direction for scoped learning-content blocks (e.g., 'rtl' for Urdu, Arabic, Persian) */
  learningDir: TextDirection;
  locales: LocaleMeta[];
  recentLocales: LocaleCode[];
  /** Independent Quran translation edition id (never replaces original Arabic) */
  quranTranslationId: string;
  /** English dictionary for interface chrome (navigation, menus, buttons, search, settings, errors) */
  uiT: TranslationDictionary;
  /** Active learning-language dictionary (lazy loaded, cached) */
  t: TranslationDictionary;
  learningLoading: boolean;
  /** True when the chosen learning language is marked 'not_yet_available' and original English is shown */
  isLearningFallback: boolean;
  languageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  setLocale: (code: LocaleCode) => void;
  setLearningLocale: (code: LocaleCode) => void;
  setQuranTranslationId: (editionId: string) => void;
  safeT: (accessor: (dict: TranslationDictionary) => string | undefined, fallbackKey: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isValidLocale(value: string | null): value is LocaleCode {
  return SUPPORTED_LOCALES.some((item) => item.code === value);
}

function getInitialLearningLocale(): LocaleCode {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  try {
    const stored =
      window.localStorage.getItem(LEARNING_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_LOCALE_KEY);
    if (isValidLocale(stored)) return stored;
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LOCALE;
}

function getInitialRecentLocales(): LocaleCode[] {
  if (typeof window === 'undefined') return ['en'];
  try {
    const raw = window.localStorage.getItem(RECENT_LOCALES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((x): x is LocaleCode => typeof x === 'string' && isValidLocale(x));
        if (valid.length > 0) return valid.slice(0, 5);
      }
    }
  } catch {
    // Ignore
  }
  return ['en'];
}

function getInitialQuranTranslationId(): string {
  if (typeof window === 'undefined') return QURAN_TRANSLATION_EDITIONS[0].id;
  try {
    const stored = window.localStorage.getItem(QURAN_TRANS_KEY);
    if (stored && QURAN_TRANSLATION_EDITIONS.some((ed) => ed.id === stored)) {
      return stored;
    }
  } catch {
    // Ignore
  }
  return QURAN_TRANSLATION_EDITIONS[0].id;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [learningLocale, setLearningLocaleState] = useState<LocaleCode>(getInitialLearningLocale);
  const [recentLocales, setRecentLocales] = useState<LocaleCode[]>(getInitialRecentLocales);
  const [quranTranslationId, setQuranTranslationIdState] = useState<string>(
    getInitialQuranTranslationId,
  );
  const [learningDict, setLearningDict] = useState<TranslationDictionary>(ENGLISH_UI_DICT);
  const [learningLoading, setLearningLoading] = useState(false);
  const [isLearningFallback, setIsLearningFallback] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);

  const learningMeta = useMemo(() => getLocaleMeta(learningLocale), [learningLocale]);

  // Keep the global document shell LTR / English so navigation, menus & controls stay consistent
  useEffect(() => {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
  }, []);

  // Dynamically load only the selected learning language dictionary
  useEffect(() => {
    let active = true;
    setLearningLoading(learningLocale !== 'en');

    loadLearningDictionary(learningLocale)
      .then(({ dict, available }) => {
        if (!active) return;
        setLearningDict(dict);
        setIsLearningFallback(!available && learningLocale !== 'en');
        setLearningLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLearningDict(ENGLISH_UI_DICT);
        setIsLearningFallback(learningLocale !== 'en');
        setLearningLoading(false);
      });

    try {
      window.localStorage.setItem(LEARNING_STORAGE_KEY, learningLocale);
      window.localStorage.setItem(LEGACY_LOCALE_KEY, learningLocale);
    } catch {
      // Ignore storage errors
    }

    return () => {
      active = false;
    };
  }, [learningLocale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QURAN_TRANS_KEY, quranTranslationId);
    } catch {
      // Ignore
    }
  }, [quranTranslationId]);

  const setLearningLocale = useCallback((code: LocaleCode) => {
    if (!isValidLocale(code)) return;
    setLearningLocaleState(code);
    setRecentLocales((prev) => {
      const next = [code, ...prev.filter((c) => c !== code)].slice(0, 5);
      try {
        window.localStorage.setItem(RECENT_LOCALES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setQuranTranslationId = useCallback((editionId: string) => {
    if (QURAN_TRANSLATION_EDITIONS.some((ed) => ed.id === editionId)) {
      setQuranTranslationIdState(editionId);
    }
  }, []);

  const safeT = useCallback(
    (accessor: (dict: TranslationDictionary) => string | undefined, fallbackKey: string) =>
      getSafeTranslation(learningDict, accessor, fallbackKey),
    [learningDict],
  );

  const openLanguageModal = useCallback(() => setLanguageModalOpen(true), []);
  const closeLanguageModal = useCallback(() => setLanguageModalOpen(false), []);

  return (
    <LanguageContext.Provider
      value={{
        interfaceLocale: 'en',
        locale: learningLocale,
        learningLocale,
        localeMeta: learningMeta,
        learningMeta,
        dir: 'ltr',
        learningDir: learningMeta.dir,
        locales: SUPPORTED_LOCALES,
        recentLocales,
        quranTranslationId,
        uiT: ENGLISH_UI_DICT,
        t: learningDict,
        learningLoading,
        isLearningFallback,
        languageModalOpen,
        openLanguageModal,
        closeLanguageModal,
        setLocale: setLearningLocale,
        setLearningLocale,
        setQuranTranslationId,
        safeT,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
