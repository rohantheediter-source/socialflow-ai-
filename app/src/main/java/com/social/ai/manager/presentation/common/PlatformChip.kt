package com.social.ai.manager.presentation.common

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.presentation.theme.*

@Composable
fun PlatformChip(
    platform: SocialPlatform,
    modifier: Modifier = Modifier
) {
    val (bgColor, textColor, borderColor) = when (platform) {
        SocialPlatform.INSTAGRAM -> Triple(
            InstagramGradientStart.copy(alpha = 0.18f),
            Color(0xFFFF7A90),
            InstagramGradientStart.copy(alpha = 0.45f)
        )
        SocialPlatform.YOUTUBE -> Triple(
            YoutubeRed.copy(alpha = 0.18f),
            Color(0xFFFF5C5C),
            YoutubeRed.copy(alpha = 0.45f)
        )
        SocialPlatform.LINKEDIN -> Triple(
            LinkedinBlue.copy(alpha = 0.18f),
            HighlightCyan,
            LinkedinBlue.copy(alpha = 0.45f)
        )
        SocialPlatform.FACEBOOK -> Triple(
            FacebookBlue.copy(alpha = 0.18f),
            Color(0xFF5B9DFF),
            FacebookBlue.copy(alpha = 0.45f)
        )
    }

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(8.dp))
            .background(bgColor)
            .border(1.dp, borderColor, RoundedCornerShape(8.dp))
            .padding(horizontal = 9.dp, vertical = 3.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = platform.displayName,
            color = textColor,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            letterSpacing = 0.2.sp
        )
    }
}
