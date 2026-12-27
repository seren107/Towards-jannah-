package com.towardsjannah.app.data

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.towardsjannah.app.model.LearningLanguage
import com.towardsjannah.app.model.QuranTranslationEdition
import com.towardsjannah.app.model.UserPreferences
import com.towardsjannah.app.ui.theme.AccentPreset
import com.towardsjannah.app.ui.theme.ThemeMode
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore by preferencesDataStore(name = "towards_jannah_prefs")

class PreferencesRepository(private val context: Context) {

    private object Keys {
        val THEME_MODE = stringPreferencesKey("theme_mode")
        val ACCENT_PRESET = stringPreferencesKey("accent_preset")
        val LEARNING_LANG = stringPreferencesKey("learning_language")
        val QURAN_EDITION = stringPreferencesKey("quran_edition")
        val BOOKMARKED_SURAHS = stringSetPreferencesKey("bookmarked_surahs")
        val RAMADAN_START_NOTE = stringPreferencesKey("ramadan_start_note")
    }

    val preferences: Flow<UserPreferences> = context.dataStore.data.map { prefs ->
        UserPreferences(
            themeMode = ThemeMode.entries.find { it.id == prefs[Keys.THEME_MODE] } ?: ThemeMode.SYSTEM,
            accentPreset = AccentPreset.entries.find { it.id == prefs[Keys.ACCENT_PRESET] } ?: AccentPreset.GOLD,
            learningLanguage = LearningLanguage.entries.find { it.code == prefs[Keys.LEARNING_LANG] }
                ?: LearningLanguage.ENGLISH,
            quranEdition = QuranTranslationEdition.entries.find { it.id == prefs[Keys.QURAN_EDITION] }
                ?: QuranTranslationEdition.SAHEEH,
            bookmarkedSurahs = prefs[Keys.BOOKMARKED_SURAHS]?.mapNotNull { it.toIntOrNull() }?.toSet()
                ?: emptySet(),
            ramadanStartDateNote = prefs[Keys.RAMADAN_START_NOTE]
                ?: "Configure after local moon sighting confirmation",
        )
    }

    suspend fun setThemeMode(mode: ThemeMode) {
        context.dataStore.edit { it[Keys.THEME_MODE] = mode.id }
    }

    suspend fun setAccentPreset(preset: AccentPreset) {
        context.dataStore.edit { it[Keys.ACCENT_PRESET] = preset.id }
    }

    suspend fun setLearningLanguage(language: LearningLanguage) {
        context.dataStore.edit { it[Keys.LEARNING_LANG] = language.code }
    }

    suspend fun setQuranEdition(edition: QuranTranslationEdition) {
        context.dataStore.edit { it[Keys.QURAN_EDITION] = edition.id }
    }

    suspend fun toggleBookmarkSurah(surahNumber: Int) {
        context.dataStore.edit { prefs ->
            val current = prefs[Keys.BOOKMARKED_SURAHS]?.toMutableSet() ?: mutableSetOf()
            val key = surahNumber.toString()
            if (!current.add(key)) current.remove(key)
            prefs[Keys.BOOKMARKED_SURAHS] = current
        }
    }

    suspend fun setRamadanStartNote(note: String) {
        context.dataStore.edit { it[Keys.RAMADAN_START_NOTE] = note }
    }
}
