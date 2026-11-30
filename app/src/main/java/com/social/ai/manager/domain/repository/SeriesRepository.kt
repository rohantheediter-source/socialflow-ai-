package com.social.ai.manager.domain.repository

import com.social.ai.manager.domain.model.ContentSeries
import com.social.ai.manager.domain.model.SeriesEpisode
import kotlinx.coroutines.flow.Flow

interface SeriesRepository {
    fun getActiveSeries(): Flow<List<ContentSeries>>
    fun getSeriesEpisodes(seriesId: String): Flow<List<SeriesEpisode>>
    suspend fun createSeries(name: String, topic: String, targetAudience: String, totalEpisodes: Int): Result<ContentSeries>
    suspend fun generateNextEpisode(seriesId: String): Result<SeriesEpisode>
}
