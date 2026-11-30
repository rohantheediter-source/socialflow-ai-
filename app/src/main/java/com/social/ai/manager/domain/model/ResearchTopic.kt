package com.social.ai.manager.domain.model

data class ResearchTopic(
    val id: String,
    val title: String,
    val niche: String,
    val viralityScore: Int, // 0 - 100
    val summary: String,
    val keyTakeaways: List<String>,
    val sources: List<String>
)
