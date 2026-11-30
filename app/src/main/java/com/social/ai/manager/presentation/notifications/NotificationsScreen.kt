package com.social.ai.manager.presentation.notifications

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Approval
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.theme.*

data class NotificationItem(
    val title: String,
    val time: String,
    val description: String,
    val icon: ImageVector
)

@Composable
fun NotificationsScreen() {
    val list = listOf(
        NotificationItem("Approval Required", "10m ago", "1 Instagram Carousel needs review before 5:30 PM publishing.", Icons.Default.Approval),
        NotificationItem("Wan 2.2 Video Ready", "45m ago", "Video rendering completed on GPU for 'Ransomware Defense'.", Icons.Default.Movie),
        NotificationItem("Publishing Successful", "2h ago", "LinkedIn Article 'Zero-Trust AI' published successfully via API.", Icons.Default.CheckCircle),
        NotificationItem("Weekly Report Ready", "1d ago", "Weekly growth report generated. View insights now.", Icons.Default.Notifications)
    )

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            HeaderSection(
                title = "Notifications & Alerts",
                subtitle = "Real-time updates on approvals, rendering jobs, & publishing"
            )
        }

        items(list) { item ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(18.dp))
                    .padding(16.dp)
            ) {
                Row(verticalAlignment = Alignment.Top) {
                    Box(
                        modifier = Modifier
                            .size(38.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(PrimaryBlue.copy(alpha = 0.22f))
                            .border(1.dp, CardBorderGlow, RoundedCornerShape(12.dp)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(imageVector = item.icon, contentDescription = null, tint = HighlightCyan, modifier = Modifier.size(20.dp))
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(text = item.title, color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.Bold)
                            Text(text = item.time, color = TextMuted, fontSize = 11.sp)
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(text = item.description, color = TextSecondary, fontSize = 12.sp, lineHeight = 17.sp)
                    }
                }
            }
        }
    }
}
