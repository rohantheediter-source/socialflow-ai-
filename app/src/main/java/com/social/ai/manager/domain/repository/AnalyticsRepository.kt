package com.social.ai.manager.domain.repository

import com.social.ai.manager.domain.model.AnalyticsData
import com.social.ai.manager.domain.model.GrowthReport
import kotlinx.coroutines.flow.Flow

interface AnalyticsRepository {
    fun getAnalyticsOverview(): Flow<List<AnalyticsData>>
    fun getGrowthReport(): Flow<GrowthReport>
}
