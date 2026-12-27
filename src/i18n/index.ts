import { en } from './locales/en';
import type { LocaleCode, LocaleMeta, TextDirection, TranslationDictionary } from './types';

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    dir: 'ltr',
    htmlLang: 'en',
    shortCode: 'EN',
    contentStatus: 'complete',
    hasQuranTranslation: true,
    previewTitle: 'A journey towards peace.',
    previewSubtitle: 'Learn Islam. Explore the Quran. Strengthen your connection with Allah.',
  },
  {
    code: 'ur',
    nativeLabel: 'اردو',
    englishLabel: 'Urdu',
    dir: 'rtl',
    htmlLang: 'ur',
    shortCode: 'UR',
    contentStatus: 'complete',
    hasQuranTranslation: true,
    previewTitle: 'سکون کی طرف ایک سفر۔',
    previewSubtitle: 'اسلام سیکھیں۔ قرآن دریافت کریں۔ اللہ سے اپنا تعلق مضبوط کریں۔',
  },
  {
    code: 'ar',
    nativeLabel: 'العربية',
    englishLabel: 'Arabic',
    dir: 'rtl',
    htmlLang: 'ar',
    shortCode: 'AR',
    contentStatus: 'complete',
    hasQuranTranslation: false,
    previewTitle: 'رحلة نحو السكينة والسلام.',
    previewSubtitle: 'تعلّم الإسلام. استكشف القرآن الكريم. قوّي صلتك بالله.',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi',
    dir: 'ltr',
    htmlLang: 'hi',
    shortCode: 'HI',
    contentStatus: 'complete',
    hasQuranTranslation: true,
    previewTitle: 'शांति की ओर एक यात्रा।',
    previewSubtitle: 'इस्लाम सीखें। क़ुरआन को जानें। अल्लाह से अपना रिश्ता मज़बूत करें।',
  },
  {
    code: 'ur-Latn',
    nativeLabel: 'Roman Urdu',
    englishLabel: 'Roman Urdu',
    dir: 'ltr',
    htmlLang: 'ur-Latn',
    shortCode: 'RU',
    contentStatus: 'complete',
    hasQuranTranslation: false,
    previewTitle: 'Sukoon ki taraf aik safar.',
    previewSubtitle: 'Islam seekhein. Quran explore karein. Allah se apna rishta mazboot karein.',
  },
  {
    code: 'bn',
    nativeLabel: 'বাংলা',
    englishLabel: 'Bengali',
    dir: 'ltr',
    htmlLang: 'bn',
    shortCode: 'BN',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Bengali review is complete.',
  },
  {
    code: 'tr',
    nativeLabel: 'Türkçe',
    englishLabel: 'Turkish',
    dir: 'ltr',
    htmlLang: 'tr',
    shortCode: 'TR',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Turkish review is complete.',
  },
  {
    code: 'fr',
    nativeLabel: 'Français',
    englishLabel: 'French',
    dir: 'ltr',
    htmlLang: 'fr',
    shortCode: 'FR',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly French review is complete.',
  },
  {
    code: 'es',
    nativeLabel: 'Español',
    englishLabel: 'Spanish',
    dir: 'ltr',
    htmlLang: 'es',
    shortCode: 'ES',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Spanish review is complete.',
  },
  {
    code: 'id',
    nativeLabel: 'Bahasa Indonesia',
    englishLabel: 'Indonesian',
    dir: 'ltr',
    htmlLang: 'id',
    shortCode: 'ID',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Indonesian review is complete.',
  },
  {
    code: 'ms',
    nativeLabel: 'Bahasa Melayu',
    englishLabel: 'Malay',
    dir: 'ltr',
    htmlLang: 'ms',
    shortCode: 'MS',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Malay review is complete.',
  },
  {
    code: 'fa',
    nativeLabel: 'فارسی',
    englishLabel: 'Persian',
    dir: 'rtl',
    htmlLang: 'fa',
    shortCode: 'FA',
    contentStatus: 'not_yet_available',
    hasQuranTranslation: false,
    previewTitle: 'Translation not yet available',
    previewSubtitle: 'Original English content is displayed until scholarly Persian review is complete.',
  },
];

const dictCache = new Map<LocaleCode, TranslationDictionary>([['en', en]]);

export const ENGLISH_UI_DICT: TranslationDictionary = en;

export async function loadLearningDictionary(
  code: LocaleCode,
): Promise<{ dict: TranslationDictionary; available: boolean }> {
  const cached = dictCache.get(code);
  if (cached) {
    return {
      dict: cached,
      available: getLocaleMeta(code).contentStatus !== 'not_yet_available',
    };
  }

  switch (code) {
    case 'ur': {
      const mod = await import('./locales/ur');
      dictCache.set('ur', mod.ur);
      return { dict: mod.ur, available: true };
    }
    case 'ur-Latn': {
      const mod = await import('./locales/urLatn');
      dictCache.set('ur-Latn', mod.urLatn);
      return { dict: mod.urLatn, available: true };
    }
    case 'hi': {
      const mod = await import('./locales/hi');
      dictCache.set('hi', mod.hi);
      return { dict: mod.hi, available: true };
    }
    case 'ar': {
      const mod = await import('./locales/ar');
      dictCache.set('ar', mod.ar);
      return { dict: mod.ar, available: true };
    }
    default:
      // Languages not yet translated explicitly return English fallback with available=false
      return { dict: en, available: false };
  }
}

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return SUPPORTED_LOCALES.find((l) => l.code === code) ?? SUPPORTED_LOCALES[0];
}

export function getDirection(code: LocaleCode): TextDirection {
  return getLocaleMeta(code).dir;
}

export function getSafeTranslation(
  dict: TranslationDictionary,
  accessor: (d: TranslationDictionary) => string | undefined,
  fallbackKey: string,
): string {
  const value = accessor(dict);
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  return `[Translation not yet available: ${fallbackKey}]`;
}
