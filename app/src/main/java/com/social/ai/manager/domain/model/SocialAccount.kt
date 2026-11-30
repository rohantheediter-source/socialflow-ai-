package com.social.ai.manager.domain.model

data class SocialAccount(
    val id: String,
    val platform: SocialPlatform,
    val accountName: String,
    val handle: String,
    val profilePictureUrl: String? = null,
    val isConnected: Boolean,
    val followerCount: Int,
    val statusMessage: String
)
