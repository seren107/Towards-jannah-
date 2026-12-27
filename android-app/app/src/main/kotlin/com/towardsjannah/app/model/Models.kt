package com.towardsjannah.app.model

import androidx.compose.ui.unit.LayoutDirection
import com.towardsjannah.app.ui.theme.AccentPreset
import com.towardsjannah.app.ui.theme.ThemeMode

enum class ReviewStatus(val label: String) {
    UNDER_REVIEW("Under Scholarly Review"),
    PENDING_REVIEW("Pending Review"),
    VERIFIED("Scholar Verified"),
}

enum class LearningLanguage(
    val code: String,
    val nativeLabel: String,
    val englishLabel: String,
    val layoutDirection: LayoutDirection,
    val isAvailable: Boolean,
) {
    ENGLISH("en", "English", "English", LayoutDirection.Ltr, true),
    URDU("ur", "اردو", "Urdu", LayoutDirection.Rtl, true),
    ARABIC("ar", "العربية", "Arabic", LayoutDirection.Rtl, true),
    HINDI("hi", "हिन्दी", "Hindi", LayoutDirection.Ltr, true),
    ROMAN_URDU("ur-Latn", "Roman Urdu", "Roman Urdu", LayoutDirection.Ltr, true),
    BENGALI("bn", "বাংলা", "Bengali", LayoutDirection.Ltr, false),
    TURKISH("tr", "Türkçe", "Turkish", LayoutDirection.Ltr, false),
    FRENCH("fr", "Français", "French", LayoutDirection.Ltr, false),
    SPANISH("es", "Español", "Spanish", LayoutDirection.Ltr, false),
    INDONESIAN("id", "Bahasa Indonesia", "Indonesian", LayoutDirection.Ltr, false),
    MALAY("ms", "Bahasa Melayu", "Malay", LayoutDirection.Ltr, false),
}

enum class QuranTranslationEdition(
    val id: String,
    val label: String,
    val translator: String,
    val direction: LayoutDirection,
) {
    SAHEEH("en.sahih", "English — Saheeh International", "Saheeh International", LayoutDirection.Ltr),
    PICKTHALL("en.pickthall", "English — Pickthall", "Mohammed Marmaduke Pickthall", LayoutDirection.Ltr),
    JALANDHRY("ur.jalandhry", "Urdu — Jalandhry", "Fateh Muhammad Jalandhry", LayoutDirection.Rtl),
    NADWI("hi.hindi", "Hindi — Nadwi & Khan", "Suhel Farooq Khan & Saifur Rahman Nadwi", LayoutDirection.Ltr),
}

data class SurahSummary(
    val number: Int,
    val englishName: String,
    val arabicName: String,
    val ayahCount: Int,
    val reviewStatus: ReviewStatus = ReviewStatus.UNDER_REVIEW,
    val englishNameTranslation: String = "",
    val revelationType: String = "",
)

data class QuranVerse(
    val numberInSurah: Int,
    val arabicText: String,
    val translations: Map<String, String>,
)

data class SurahDetail(
    val number: Int,
    val arabicName: String,
    val englishName: String,
    val englishNameTranslation: String,
    val revelationType: String,
    val numberOfAyahs: Int,
    val sourceApi: String,
    val arabicEdition: String,
    val reviewStatus: ReviewStatus,
    val verses: List<QuranVerse>,
)

data class LibraryCategory(
    val id: String,
    val titleEn: String,
    val titleUr: String,
    val titleAr: String,
    val descriptionEn: String,
    val status: ReviewStatus = ReviewStatus.PENDING_REVIEW,
)

data class ProphetSummary(
    val slug: String,
    val nameEn: String,
    val honorific: String,
    val arabicName: String,
    val primaryQuranRef: String,
    val reviewStatus: ReviewStatus = ReviewStatus.PENDING_REVIEW,
)

data class UserPreferences(
    val themeMode: ThemeMode = ThemeMode.SYSTEM,
    val accentPreset: AccentPreset = AccentPreset.GOLD,
    val learningLanguage: LearningLanguage = LearningLanguage.ENGLISH,
    val quranEdition: QuranTranslationEdition = QuranTranslationEdition.SAHEEH,
    val bookmarkedSurahs: Set<Int> = emptySet(),
    val ramadanStartDateNote: String = "Configure after local moon sighting confirmation",
)
