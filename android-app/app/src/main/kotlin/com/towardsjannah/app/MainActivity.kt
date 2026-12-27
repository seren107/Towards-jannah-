package com.towardsjannah.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.lifecycleScope
import com.towardsjannah.app.data.PreferencesRepository
import com.towardsjannah.app.model.UserPreferences
import com.towardsjannah.app.ui.navigation.TowardsJannahApp
import com.towardsjannah.app.ui.theme.TowardsJannahTheme
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {

    private lateinit var repository: PreferencesRepository

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        repository = PreferencesRepository(applicationContext)

        setContent {
            val prefs by repository.preferences.collectAsStateWithLifecycle(
                initialValue = UserPreferences(),
            )

            TowardsJannahTheme(
                themeMode = prefs.themeMode,
                accentPreset = prefs.accentPreset,
            ) {
                TowardsJannahApp(
                    prefs = prefs,
                    onSetThemeMode = { mode -> lifecycleScope.launch { repository.setThemeMode(mode) } },
                    onSetAccentPreset = { preset -> lifecycleScope.launch { repository.setAccentPreset(preset) } },
                    onSetLearningLanguage = { lang -> lifecycleScope.launch { repository.setLearningLanguage(lang) } },
                    onSetQuranEdition = { edition -> lifecycleScope.launch { repository.setQuranEdition(edition) } },
                    onToggleBookmark = { num -> lifecycleScope.launch { repository.toggleBookmarkSurah(num) } },
                )
            }
        }
    }
}
