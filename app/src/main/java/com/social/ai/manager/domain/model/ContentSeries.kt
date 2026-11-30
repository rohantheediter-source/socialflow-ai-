package com.social.ai.manager.domain.model

data class ContentSeries(
    val id: String,
    val name: String,
    val topic: String,
    val targetAudience: String,
    val totalEpisodes: Int,
    val currentEpisode: Int,
    val isActive: Boolean
)
