package com.social.ai.manager.data.repository

import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.*
import com.social.ai.manager.domain.repository.ContentRepository
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MockContentRepositoryImpl @Inject constructor() : ContentRepository {

    private val postsState = MutableStateFlow(MockDataFactory.samplePosts)
    private val videoJobsState = MutableStateFlow(MockDataFactory.sampleVideoJobs)

    override fun getPosts(): Flow<List<ContentPost>> = postsState

    override fun getPendingApprovals(): Flow<List<ContentPost>> {
        val pending = postsState.value.filter { !it.isApproved || it.status == PostStatus.PENDING_APPROVAL }
        return MutableStateFlow(pending)
    }

    override fun getScheduledPosts(): Flow<List<ContentPost>> {
        val scheduled = postsState.value.filter { it.status == PostStatus.SCHEDULED || it.status == PostStatus.APPROVED }
        return MutableStateFlow(scheduled)
    }

    override suspend fun generatePost(
        platform: SocialPlatform,
        topic: String,
        niche: String
    ): Result<ContentPost> = withContext(Dispatchers.IO) {
        var captionText = "Generated AI post content for topic '$topic' in niche '$niche'. Tailored specifically for ${platform.displayName} audience with high-engagement hooks..."
        var hookText = "Why you shouldn't ignore $topic in 2025!"
        var ctaText = "Follow for daily ${platform.displayName} insights!"
        var hashtagsList = listOf("#$niche", "#AI", "#ContentCreation", "#${platform.displayName}")

        try {
            // Connect to secure backend API which holds GEMINI_API_KEY (never exposed in APK)
            val url = URL("http://10.0.2.2:5000/api/ai/caption")
            val conn = (url.openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 4000
                readTimeout = 4000
                setRequestProperty("Content-Type", "application/json")
                doOutput = true
            }

            val jsonBody = JSONObject().apply {
                put("topic", topic)
                put("platform", platform.name.lowercase())
                put("tone", "punchy and engaging")
                put("targetAudience", niche)
            }

            OutputStreamWriter(conn.outputStream).use { writer ->
                writer.write(jsonBody.toString())
                writer.flush()
            }

            if (conn.responseCode in 200..299) {
                val responseStr = BufferedReader(InputStreamReader(conn.inputStream)).use { it.readText() }
                val respJson = JSONObject(responseStr)
                if (respJson.has("caption")) captionText = respJson.getString("caption")
                if (respJson.has("hook")) hookText = respJson.getString("hook")
                if (respJson.has("callToAction")) ctaText = respJson.getString("callToAction")
                if (respJson.has("hashtags")) {
                    val arr = respJson.getJSONArray("hashtags")
                    val tags = mutableListOf<String>()
                    for (i in 0 until arr.length()) {
                        tags.add(arr.getString(i))
                    }
                    if (tags.isNotEmpty()) hashtagsList = tags
                }
            }
        } catch (_: Exception) {
            // Graceful fallback to local generator if offline
        }

        val newPost = ContentPost(
            id = "pst_${System.currentTimeMillis()}",
            platform = platform,
            title = topic,
            body = captionText,
            hashtags = hashtagsList,
            hook = hookText,
            callToAction = ctaText,
            postType = "Post",
            status = PostStatus.DRAFT,
            scheduledTime = "Tomorrow at 4:00 PM",
            isApproved = false
        )
        postsState.value = listOf(newPost) + postsState.value
        Result.success(newPost)
    }

    override suspend fun updatePostStatus(postId: String, status: PostStatus): Result<Unit> {
        postsState.value = postsState.value.map { post ->
            if (post.id == postId) {
                post.copy(
                    status = status,
                    isApproved = status == PostStatus.APPROVED || status == PostStatus.SCHEDULED
                )
            } else post
        }
        return Result.success(Unit)
    }

    override fun getVideoJobs(): Flow<List<VideoJob>> = videoJobsState

    override suspend fun startWan2VideoGeneration(
        topic: String,
        platform: SocialPlatform,
        aspectRatio: String
    ): Result<VideoJob> {
        val job = VideoJob(
            id = "vid_${System.currentTimeMillis()}",
            topic = topic,
            aspectRatio = aspectRatio,
            platform = platform,
            status = VideoStatus.WAN_2_2_RENDERING,
            progressPercent = 15,
            script = "Script for video on '$topic'...",
            voice = "Echo (Male Tech)"
        )
        videoJobsState.value = listOf(job) + videoJobsState.value
        return Result.success(job)
    }

    override fun getResearchTopics(): Flow<List<ResearchTopic>> = MutableStateFlow(MockDataFactory.sampleResearchTopics)
}
