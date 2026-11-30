package com.social.ai.manager.presentation.common

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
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
import com.social.ai.manager.domain.model.PostStatus
import com.social.ai.manager.presentation.theme.*

@Composable
fun StatusBadge(
    status: PostStatus,
    modifier: Modifier = Modifier
) {
    val (bgColor, textColor, label, dotColor) = when (status) {
        PostStatus.DRAFT -> Quadruple(CardDark, TextSecondary, "Draft", TextMuted)
        PostStatus.PENDING_APPROVAL -> Quadruple(WarningAmber.copy(alpha = 0.15f), WarningAmber, "Needs Review", WarningAmber)
        PostStatus.APPROVED -> Quadruple(SuccessGreen.copy(alpha = 0.15f), SuccessGreen, "Approved", SuccessGreen)
        PostStatus.SCHEDULED -> Quadruple(PrimaryBlue.copy(alpha = 0.15f), HighlightCyan, "Scheduled", PrimaryBlue)
        PostStatus.PUBLISHED -> Quadruple(SuccessGreen.copy(alpha = 0.15f), SuccessGreen, "Published", SuccessGreen)
        PostStatus.FAILED -> Quadruple(DangerRed.copy(alpha = 0.15f), DangerRed, "Failed", DangerRed)
    }

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(8.dp))
            .background(bgColor)
            .border(1.dp, dotColor.copy(alpha = 0.35f), RoundedCornerShape(8.dp))
            .padding(horizontal = 9.dp, vertical = 3.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(6.dp)
                    .clip(CircleShape)
                    .background(dotColor)
            )
            Spacer(modifier = Modifier.width(6.dp))
            Text(
                text = label,
                color = textColor,
                fontSize = 11.sp,
                fontWeight = FontWeight.SemiBold
            )
        }
    }
}

private data class Quadruple<A, B, C, D>(val first: A, val second: B, val third: C, val fourth: D)
