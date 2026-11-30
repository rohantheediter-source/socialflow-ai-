package com.social.ai.manager.domain.model

data class AnalyticsData(
    val platform: SocialPlatform,
    val followers: Int,
    val followersChange: String,
    val reach: Int,
    val impressions: Int,
    val engagementRate: Double,
    val topPerformingPost: String
)
