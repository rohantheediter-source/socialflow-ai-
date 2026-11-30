package com.social.ai.manager.data.repository

import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.ContentSeries
import com.social.ai.manager.domain.model.SeriesEpisode
import com.social.ai.manager.domain.repository.SeriesRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MockSeriesRepositoryImpl @Inject constructor() : SeriesRepository {

    private val seriesState = MutableStateFlow(MockDataFactory.sampleSeries)
    private val episodesState = MutableStateFlow(MockDataFactory.sampleEpisodes)

    override fun getActiveSeries(): Flow<List<ContentSeries>> = seriesState

    override fun getSeriesEpisodes(seriesId: String): Flow<List<SeriesEpisode>> {
        val filtered = episodesState.value.filter { it.seriesId == seriesId }
        return MutableStateFlow(filtered)
    }

    override suspend fun createSeries(
        name: String,
        topic: String,
        targetAudience: String,
        totalEpisodes: Int
    ): Result<ContentSeries> {
        val newSeries = ContentSeries(
            id = "srs_${System.currentTimeMillis()}",
            name = name,
            topic = topic,
            targetAudience = targetAudience,
            totalEpisodes = totalEpisodes,
            currentEpisode = 1,
            isActive = true
        )
        seriesState.value = listOf(newSeries) + seriesState.value
        return Result.success(newSeries)
    }

    override suspend fun generateNextEpisode(seriesId: String): Result<SeriesEpisode> {
        val series = seriesState.value.find { it.id == seriesId }
            ?: return Result.failure(Exception("Series not found"))

        val nextNum = series.currentEpisode + 1
        val newEp = SeriesEpisode(
            id = "ep_${System.currentTimeMillis()}",
            seriesId = seriesId,
            episodeNumber = nextNum,
            title = "Episode $nextNum: Advanced ${series.topic} Deep Dive",
            topic = "Next logical progression topic for episode $nextNum in ${series.name}",
            summary = "Summary of episode $nextNum maintaining series continuity.",
            script = "Comprehensive episode script generated automatically...",
            caption = "Episode $nextNum caption...",
            hashtags = listOf("#${series.name.replace(" ", "")}", "#Episode$nextNum"),
            isPublished = false
        )

        episodesState.value = episodesState.value + newEp
        seriesState.value = seriesState.value.map {
            if (it.id == seriesId) it.copy(currentEpisode = nextNum) else it
        }

        return Result.success(newEp)
    }
}
