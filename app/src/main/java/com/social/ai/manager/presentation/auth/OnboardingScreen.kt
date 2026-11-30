package com.social.ai.manager.presentation.auth

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.presentation.common.GradientButton
import com.social.ai.manager.presentation.common.PlatformChip
import com.social.ai.manager.presentation.theme.*

@Composable
fun OnboardingScreen(
    onOnboardingComplete: () -> Unit
) {
    var brandName by remember { mutableStateOf("CyberPulse Tech") }
    var niche by remember { mutableStateOf("Cybersecurity & AI") }
    var targetAudience by remember { mutableStateOf("Developers & Tech Leaders") }
    var selectedPlatforms by remember { mutableStateOf(setOf(SocialPlatform.INSTAGRAM, SocialPlatform.YOUTUBE, SocialPlatform.LINKEDIN, SocialPlatform.FACEBOOK)) }

    val nichesList = listOf("Technology", "Cybersecurity", "Business", "Motivation", "Gaming", "Education", "Entertainment")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(24.dp)
            .verticalScroll(rememberScrollState())
    ) {
        Spacer(modifier = Modifier.height(24.dp))
        Text(
            text = "Setup AI Brand Profile",
            color = TextPrimary,
            fontSize = 26.sp,
            fontWeight = FontWeight.Bold
        )
        Text(
            text = "Tell Gemini AI about your niche so it generates personalized content.",
            color = TextSecondary,
            fontSize = 13.sp,
            modifier = Modifier.padding(top = 4.dp, bottom = 24.dp)
        )

        OutlinedTextField(
            value = brandName,
            onValueChange = { brandName = it },
            label = { Text("Brand / Channel Name", color = TextSecondary) },
            singleLine = true,
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = PrimaryBlue,
                unfocusedBorderColor = CardBorderDark,
                focusedTextColor = TextPrimary,
                unfocusedTextColor = TextPrimary
            ),
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(16.dp))

        OutlinedTextField(
            value = niche,
            onValueChange = { niche = it },
            label = { Text("Primary Niche", color = TextSecondary) },
            singleLine = true,
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = PrimaryBlue,
                unfocusedBorderColor = CardBorderDark,
                focusedTextColor = TextPrimary,
                unfocusedTextColor = TextPrimary
            ),
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(12.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            nichesList.take(3).forEach { item ->
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(8.dp))
                        .background(if (niche == item) PrimaryBlue else CardDark)
                        .border(1.dp, CardBorderDark, RoundedCornerShape(8.dp))
                        .clickable { niche = item }
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Text(text = item, color = TextPrimary, fontSize = 12.sp)
                }
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        OutlinedTextField(
            value = targetAudience,
            onValueChange = { targetAudience = it },
            label = { Text("Target Audience Description", color = TextSecondary) },
            singleLine = true,
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = PrimaryBlue,
                unfocusedBorderColor = CardBorderDark,
                focusedTextColor = TextPrimary,
                unfocusedTextColor = TextPrimary
            ),
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(24.dp))

        Text(
            text = "Select Supported Platforms",
            color = TextPrimary,
            fontSize = 16.sp,
            fontWeight = FontWeight.Bold
        )
        Text(
            text = "Only official Instagram, Facebook, YouTube & LinkedIn are supported.",
            color = TextSecondary,
            fontSize = 12.sp,
            modifier = Modifier.padding(bottom = 12.dp)
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            SocialPlatform.values().forEach { platform ->
                val isSelected = selectedPlatforms.contains(platform)
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(12.dp))
                        .background(if (isSelected) PrimaryBlue.copy(alpha = 0.25f) else CardDark)
                        .border(1.5.dp, if (isSelected) SecondaryCyan else CardBorderDark, RoundedCornerShape(12.dp))
                        .clickable {
                            selectedPlatforms = if (isSelected) selectedPlatforms - platform else selectedPlatforms + platform
                        }
                        .padding(horizontal = 12.dp, vertical = 8.dp)
                ) {
                    PlatformChip(platform = platform)
                }
            }
        }

        Spacer(modifier = Modifier.height(36.dp))

        GradientButton(
            text = "Save & Launch Dashboard",
            onClick = onOnboardingComplete
        )
    }
}
