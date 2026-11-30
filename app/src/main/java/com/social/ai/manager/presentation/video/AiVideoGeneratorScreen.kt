package com.social.ai.manager.presentation.video

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Memory
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.domain.model.VideoStatus
import com.social.ai.manager.presentation.common.GradientButton
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.common.PlatformChip
import com.social.ai.manager.presentation.theme.*

@Composable
fun AiVideoGeneratorScreen() {
    var topicPrompt by remember { mutableStateOf("Top 3 Ransomware Defense Strategies for 2025") }
    var selectedAspectRatio by remember { mutableStateOf("9:16") }
    var selectedVoice by remember { mutableStateOf("Echo (Male Tech)") }
    var isGenerating by remember { mutableStateOf(false) }

    val videoJobs = MockDataFactory.sampleVideoJobs
    val aspectRatios = listOf("9:16", "16:9", "1:1")
    val voices = listOf("Echo (Male Tech)", "Nova (Female Tech)", "Onyx (Deep Voice)", "Fable (British Accent)")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp)
            .verticalScroll(rememberScrollState())
    ) {
        HeaderSection(
            title = "Wan 2.2 AI Video Studio",
            subtitle = "Zero-cost GPU video generation pipeline (Wan 2.2 + Whisper + TTS + FFmpeg)"
        )

        // GPU Connection Status Banner
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(CardGlassGradient)
                .border(1.dp, CardBorderGlow, RoundedCornerShape(16.dp))
                .padding(16.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(42.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(PrimaryBlue.copy(alpha = 0.22f))
                        .border(1.dp, CardBorderGlow, RoundedCornerShape(12.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.Default.Memory, contentDescription = null, tint = HighlightCyan, modifier = Modifier.size(24.dp))
                }
                Spacer(modifier = Modifier.width(12.dp))
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(text = "GPU Backend: RTX 4090 (Online)", color = TextPrimary, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                    }
                    Text(text = "Wan 2.2 Open-Source Model Loaded • VRAM: 14.2 GB / 24 GB", color = TextSecondary, fontSize = 11.sp)
                }
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        // Video Pipeline Steps Visualizer
        Text(text = "Autonomous 9-Step Pipeline Workflow", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(10.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            PipelineStepItem("1. Script", true)
            PipelineStepItem("2. Prompts", true)
            PipelineStepItem("3. Wan 2.2", true)
            PipelineStepItem("4. TTS Voice", true)
            PipelineStepItem("5. Subtitles", true)
        }

        Spacer(modifier = Modifier.height(20.dp))

        // Inputs
        Text(text = "Video Topic", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(6.dp))
        OutlinedTextField(
            value = topicPrompt,
            onValueChange = { topicPrompt = it },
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

        Spacer(modifier = Modifier.height(16.dp))

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            // Aspect Ratio Selection
            Column(modifier = Modifier.weight(1f)) {
                Text(text = "Aspect Ratio", color = TextPrimary, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    aspectRatios.forEach { ratio ->
                        val isSel = selectedAspectRatio == ratio
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .clip(RoundedCornerShape(8.dp))
                                .background(if (isSel) PrimaryBlue else CardDark)
                                .border(1.dp, if (isSel) CardBorderGlow else CardBorderDark, RoundedCornerShape(8.dp))
                                .clickable { selectedAspectRatio = ratio }
                                .padding(vertical = 8.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(text = ratio, color = TextPrimary, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(14.dp))

        // AI Voice Selection
        Text(text = "Narrator Voice", color = TextPrimary, fontSize = 13.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(6.dp))
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            voices.take(2).forEach { voice ->
                val isSel = selectedVoice == voice
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(8.dp))
                        .background(if (isSel) PrimaryBlue else CardDark)
                        .border(1.dp, if (isSel) CardBorderGlow else CardBorderDark, RoundedCornerShape(8.dp))
                        .clickable { selectedVoice = voice }
                        .padding(vertical = 8.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(text = voice, color = TextPrimary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                }
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        GradientButton(
            text = if (isGenerating) "Queuing Wan 2.2 Task..." else "Render Video with Wan 2.2 GPU",
            onClick = { isGenerating = !isGenerating },
            icon = Icons.Default.Movie
        )

        Spacer(modifier = Modifier.height(24.dp))

        Text(text = "Video Rendering Queue & Jobs", color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(10.dp))

        videoJobs.forEach { job ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(18.dp))
                    .padding(16.dp)
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        PlatformChip(platform = job.platform)
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .background((if (job.status == VideoStatus.FINISHED) SuccessGreen else WarningAmber).copy(alpha = 0.15f))
                                .padding(horizontal = 8.dp, vertical = 2.dp)
                        ) {
                            Text(
                                text = if (job.status == VideoStatus.FINISHED) "Ready for Preview" else "${job.progressPercent}% Rendered",
                                color = if (job.status == VideoStatus.FINISHED) SuccessGreen else WarningAmber,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    Text(text = job.topic, color = TextPrimary, fontSize = 15.sp, fontWeight = FontWeight.Bold)
                    Text(text = "Voice: ${job.voice} • Aspect: ${job.aspectRatio}", color = TextSecondary, fontSize = 12.sp)

                    Spacer(modifier = Modifier.height(12.dp))

                    if (job.status == VideoStatus.FINISHED) {
                        // Video Player Placeholder
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(140.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(BackgroundDark)
                                .border(1.dp, CardBorderDark, RoundedCornerShape(12.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(54.dp)
                                    .clip(RoundedCornerShape(27.dp))
                                    .background(PrimaryGradient),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(Icons.Default.PlayArrow, contentDescription = "Play Preview", tint = TextPrimary, modifier = Modifier.size(32.dp))
                            }
                        }
                    } else {
                        LinearProgressIndicator(
                            progress = { job.progressPercent / 100f },
                            color = HighlightCyan,
                            trackColor = CardBorderDark,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(8.dp)
                                .clip(RoundedCornerShape(4.dp))
                        )
                    }
                }
            }
            Spacer(modifier = Modifier.height(12.dp))
        }
    }
}

@Composable
fun PipelineStepItem(title: String, isDone: Boolean) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            modifier = Modifier
                .size(24.dp)
                .clip(RoundedCornerShape(6.dp))
                .background(if (isDone) PrimaryBlue.copy(alpha = 0.2f) else CardDark)
                .border(1.dp, if (isDone) HighlightCyan else CardBorderDark, RoundedCornerShape(6.dp)),
            contentAlignment = Alignment.Center
        ) {
            Icon(Icons.Default.Check, contentDescription = null, tint = if (isDone) HighlightCyan else TextMuted, modifier = Modifier.size(14.dp))
        }
        Spacer(modifier = Modifier.height(4.dp))
        Text(text = title, color = if (isDone) TextPrimary else TextMuted, fontSize = 9.sp, fontWeight = FontWeight.Medium)
    }
}
