package com.social.ai.manager.domain.model

enum class PostStatus { DRAFT, PENDING_APPROVAL, APPROVED, SCHEDULED, PUBLISHED, FAILED }

data class ContentPost(
    val id: String,
    val platform: SocialPlatform,
    val title: String,
    val body: String,
    val hashtags: List<String>,
    val hook: String,
    val callToAction: String,
    val postType: String, // Post, Reel, Script, Carousel, Article
    val status: PostStatus,
    val scheduledTime: String, // e.g. "Tomorrow at 5:00 PM"
    val isApproved: Boolean = false,
    val mediaUrl: String? = null
)
