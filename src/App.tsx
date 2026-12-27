/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { LanguageSelectorModal } from './components/overlays/LanguageSelectorModal';
import { PlaceholderDrawer } from './components/overlays/PlaceholderDrawer';
import { SearchModal } from './components/overlays/SearchModal';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { AboutSection } from './components/sections/AboutSection';
import { DailyRemindersSection } from './components/sections/DailyRemindersSection';
import { ExploreQuranSection } from './components/sections/ExploreQuranSection';
import { FeaturedCollectionsSection } from './components/sections/FeaturedCollectionsSection';
import { HeroSection } from './components/sections/HeroSection';
import { IslamicLibrarySection } from './components/sections/IslamicLibrarySection';
import { LearningCentreSection } from './components/sections/LearningCentreSection';
import { AmbientBackdrop } from './components/ui/AmbientBackdrop';
import { LearningLanguageBanner } from './components/ui/LearningLanguageBanner';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { findDuaCategory } from './data/duasCatalog';
import type { PlaceholderDetailPayload } from './data/libraryCatalog';
import { getSurahByNumber } from './data/quranSurahs';
import { useCollectionState } from './hooks/useCollectionState';
import { useHashRoute } from './hooks/useHashRoute';
import { useProphetStories } from './hooks/useProphetStories';
import { useQuranProgress } from './hooks/useQuranProgress';
import { useRecentlyViewed } from './hooks/useRecentlyViewed';
import { AppearancePage } from './pages/AppearancePage';
import { DuasPage } from './pages/DuasPage';
import { HadithPage } from './pages/HadithPage';
import { IslamicLibraryPage } from './pages/IslamicLibraryPage';
import { LearningCentrePage } from './pages/LearningCentrePage';
import { LibraryCategoryPage } from './pages/LibraryCategoryPage';
import { LibrarySubcategoryPage } from './pages/LibrarySubcategoryPage';
import { ProphetsHubPage } from './pages/ProphetsHubPage';
import { ProphetStoryPage } from './pages/ProphetStoryPage';
import { QuranBookmarksPage } from './pages/QuranBookmarksPage';
import { QuranHubPage } from './pages/QuranHubPage';
import { QuranLearningPage } from './pages/QuranLearningPage';
import { RamadanPage } from './pages/RamadanPage';
import { SunnahPage } from './pages/SunnahPage';
import { SurahReadingPage } from './pages/SurahReadingPage';
import { TafseerPage } from './pages/TafseerPage';
import { WorshipPage } from './pages/WorshipPage';

