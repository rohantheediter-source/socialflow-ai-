package com.social.ai.manager.presentation.reports

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Download
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.presentation.common.GradientButton
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.theme.*

@Composable
fun WeeklyReportsScreen() {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            HeaderSection(
                title = "Weekly Performance Report",
                subtitle = "Automated AI executive summary for Q1 Week 4"
            )
        }

        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderGlow, RoundedCornerShape(20.dp))
                    .padding(20.dp)
            ) {
                Column {
                    Text(text = "Executive Summary", color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(10.dp))
                    Text(text = "• Net Followers Gained: +4,210 (+14.2%)", color = SuccessGreen, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(text = "• Total Channel Reach: 1,250,000 views", color = HighlightCyan, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(text = "• Top Post: '5 Zero-Day Exploits' (480k views)", color = WarningAmber, fontSize = 13.sp, fontWeight = FontWeight.Medium)

                    Spacer(modifier = Modifier.height(16.dp))
                    Text(text = "Recommended Next Week Plan:", color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(text = "1. Batch 5 YouTube Shorts on AI Security Agents.", color = TextSecondary, fontSize = 12.sp, lineHeight = 17.sp)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = "2. Publish Episode 6 of '30 Days of Cybersecurity'.", color = TextSecondary, fontSize = 12.sp, lineHeight = 17.sp)

                    Spacer(modifier = Modifier.height(20.dp))

                    GradientButton(
                        text = "Download PDF Executive Summary",
                        onClick = {},
                        icon = Icons.Default.Download
                    )
                }
            }
        }
    }
}
