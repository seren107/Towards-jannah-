package com.towardsjannah.app.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.towardsjannah.app.model.LearningLanguage
import com.towardsjannah.app.model.QuranTranslationEdition
import com.towardsjannah.app.model.UserPreferences
import com.towardsjannah.app.ui.theme.AccentPreset
import com.towardsjannah.app.ui.theme.ThemeMode

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SettingsScreen(
    prefs: UserPreferences,
    onSetThemeMode: (ThemeMode) -> Unit,
    onSetAccentPreset: (AccentPreset) -> Unit,
    onSetLearningLanguage: (LearningLanguage) -> Unit,
    onSetQuranEdition: (QuranTranslationEdition) -> Unit,
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp),
    ) {
        Text("Settings", style = MaterialTheme.typography.headlineMedium)

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text("Theme Atmosphere", style = MaterialTheme.typography.titleMedium)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                ThemeMode.entries.forEach { mode ->
                    FilterChip(
                        selected = prefs.themeMode == mode,
                        onClick = { onSetThemeMode(mode) },
                        label = { Text(mode.label) },
                    )
                }
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text("Custom Colour Accent", style = MaterialTheme.typography.titleMedium)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                AccentPreset.entries.forEach { preset ->
                    FilterChip(
                        selected = prefs.accentPreset == preset,
                        onClick = { onSetAccentPreset(preset) },
                        label = { Text(preset.label) },
                    )
                }
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text("Learning Content Language (Interface stays English)", style = MaterialTheme.typography.titleMedium)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                LearningLanguage.entries.forEach { lang ->
                    FilterChip(
                        selected = prefs.learningLanguage == lang,
                        onClick = { onSetLearningLanguage(lang) },
                        label = {
                            Text(if (lang.isAvailable) lang.nativeLabel else "${lang.nativeLabel} (Pending)")
                        },
                    )
                }
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text("Independent Quran Translation", style = MaterialTheme.typography.titleMedium)
            prefs.quranEdition.let { current ->
                QuranTranslationEdition.entries.forEach { edition ->
                    FilterChip(
                        selected = current == edition,
                        onClick = { onSetQuranEdition(edition) },
                        label = { Text(edition.label) },
                    )
                }
            }
        }

        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text("Privacy & Local Storage", style = MaterialTheme.typography.titleMedium)
                Text(
                    text = "No compulsory account. No advertising. No tracking SDKs. Theme, language, and bookmark preferences are stored strictly on your device using Jetpack DataStore.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        }
    }
}
