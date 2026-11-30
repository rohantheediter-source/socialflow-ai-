package com.social.ai.manager.domain.model

enum class VideoStatus { QUEUED, GENERATING_PROMPTS, WAN_2_2_RENDERING, AUDIO_TTS, SUBTITLES, FINISHED, FAILED }

data class VideoJob(
    val id: String,
    val topic: String,
    val aspectRatio: String, // "9:16", "16:9", "1:1"
    val platform: SocialPlatform,
    val status: VideoStatus,
    val progressPercent: Int, // 0 - 100
    val script: String,
    val voice: String,
    val thumbnailPlaceholder: String? = null
)
