package com.social.ai.manager.data.repository

import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.AnalyticsData
import com.social.ai.manager.domain.model.GrowthReport
import com.social.ai.manager.domain.repository.AnalyticsRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MockAnalyticsRepositoryImpl @Inject constructor() : AnalyticsRepository {

    override fun getAnalyticsOverview(): Flow<List<AnalyticsData>> = MutableStateFlow(MockDataFactory.sampleAnalytics)

    override fun getGrowthReport(): Flow<GrowthReport> = MutableStateFlow(MockDataFactory.sampleGrowthReport)
}
