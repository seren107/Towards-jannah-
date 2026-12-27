package com.towardsjannah.app.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.material3.MaterialTheme

/**
 * Pure Jetpack Compose atmospheric backdrop — zero photographs, zero Prophet depictions.
 * Dark mode: subtle crescent moon and quiet stars over midnight navy.
 * Light mode: gentle lavender, sage, and blush washes with minimal floral geometry.
 */
@Composable
fun AtmosphericBackdrop(modifier: Modifier = Modifier) {
    val bgColor = MaterialTheme.colorScheme.background
    val isDark = bgColor.luminance() < 0.4f

    Canvas(modifier = modifier.fillMaxSize()) {
        if (isDark) {
            drawRect(
                brush = Brush.verticalGradient(
                    colors = listOf(Color(0xFF0A1120), Color(0xFF121C30), Color(0xFF0D1726)),
                ),
            )
            // Soft twilight aura
            drawCircle(
                brush = Brush.radialGradient(
                    colors = listOf(Color(0x229C8FC4), Color.Transparent),
                    center = Offset(size.width * 0.2f, size.height * 0.78f),
                    radius = size.width * 0.75f,
                ),
                center = Offset(size.width * 0.2f, size.height * 0.78f),
                radius = size.width * 0.75f,
            )
            // Minimalist crescent moon (top-end)
            val moonCenter = Offset(size.width * 0.84f, size.height * 0.14f)
            val moonRadius = size.minDimension * 0.06f
            drawCircle(color = Color(0x88E2D4B0), radius = moonRadius, center = moonCenter)
            drawCircle(
                color = Color(0xFF0D1628),
                radius = moonRadius * 0.86f,
                center = Offset(moonCenter.x + moonRadius * 0.36f, moonCenter.y - moonRadius * 0.22f),
            )
            // Subtle star points
            val stars = listOf(
                Triple(0.14f, 0.12f, 2.2f),
                Triple(0.28f, 0.22f, 1.5f),
                Triple(0.46f, 0.09f, 1.8f),
                Triple(0.68f, 0.19f, 1.6f),
                Triple(0.18f, 0.42f, 1.4f),
                Triple(0.88f, 0.36f, 2.0f),
                Triple(0.76f, 0.62f, 1.4f),
            )
            stars.forEach { (fx, fy, r) ->
                drawCircle(
                    color = Color(0x88EFEAE0),
                    radius = r,
                    center = Offset(size.width * fx, size.height * fy),
                )
            }
        } else {
            drawRect(
                brush = Brush.verticalGradient(
                    colors = listOf(Color(0xFFFAF7F4), Color(0xFFF6ECEE), Color(0xFFEDF3EE)),
                ),
            )
            drawCircle(
                brush = Brush.radialGradient(
                    colors = listOf(Color(0x33D9C9E3), Color.Transparent),
                    center = Offset(size.width * 0.85f, size.height * 0.15f),
                    radius = size.width * 0.6f,
                ),
                center = Offset(size.width * 0.85f, size.height * 0.15f),
                radius = size.width * 0.6f,
            )
            drawCircle(
                brush = Brush.radialGradient(
                    colors = listOf(Color(0x33BDD4C4), Color.Transparent),
                    center = Offset(size.width * 0.15f, size.height * 0.82f),
                    radius = size.width * 0.65f,
                ),
                center = Offset(size.width * 0.15f, size.height * 0.82f),
                radius = size.width * 0.65f,
            )
        }
    }
}
