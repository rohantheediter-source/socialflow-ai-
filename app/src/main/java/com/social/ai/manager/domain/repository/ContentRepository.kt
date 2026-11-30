package com.social.ai.manager.domain.repository

import com.social.ai.manager.domain.model.ContentPost
import com.social.ai.manager.domain.model.PostStatus
import com.social.ai.manager.domain.model.ResearchTopic
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.domain.model.VideoJob
import kotlinx.coroutines.flow.Flow

interface ContentRepository {
    fun getPosts(): Flow<List<ContentPost>>
    fun getPendingApprovals(): Flow<List<ContentPost>>
    fun getScheduledPosts(): Flow<List<ContentPost>>
    suspend fun generatePost(platform: SocialPlatform, topic: String, niche: String): Result<ContentPost>
    suspend fun updatePostStatus(postId: String, status: PostStatus): Result<Unit>
    fun getVideoJobs(): Flow<List<VideoJob>>
    suspend fun startWan2VideoGeneration(topic: String, platform: SocialPlatform, aspectRatio: String): Result<VideoJob>
    fun getResearchTopics(): Flow<List<ResearchTopic>>
}
