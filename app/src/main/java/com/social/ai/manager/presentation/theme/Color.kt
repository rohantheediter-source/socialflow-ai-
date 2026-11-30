package com.social.ai.manager.presentation.theme

import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color

// High-End AI-Powered SaaS Dark Theme Palette
// Core Palette
val BackgroundDark = Color(0xFF080D18)       // Main Background
val SurfaceDark = Color(0xFF101827)          // Secondary Background
val CardDark = Color(0xFF151F30)             // Card Background
val CardBorderDark = Color(0xFF1F2E47)       // Subtle Card Border
val CardBorderGlow = Color(0x33477BFF)       // Glass Glow Border

// Accents & Highlights
val PrimaryBlue = Color(0xFF477BFF)          // Primary Accent
val PrimaryBlueVariant = Color(0xFF2E63F5)
val SecondaryPurple = Color(0xFF9B6DFF)      // Secondary Accent
val SecondaryPurpleVariant = Color(0xFF814CF5)
val HighlightCyan = Color(0xFF26D9E8)        // Highlight Accent
val SecondaryCyan = Color(0xFF26D9E8)        // Aliased for backward compatibility
val SecondaryCyanVariant = Color(0xFF19B2BF)

// Typography Colors
val TextPrimary = Color(0xFFF5F7FF)          // Primary Text
val TextSecondary = Color(0xFF94A3B8)        // Secondary Text
val TextMuted = Color(0xFF64748B)

// Status & Alert Indicators
val SuccessGreen = Color(0xFF10B981)
val WarningAmber = Color(0xFFF59E0B)
val DangerRed = Color(0xFFEF4444)

// Platform Specific Accents
val InstagramGradientStart = Color(0xFF833AB4)
val InstagramGradientEnd = Color(0xFFFD1D1D)
val FacebookBlue = Color(0xFF1877F2)
val YoutubeRed = Color(0xFFFF0000)
val LinkedinBlue = Color(0xFF0A66C2)
val TwitterBlue = Color(0xFF1D9BF0)
val TikTokPink = Color(0xFFFE2C55)

// Premium SaaS Gradients
val PrimaryGradient = Brush.linearGradient(
    listOf(PrimaryBlue, SecondaryPurple)
)

val PrimaryGradientReversed = Brush.linearGradient(
    listOf(SecondaryPurple, PrimaryBlue)
)

val HighlightGradient = Brush.linearGradient(
    listOf(HighlightCyan, PrimaryBlue)
)

val CardGlassGradient = Brush.verticalGradient(
    listOf(
        Color(0xFF1B283F).copy(alpha = 0.95f),
        Color(0xFF151F30).copy(alpha = 0.90f)
    )
)

val GlowGradient = Brush.radialGradient(
    listOf(
        PrimaryBlue.copy(alpha = 0.25f),
        Color.Transparent
    )
)
