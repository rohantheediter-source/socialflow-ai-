package com.social.ai.manager.domain.model

data class UserProfile(
    val id: String,
    val email: String,
    val name: String,
    val brandName: String,
    val niche: String,
    val targetAudience: String,
    val preferredLanguage: String,
    val contentGoals: List<String>,
    val connectedPlatforms: List<SocialPlatform>
)
