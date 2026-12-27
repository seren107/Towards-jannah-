export interface ImportedEditionMeta {
  id: string;
  translatorOrEdition: string;
  language: string;
  role: 'arabic' | 'translation';
  apiEditionName: string;
}

export interface ImportedVerse {
  numberInSurah: number;
  arabicText: string;
  translations: Record<string, string | null>;
}

export interface ImportedSurahData {
  number: number;
  arabicName: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  sourceApi: string;
  arabicEdition: string;
  reviewStatus: 'under_review' | 'verified';
  editions: ImportedEditionMeta[];
  verses: ImportedVerse[];
}

export const QURAN_TRANSLATION_EDITIONS = [
  {
    id: 'en.sahih',
    label: 'English — Saheeh International',
    translator: 'Saheeh International',
    language: 'en',
    dir: 'ltr' as const,
  },
  {
    id: 'en.pickthall',
    label: 'English — M. M. Pickthall',
    translator: 'Mohammed Marmaduke William Pickthall',
    language: 'en',
    dir: 'ltr' as const,
  },
  {
    id: 'ur.jalandhry',
    label: 'Urdu — Fateh Muhammad Jalandhry',
    translator: 'Fateh Muhammad Jalandhry',
    language: 'ur',
    dir: 'rtl' as const,
  },
  {
    id: 'hi.hindi',
    label: 'Hindi — Suhel Farooq Khan & S. R. Nadwi',
    translator: 'Suhel Farooq Khan and Saifur Rahman Nadwi',
    language: 'hi',
    dir: 'ltr' as const,
  },
] as const;

const memoryCache = new Map<number, ImportedSurahData>();

function validateSurahPayload(data: unknown, expectedNumber: number): ImportedSurahData {
  if (!data || typeof data !== 'object') {
    throw new Error('Malformed JSON payload received for Surah.');
  }
  const s = data as Partial<ImportedSurahData>;
  if (s.number !== expectedNumber) {
    throw new Error(`Surah number mismatch: expected ${expectedNumber}, got ${s.number}.`);
  }
  if (!Array.isArray(s.verses) || s.verses.length === 0) {
    throw new Error(`Surah ${expectedNumber} contains no verse records.`);
  }
  if (s.verses.length !== s.numberOfAyahs) {
    throw new Error(
      `Verse count mismatch in Surah ${expectedNumber}: expected ${s.numberOfAyahs}, got ${s.verses.length}.`,
    );
  }
  for (let i = 0; i < s.verses.length; i++) {
    const v = s.verses[i];
    if (!v || v.numberInSurah !== i + 1) {
      throw new Error(`Discontinuous verse numbering in Surah ${expectedNumber} at index ${i}.`);
    }
    if (!v.arabicText || !v.arabicText.trim()) {
      throw new Error(`Empty Arabic text in Surah ${expectedNumber}:${i + 1}.`);
    }
  }
  return s as ImportedSurahData;
}

export async function loadSurahData(surahNumber: number): Promise<ImportedSurahData> {
  const cached = memoryCache.get(surahNumber);
  if (cached) return cached;

  const url = `/data/quran/surah-${surahNumber}.json`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: Unable to load validated Quran file (${url}).`);
  }
  const json = await res.json();
  const validated = validateSurahPayload(json, surahNumber);
  memoryCache.set(surahNumber, validated);
  return validated;
}
