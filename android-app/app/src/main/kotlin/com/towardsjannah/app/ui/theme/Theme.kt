package com.towardsjannah.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

enum class ThemeMode(val id: String, val label: String) {
    SYSTEM("system", "System Default"),
    LIGHT("light", "Soft Floral (Light)"),
    DARK("dark", "Moonlit Night (Dark)"),
}

@Composable
fun TowardsJannahTheme(
    themeMode: ThemeMode = ThemeMode.SYSTEM,
    accentPreset: AccentPreset = AccentPreset.GOLD,
    content: @Composable () -> Unit,
) {
    val isDark = when (themeMode) {
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
    }

    val colorScheme = if (isDark) {
        darkColorScheme(
            primary = accentPreset.darkPrimary,
            onPrimary = Color(0xFF0E1421),
            secondary = TwilightPurple,
            onSecondary = MoonlitText,
            background = MidnightCanvas,
            onBackground = MoonlitText,
            surface = MidnightSurface,
            onSurface = MoonlitText,
            surfaceVariant = MidnightSurfaceVariant,
            onSurfaceVariant = MoonlitMuted,
            outline = Color(0x33F3EEE3),
        )
    } else {
        lightColorScheme(
            primary = accentPreset.lightPrimary,
            onPrimary = Color.White,
            secondary = SoftLavender,
            onSecondary = Color.White,
            background = FloralCanvas,
            onBackground = GardenInk,
            surface = FloralSurface,
            onSurface = GardenInk,
            surfaceVariant = FloralSurfaceVariant,
            onSurfaceVariant = GardenMuted,
            outline = Color(0x281F2A26),
        )
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = TowardsJannahTypography,
        content = content,
    )
}
