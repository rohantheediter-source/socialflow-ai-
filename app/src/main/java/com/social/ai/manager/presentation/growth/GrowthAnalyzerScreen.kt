package com.social.ai.manager.presentation.growth

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Psychology
import androidx.compose.material.icons.filled.Warning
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
fun GrowthAnalyzerScreen() {
    val report = MockDataFactory.sampleGrowthReport

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            HeaderSection(
                title = "AI Growth Analyzer",
                subtitle = "Ask AI: 'Why is my account not growing?' to diagnose bottlenecks"
            )
        }

        item {
            GradientButton(
                text = "Run AI Growth Diagnosis",
                onClick = {},
                icon = Icons.Default.Psychology
            )
        }

        // Overall Channel Health Score Card
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderGlow, RoundedCornerShape(20.dp))
                    .padding(20.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(text = "Channel Health Score", color = TextSecondary, fontSize = 13.sp)
                        Text(text = "${report.overallHealthScore} / 100", color = HighlightCyan, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(text = "Main Bottleneck: ${report.mainBottleneck}", color = WarningAmber, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }

        item {
            Text(text = "Identified Issues & Solutions", color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold)
        }

        items(report.issues) { issue ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(18.dp))
                    .padding(18.dp)
            ) {
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.Warning, contentDescription = null, tint = DangerRed, modifier = Modifier.size(20.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(text = issue.title, color = DangerRed, fontSize = 15.sp, fontWeight = FontWeight.Bold)
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    Text(text = "Supporting Evidence:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Text(text = issue.evidence, color = TextPrimary, fontSize = 12.sp)

                    Spacer(modifier = Modifier.height(8.dp))
                    Text(text = "Possible Reason:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Text(text = issue.reason, color = TextSecondary, fontSize = 12.sp)

                    Spacer(modifier = Modifier.height(8.dp))
                    Text(text = "Recommended Solution:", color = SuccessGreen, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Text(text = issue.solution, color = SuccessGreen, fontSize = 12.sp, fontWeight = FontWeight.Medium)

                    Spacer(modifier = Modifier.height(8.dp))
                    Text(text = "Example Improvement:", color = HighlightCyan, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Text(text = issue.example, color = HighlightCyan, fontSize = 12.sp)
                }
            }
        }

        item {
            Text(text = "Personalized 30-Day Growth Plan", color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold)
        }

        items(report.growthActionPlan) { step ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(14.dp))
                    .padding(14.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null, tint = HighlightCyan, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(10.dp))
                    Text(text = step, color = TextPrimary, fontSize = 13.sp)
                }
            }
        }
    }
}
