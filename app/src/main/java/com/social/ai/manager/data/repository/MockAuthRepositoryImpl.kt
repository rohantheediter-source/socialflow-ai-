package com.social.ai.manager.data.repository

import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.UserProfile
import com.social.ai.manager.domain.repository.AuthRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MockAuthRepositoryImpl @Inject constructor() : AuthRepository {

    private val currentUser = MutableStateFlow<UserProfile?>(MockDataFactory.sampleProfile)

    override fun getUserProfile(): Flow<UserProfile?> = currentUser

    override suspend fun login(email: String, password: String): Result<UserProfile> {
        val user = MockDataFactory.sampleProfile.copy(email = email)
        currentUser.value = user
        return Result.success(user)
    }

    override suspend fun register(email: String, password: String, name: String): Result<UserProfile> {
        val user = MockDataFactory.sampleProfile.copy(email = email, name = name)
        currentUser.value = user
        return Result.success(user)
    }

    override suspend fun saveOnboardingProfile(
        niche: String,
        audience: String,
        language: String,
        goals: List<String>
    ): Result<UserProfile> {
        val current = currentUser.value ?: MockDataFactory.sampleProfile
        val updated = current.copy(
            niche = niche,
            targetAudience = audience,
            preferredLanguage = language,
            contentGoals = goals
        )
        currentUser.value = updated
        return Result.success(updated)
    }

    override suspend fun logout() {
        currentUser.value = null
    }
}
