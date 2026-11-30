package com.social.ai.manager.di

import com.social.ai.manager.data.repository.*
import com.social.ai.manager.domain.repository.*
import dagger.Binds
import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
abstract class RepositoryModule {

    @Binds
    @Singleton
    abstract fun bindAuthRepository(impl: MockAuthRepositoryImpl): AuthRepository

    @Binds
    @Singleton
    abstract fun bindContentRepository(impl: MockContentRepositoryImpl): ContentRepository

    @Binds
    @Singleton
    abstract fun bindSeriesRepository(impl: MockSeriesRepositoryImpl): SeriesRepository

    @Binds
    @Singleton
    abstract fun bindAnalyticsRepository(impl: MockAnalyticsRepositoryImpl): AnalyticsRepository

    @Binds
    @Singleton
    abstract fun bindSocialRepository(impl: MockSocialRepositoryImpl): SocialRepository
}
