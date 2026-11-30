package com.social.ai.manager.presentation.approval

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.PostStatus
import com.social.ai.manager.presentation.common.HeaderSection
import com.social.ai.manager.presentation.common.PlatformChip
import com.social.ai.manager.presentation.common.StatusBadge
import com.social.ai.manager.presentation.theme.*

@Composable
fun ApprovalCenterScreen() {
    var postsList by remember { mutableStateOf(MockDataFactory.samplePosts) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundDark)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            HeaderSection(
                title = "Approval Center",
                subtitle = "Review & approve AI generated posts before server-side publishing"
            )
        }

        items(postsList) { post ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(CardGlassGradient)
                    .border(1.dp, CardBorderDark, RoundedCornerShape(20.dp))
                    .padding(18.dp)
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        PlatformChip(platform = post.platform)
                        StatusBadge(status = post.status)
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    Text(text = "Hook:", color = TextSecondary, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(text = post.hook, color = WarningAmber, fontSize = 14.sp, fontWeight = FontWeight.Bold)

                    Spacer(modifier = Modifier.height(8.dp))
                    Text(text = post.title, color = TextPrimary, fontSize = 15.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(text = post.body, color = TextSecondary, fontSize = 12.sp, lineHeight = 17.sp)

                    Spacer(modifier = Modifier.height(8.dp))
                    Text(text = post.hashtags.joinToString(" "), color = SecondaryPurple, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)

                    Spacer(modifier = Modifier.height(16.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Button(
                            onClick = {
                                postsList = postsList.map {
                                    if (it.id == post.id) it.copy(status = PostStatus.FAILED) else it
                                }
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = DangerRed.copy(alpha = 0.15f)),
                            border = androidx.compose.foundation.BorderStroke(1.dp, DangerRed.copy(alpha = 0.35f)),
                            shape = RoundedCornerShape(10.dp),
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(Icons.Default.Close, contentDescription = null, tint = DangerRed, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(text = "Reject", color = DangerRed, fontSize = 12.sp)
                        }

                        Button(
                            onClick = {
                                postsList = postsList.map {
                                    if (it.id == post.id) it.copy(status = PostStatus.APPROVED, isApproved = true) else it
                                }
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = SuccessGreen),
                            shape = RoundedCornerShape(10.dp),
                            modifier = Modifier.weight(1.5f)
                        ) {
                            Icon(Icons.Default.Check, contentDescription = null, tint = TextPrimary, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(text = "Approve for Publishing", color = TextPrimary, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }
}
