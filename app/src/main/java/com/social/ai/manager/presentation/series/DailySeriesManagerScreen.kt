package com.social.ai.manager.presentation.series

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.PlayCircle
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.presentation.common.GradientButton
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.theme.*

@Composable
fun DailySeriesManagerScreen() {
    val seriesList = MockDataFactory.sampleSeries
    val episodes = MockDataFactory.sampleEpisodes

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            HeaderSection(
                title = "Daily Series Manager",
                subtitle = "Automated continuous daily content series (e.g. 30 Days of Cybersecurity)"
            )
        }

        // Active Series Card
        items(seriesList) { series ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderGlow, RoundedCornerShape(20.dp))
                    .padding(18.dp)
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = series.name,
                            color = TextPrimary,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(8.dp))
                                .background(SuccessGreen.copy(alpha = 0.15f))
                                .padding(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Text(text = "Active Series", color = SuccessGreen, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    Text(text = "Topic: ${series.topic}", color = TextSecondary, fontSize = 13.sp)

                    Spacer(modifier = Modifier.height(14.dp))

                    // Episode Progress Bar
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Progress: Episode ${series.currentEpisode} of ${series.totalEpisodes}",
                            color = HighlightCyan,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = "${(series.currentEpisode.toFloat() / series.totalEpisodes * 100).toInt()}%",
                            color = TextSecondary,
                            fontSize = 12.sp
                        )
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    LinearProgressIndicator(
                        progress = { series.currentEpisode.toFloat() / series.totalEpisodes },
                        color = HighlightCyan,
                        trackColor = CardBorderDark,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp)
                            .clip(RoundedCornerShape(4.dp))
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    GradientButton(
                        text = "Generate Episode ${series.currentEpisode + 1} with AI",
                        onClick = {},
                        icon = Icons.Default.AutoAwesome
                    )
                }
            }
        }

        item {
            Text(
                text = "Episode History & Memory Context",
                color = TextPrimary,
                fontSize = 17.sp,
                fontWeight = FontWeight.Bold
            )
        }

        // Episode List
        items(episodes) { ep ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(16.dp))
                    .padding(16.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = if (ep.isPublished) Icons.Default.CheckCircle else Icons.Default.PlayCircle,
                        contentDescription = null,
                        tint = if (ep.isPublished) SuccessGreen else WarningAmber,
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Episode ${ep.episodeNumber}: ${ep.title}",
                            color = TextPrimary,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = ep.summary,
                            color = TextSecondary,
                            fontSize = 12.sp,
                            maxLines = 1
                        )
                    }
                }
            }
        }
    }
}
