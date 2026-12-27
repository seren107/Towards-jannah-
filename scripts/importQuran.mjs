import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve(process.cwd(), 'public/data/quran');
fs.mkdirSync(OUT_DIR, { recursive: true });

const EDITIONS = [
  { id: 'quran-uthmani', label: 'Quran Uthmani (Full Harakat)', language: 'ar', role: 'arabic' },
  { id: 'en.sahih', label: 'Saheeh International', language: 'en', role: 'translation' },
  { id: 'en.pickthall', label: 'Mohammed Marmaduke William Pickthall', language: 'en', role: 'translation' },
  { id: 'ur.jalandhry', label: 'Fateh Muhammad Jalandhry', language: 'ur', role: 'translation' },
  { id: 'hi.hindi', label: 'Suhel Farooq Khan and Saifur Rahman Nadwi', language: 'hi', role: 'translation' },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const json = await res.json();
  if (json.code !== 200 || !json.data) {
    throw new Error(`Invalid API response code (${json.code}) for ${url}`);
  }
  return json.data;
}

function cleanBom(text) {
  return typeof text === 'string' ? text.replace(/^\uFEFF/, '') : '';
}

async function main() {
  console.log('Fetching full Quran editions from api.alquran.cloud...');
  const datasets = {};

  for (const ed of EDITIONS) {
    const url = `https://api.alquran.cloud/v1/quran/${ed.id}`;
    console.log(`  -> ${ed.id} (${ed.label})`);
    datasets[ed.id] = await fetchJson(url);
  }

  const arabicSurahs = datasets['quran-uthmani'].surahs;
  const report = {
    sourceApi: 'https://api.alquran.cloud/v1',
    importedAt: new Date().toISOString(),
    reviewStatus: 'under_review',
    note: 'Imported verbatim from AlQuran Cloud API. Not independently certified as Verified until qualified scholarly review is completed.',
    editions: EDITIONS.map((e) => ({
      id: e.id,
      translatorOrEdition: e.label,
      language: e.language,
      role: e.role,
      apiEditionName: datasets[e.id].edition?.englishName || e.label,
    })),
    totalSurahsExpected: 114,
    totalSurahsImported: 0,
    totalVersesArabic: 0,
    surahsFailed: [],
    validationErrors: [],
  };

  for (let i = 0; i < 114; i++) {
    const expectedNum = i + 1;
    const ar = arabicSurahs.find((s) => s.number === expectedNum);
    if (!ar) {
      report.surahsFailed.push(expectedNum);
      report.validationErrors.push(`Missing Arabic Surah ${expectedNum}`);
      continue;
    }

    const expectedCount = ar.ayahs.length;
    let surahValid = true;
    const verses = [];

    // Check continuity & non-empty Arabic text
    for (let vIdx = 0; vIdx < expectedCount; vIdx++) {
      const ayah = ar.ayahs[vIdx];
      const expectedVerseNum = vIdx + 1;
      const arabicText = cleanBom(ayah?.text ?? '');

      if (!ayah || ayah.numberInSurah !== expectedVerseNum) {
        report.validationErrors.push(
          `Surah ${expectedNum}: discontinuous verse number at index ${vIdx} (got ${ayah?.numberInSurah})`,
        );
        surahValid = false;
      }
      if (!arabicText.trim()) {
        report.validationErrors.push(`Surah ${expectedNum}:${expectedVerseNum} has empty Arabic text`);
        surahValid = false;
      }

      const translations = {};
      for (const ed of EDITIONS) {
        if (ed.role !== 'translation') continue;
        const trSurah = datasets[ed.id].surahs.find((s) => s.number === expectedNum);
        const trAyah = trSurah?.ayahs?.[vIdx];
        if (!trAyah || trAyah.numberInSurah !== expectedVerseNum || !cleanBom(trAyah.text).trim()) {
          report.validationErrors.push(
            `Surah ${expectedNum}:${expectedVerseNum} missing/mismatched translation in ${ed.id}`,
          );
          surahValid = false;
          translations[ed.id] = null;
        } else {
          translations[ed.id] = cleanBom(trAyah.text);
        }
      }

      verses.push({
        numberInSurah: expectedVerseNum,
        arabicText,
        translations,
      });
    }

    const surahPayload = {
      number: ar.number,
      arabicName: ar.name,
      englishName: ar.englishName,
      englishNameTranslation: ar.englishNameTranslation,
      revelationType: ar.revelationType,
      numberOfAyahs: expectedCount,
      sourceApi: 'https://api.alquran.cloud/v1',
      arabicEdition: 'quran-uthmani',
      reviewStatus: 'under_review',
      editions: report.editions,
      verses,
    };

    const filePath = path.join(OUT_DIR, `surah-${expectedNum}.json`);
    fs.writeFileSync(filePath, JSON.stringify(surahPayload), 'utf8');

    if (surahValid) {
      report.totalSurahsImported += 1;
    } else {
      report.surahsFailed.push(expectedNum);
    }
    report.totalVersesArabic += expectedCount;
  }

  fs.writeFileSync(path.join(OUT_DIR, 'import-report.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log('IMPORT REPORT:');
  console.log({
    totalSurahsImported: report.totalSurahsImported,
    totalVersesArabic: report.totalVersesArabic,
    failedSurahs: report.surahsFailed.length,
    validationErrors: report.validationErrors.length,
  });
  if (report.validationErrors.length > 0) {
    console.log('Sample errors:', report.validationErrors.slice(0, 10));
  }
}

main().catch((err) => {
  console.error('Quran import failed:', err);
  process.exit(1);
});
