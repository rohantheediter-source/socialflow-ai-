package com.social.ai.manager.domain.model

data class SeriesEpisode(
    val id: String,
    val seriesId: String,
    val episodeNumber: Int,
    val title: String,
    val topic: String,
    val summary: String,
    val script: String,
    val caption: String,
    val hashtags: List<String>,
    val isPublished: Boolean
)
