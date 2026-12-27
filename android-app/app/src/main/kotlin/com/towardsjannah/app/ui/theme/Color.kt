package com.towardsjannah.app.ui.theme

import androidx.compose.ui.graphics.Color

// Dark Mode — Moonlit Midnight Atmosphere
val MidnightCanvas = Color(0xFF0B1322)
val MidnightSurface = Color(0xFF131E33)
val MidnightSurfaceVariant = Color(0xFF1B2842)
val MoonlitText = Color(0xFFF3EEE3)
val MoonlitMuted = Color(0xFFB3BDD0)
val TwilightPurple = Color(0xFF8C84B8)
val MoonlightGold = Color(0xFFD6BC82)

// Light Mode — Soft Floral Atmosphere
val FloralCanvas = Color(0xFFFAF7F4)
val FloralSurface = Color(0xFFFFFFFF)
val FloralSurfaceVariant = Color(0xFFF2ECEF)
val GardenInk = Color(0xFF1F2A26)
val GardenMuted = Color(0xFF53605B)
val SoftSage = Color(0xFF476959)
val SoftLavender = Color(0xFF6B5E8C)
val SoftBlush = Color(0xFF9C6978)
val PowderBlue = Color(0xFF496B8C)

enum class AccentPreset(
    val id: String,
    val label: String,
    val lightPrimary: Color,
    val darkPrimary: Color,
) {
    SAGE("sage", "Quiet Sage", SoftSage, Color(0xFF9BC2AE)),
    LAVENDER("lavender", "Soft Lavender", SoftLavender, TwilightPurple),
    BLUSH("blush", "Petal Blush", SoftBlush, Color(0xFFD9A7B5)),
    POWDER_BLUE("blue", "Powder Blue", PowderBlue, Color(0xFF9FC0DF)),
    GOLD("gold", "Moonlight Gold", Color(0xFF7D6229), MoonlightGold),
}