function AppShell() {
  const { t } = useLanguage();
  const { route, navigate, navigateToHomeSection } = useHashRoute();
  const { items: recentItems, recordView, clearRecent } = useRecentlyViewed();
  const {
    bookmarks,
    progress,
    typography,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    markVerseRead,
    setArabicScale,
    setTranslationScale,
    clearBookmarksAndProgress,
  } = useQuranProgress();
  const {
    duaBookmarks,
    duaRecent,
    completedLessons,
    toggleDuaBookmark,
    recordDuaView,
    toggleLessonComplete,
    clearCourseProgress,
  } = useCollectionState();
  const prophetStories = useProphetStories();

  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDetail, setActiveDetail] = useState<PlaceholderDetailPayload | null>(null);

  useEffect(() => {
    const base = 'Towards Jannah';
    let title = `${base} — Multilingual Islamic Learning`;
    switch (route.view) {
      case 'library':
        title = `Islamic Library — ${base}`;
        break;
      case 'category':
        title = `${route.categorySlug.replace(/-/g, ' ')} — Library | ${base}`;
        break;
      case 'subcategory':
        title = `${route.subcategorySlug.replace(/-/g, ' ')} — Library | ${base}`;
        break;
      case 'quran':
        title = `Quran (114 Surahs) — ${base}`;
        break;
      case 'surah': {
        const s = getSurahByNumber(route.surahNumber);
        title = s ? `Surah ${s.number}: ${s.englishName} — ${base}` : `Quran — ${base}`;
        break;
      }
      case 'tafseer':
        title = `Tafseer & Explanations — ${base}`;
        break;
      case 'quran-learn':
        title = `Quran Learning — ${base}`;
        break;
      case 'quran-bookmarks':
        title = `Saved Verses & Progress — ${base}`;
        break;
      case 'duas': {
        const d = route.categorySlug ? findDuaCategory(route.categorySlug) : undefined;
        title = d ? `${d.title.en} — Duas & Adhkar | ${base}` : `Duas & Adhkar — ${base}`;
        break;
      }
      case 'hadith':
        title = `Hadith Archive — ${base}`;
        break;
      case 'sunnah':
        title = `Sunnah Guide — ${base}`;
        break;
      case 'worship':
        title = `Salah, Wudu & Ghusl — ${base}`;
        break;
      case 'learning':
        title = `Islamic Learning Centre — ${base}`;
        break;
      case 'appearance':
        title = `Appearance & Personalisation — ${base}`;
        break;
      case 'ramadan':
        title = `Ramadan 2027 Companion — ${base}`;
        break;
      case 'prophets':
        title = `Stories of the Prophets — ${base}`;
        break;
      case 'prophet-story':
        title = `Prophet ${route.slug.charAt(0).toUpperCase()}${route.slug.slice(1)} — Stories of the Prophets | ${base}`;
        break;
      default:
        break;
    }
    document.title = title;
  }, [route]);

  const handleOpenSearch = useCallback(() => setSearchOpen(true), []);
  const handleCloseSearch = useCallback(() => setSearchOpen(false), []);
  const handleCloseDetail = useCallback(() => setActiveDetail(null), []);
  const handleNavigateAppearance = useCallback(() => navigate('#/appearance'), [navigate]);
  const handleNavigateHome = useCallback(() => navigate('#/'), [navigate]);
  const handleNavigateLibrary = useCallback(() => navigate('#/library'), [navigate]);
  const handleNavigateQuran = useCallback(() => navigate('#/quran'), [navigate]);
  const handleSelectCategory = useCallback((slug: string) => navigate(`#/library/${slug}`), [navigate]);
  const handleSelectSubcategory = useCallback(
    (categorySlug: string, subcategorySlug: string) =>
      navigate(`#/library/${categorySlug}/${subcategorySlug}`),
    [navigate],
  );
  const handleOpenSurah = useCallback(
    (surahNumber: number, verseNumber?: number) => {
      const suffix = verseNumber ? `?v=${verseNumber}` : '';
      navigate(`#/quran/surah/${surahNumber}${suffix}`);
    },
    [navigate],
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <AmbientBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-text)]"
      >
        {t.meta.skipToContent}
      </a>

      <Header
        activeView={route.view}
        onOpenSearch={handleOpenSearch}
        onNavigateHome={handleNavigateHome}
        onNavigateLibrary={handleNavigateLibrary}
        onNavigateSection={navigateToHomeSection}
        onNavigateAppearance={handleNavigateAppearance}
      />

      <LearningLanguageBanner />

      <main id="main-content" className="flex-1">
        {route.view === 'home' && (
          <>
            <HeroSection
              onExploreQuran={handleNavigateQuran}
              onExploreLibrary={handleNavigateLibrary}
            />
            <DailyRemindersSection onOpenDetail={setActiveDetail} />
            <ExploreQuranSection
              onOpenDetail={setActiveDetail}
              onNavigate={navigate}
            />
            <IslamicLibrarySection
              onOpenDetail={setActiveDetail}
              onOpenFullLibrary={handleNavigateLibrary}
              onSelectCategory={handleSelectCategory}
              onSelectSubcategory={handleSelectSubcategory}
            />
            <LearningCentreSection onOpenDetail={setActiveDetail} />
            <FeaturedCollectionsSection onOpenDetail={setActiveDetail} />
            <AboutSection />
          </>
        )}

        {route.view === 'library' && (
          <IslamicLibraryPage
            recentItems={recentItems}
            onClearRecent={clearRecent}
            onNavigateHome={handleNavigateHome}
            onSelectCategory={handleSelectCategory}
            onSelectSubcategory={handleSelectSubcategory}
          />
        )}

        {route.view === 'category' && (
          <LibraryCategoryPage
            categorySlug={route.categorySlug}
            onRecordView={recordView}
            onNavigateHome={handleNavigateHome}
            onNavigateLibrary={handleNavigateLibrary}
            onSelectCategory={handleSelectCategory}
            onSelectSubcategory={handleSelectSubcategory}
            onNavigate={navigate}
          />
        )}

        {route.view === 'subcategory' && (
          <LibrarySubcategoryPage
            categorySlug={route.categorySlug}
            subcategorySlug={route.subcategorySlug}
            onRecordView={recordView}
            onNavigateHome={handleNavigateHome}
            onNavigateLibrary={handleNavigateLibrary}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {route.view === 'quran' && (
          <QuranHubPage
            progress={progress}
            bookmarkCount={bookmarks.length}
            onNavigate={navigate}
            onOpenSurah={handleOpenSurah}
          />
        )}

        {route.view === 'surah' && (
          <SurahReadingPage
            surahNumber={route.surahNumber}
            initialVerse={route.initialVerse}
            progress={progress}
            typography={typography}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
            onMarkRead={markVerseRead}
            onSetArabicScale={setArabicScale}
            onSetTranslationScale={setTranslationScale}
            onNavigate={navigate}
          />
        )}

        {route.view === 'tafseer' && (
          <TafseerPage
            bookmarkCount={bookmarks.length}
            onNavigate={navigate}
          />
        )}

        {route.view === 'quran-learn' && (
          <QuranLearningPage
            bookmarkCount={bookmarks.length}
            onNavigate={navigate}
          />
        )}

        {route.view === 'quran-bookmarks' && (
          <QuranBookmarksPage
            bookmarks={bookmarks}
            progress={progress}
            onNavigate={navigate}
            onOpenSurah={handleOpenSurah}
            onRemoveBookmark={removeBookmark}
            onClearAll={clearBookmarksAndProgress}
          />
        )}

        {route.view === 'duas' && (
          <DuasPage
            selectedCategorySlug={route.categorySlug}
            bookmarks={duaBookmarks}
            recentSlugs={duaRecent}
            onToggleBookmark={toggleDuaBookmark}
            onRecordView={recordDuaView}
            onNavigate={navigate}
          />
        )}

        {route.view === 'hadith' && <HadithPage onNavigate={navigate} />}

        {route.view === 'sunnah' && <SunnahPage onNavigate={navigate} />}

        {route.view === 'worship' && <WorshipPage onNavigate={navigate} />}

        {route.view === 'learning' && (
          <LearningCentrePage
            completedLessons={completedLessons}
            onToggleLesson={toggleLessonComplete}
            onClearProgress={clearCourseProgress}
            onNavigate={navigate}
          />
        )}

        {route.view === 'appearance' && <AppearancePage onNavigate={navigate} />}

        {route.view === 'ramadan' && <RamadanPage onNavigate={navigate} />}

        {route.view === 'prophets' && (
          <ProphetsHubPage
            progress={prophetStories.state}
            unlockedBadges={prophetStories.unlockedBadges}
            allBadges={prophetStories.allBadges}
            onToggleFavourite={prophetStories.toggleFavourite}
            onResetProgress={prophetStories.resetProgress}
            onNavigate={navigate}
          />
        )}

        {route.view === 'prophet-story' && (
          <ProphetStoryPage
            slug={route.slug}
            progress={prophetStories.state}
            onToggleChapterRead={prophetStories.toggleChapterRead}
            onMarkActivityComplete={prophetStories.markActivityComplete}
            onToggleStoryComplete={prophetStories.toggleStoryComplete}
            onToggleFavourite={prophetStories.toggleFavourite}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer
        onOpenDetail={setActiveDetail}
        onNavigateHome={handleNavigateHome}
        onNavigateLibrary={handleNavigateLibrary}
        onNavigateSection={navigateToHomeSection}
        onNavigateAppearance={handleNavigateAppearance}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={handleCloseSearch}
        onSelectCategory={handleSelectCategory}
        onSelectSubcategory={handleSelectSubcategory}
        onOpenFullLibrary={handleNavigateLibrary}
        onOpenSurah={handleOpenSurah}
        onOpenQuranHub={handleNavigateQuran}
        onNavigate={navigate}
      />

      <PlaceholderDrawer
        payload={activeDetail}
        onClose={handleCloseDetail}
      />

      <LanguageSelectorModal />

      <OfflineIndicator />

      <MobileBottomNav activeView={route.view} onNavigate={navigate} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
