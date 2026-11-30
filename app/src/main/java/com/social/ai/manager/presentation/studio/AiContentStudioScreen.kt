package com.social.ai.manager.presentation.studio

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.ContentPost
import com.social.ai.manager.domain.model.PostStatus
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.presentation.common.GradientButton
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.common.PlatformChip
import com.social.ai.manager.presentation.theme.*

@Composable
fun AiContentStudioScreen() {
    var selectedPlatform by remember { mutableStateOf(SocialPlatform.INSTAGRAM) }
    var selectedNiche by remember { mutableStateOf("Cybersecurity") }
    var topicPrompt by remember { mutableStateOf("5 Critical Zero-Day Vulnerabilities in 2025") }
    var generatedPost by remember { mutableStateOf<ContentPost?>(MockDataFactory.samplePosts.first()) }
    var isGenerating by remember { mutableStateOf(false) }

    val niches = listOf("Cybersecurity", "Artificial Intelligence", "Software Engineering", "Business", "Motivation")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp)
            .verticalScroll(rememberScrollState())
    ) {
        HeaderSection(
            title = "Gemini AI Content Studio",
            subtitle = "Generate tailored hooks, posts, carousels, and scripts for each platform"
        )

        // Platform Selector
        Text(text = "Target Platform", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(8.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            SocialPlatform.values().forEach { platform ->
                val isSelected = selectedPlatform == platform
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(12.dp))
                        .background(if (isSelected) PrimaryBlue.copy(alpha = 0.22f) else CardDark)
                        .border(1.5.dp, if (isSelected) CardBorderGlow else CardBorderDark, RoundedCornerShape(12.dp))
                        .clickable { selectedPlatform = platform }
                        .padding(horizontal = 12.dp, vertical = 8.dp)
                ) {
                    PlatformChip(platform = platform)
                }
            }
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Niche Selector Chips
        Text(text = "Niche & Category", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(8.dp))
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(niches) { n ->
                val isSel = selectedNiche == n
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(10.dp))
                        .background(if (isSel) PrimaryBlue else CardDark)
                        .border(1.dp, if (isSel) CardBorderGlow else CardBorderDark, RoundedCornerShape(10.dp))
                        .clickable { selectedNiche = n }
                        .padding(horizontal = 12.dp, vertical = 7.dp)
                ) {
                    Text(
                        text = n,
                        color = TextPrimary,
                        fontSize = 12.sp,
                        fontWeight = if (isSel) FontWeight.Bold else FontWeight.Medium
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Topic Prompt Field
        Text(text = "Topic or Key Theme", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(8.dp))
        OutlinedTextField(
            value = topicPrompt,
            onValueChange = { topicPrompt = it },
            placeholder = { Text("e.g. 5 Cloud Security Mistakes Developers Make...", color = TextMuted) },
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = PrimaryBlue,
                unfocusedBorderColor = CardBorderDark,
                focusedTextColor = TextPrimary,
                unfocusedTextColor = TextPrimary,
                focusedContainerColor = CardDark,
                unfocusedContainerColor = CardDark
            ),
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(20.dp))

        // Generate Action Button
        GradientButton(
            text = if (isGenerating) "Gemini AI Generating..." else "Generate Content with Gemini AI",
            onClick = {
                isGenerating = true
                generatedPost = ContentPost(
                    id = "pst_${System.currentTimeMillis()}",
                    platform = selectedPlatform,
                    title = topicPrompt,
                    body = "Cybersecurity threats are evolving faster than ever in 2025. Here is our breakdown of $topicPrompt and how to mitigate risk across your infrastructure...",
                    hashtags = listOf("#$selectedNiche", "#CyberSecurity", "#AI", "#TechNews"),
                    hook = "Are your cloud servers safe from this 2025 attack vector?",
                    callToAction = "Save this post and drop a comment below for the full security audit guide!",
                    postType = if (selectedPlatform == SocialPlatform.INSTAGRAM) "Carousel" else "Post",
                    status = PostStatus.DRAFT,
                    scheduledTime = "Tomorrow at 5:00 PM"
                )
                isGenerating = false
            },
            icon = Icons.Default.AutoAwesome
        )

        Spacer(modifier = Modifier.height(24.dp))

        // Generated Result Preview Card
        generatedPost?.let { post ->
            Text(text = "Generated AI Output", color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold)
            Spacer(modifier = Modifier.height(10.dp))

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderGlow, RoundedCornerShape(20.dp))
                    .padding(20.dp)
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        PlatformChip(platform = post.platform)
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .background(PrimaryBlue.copy(alpha = 0.15f))
                                .padding(horizontal = 8.dp, vertical = 2.dp)
                        ) {
                            Text(
                                text = "Type: ${post.postType}",
                                color = HighlightCyan,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    Text(text = "Viral Hook:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = post.hook, color = WarningAmber, fontSize = 14.sp, fontWeight = FontWeight.Bold)

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(text = "Caption / Body Content:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = post.body, color = TextPrimary, fontSize = 13.sp, lineHeight = 19.sp)

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(text = "Call to Action:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = post.callToAction, color = HighlightCyan, fontSize = 13.sp, fontWeight = FontWeight.Medium)

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(text = "Hashtags:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = post.hashtags.joinToString(" "), color = SecondaryPurple, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)

                    Spacer(modifier = Modifier.height(20.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        OutlinedButton(
                            onClick = {},
                            shape = RoundedCornerShape(12.dp),
                            border = androidx.compose.foundation.BorderStroke(1.dp, CardBorderDark),
                            colors = ButtonDefaults.outlinedButtonColors(containerColor = CardDark),
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(Icons.Default.Refresh, contentDescription = null, tint = TextPrimary, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(text = "Regenerate", color = TextPrimary, fontSize = 12.sp)
                        }

                        Box(
                            modifier = Modifier
                                .weight(1.3f)
                                .height(42.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(SuccessGreen)
                                .clickable { }
                                .padding(horizontal = 12.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Default.CheckCircle, contentDescription = null, tint = TextPrimary, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(6.dp))
                                Text(text = "Send to Approval", color = TextPrimary, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
    }
}
