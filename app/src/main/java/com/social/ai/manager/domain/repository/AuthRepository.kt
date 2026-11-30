package com.social.ai.manager.domain.repository

import com.social.ai.manager.domain.model.UserProfile
import kotlinx.coroutines.flow.Flow

interface AuthRepository {
    fun getUserProfile(): Flow<UserProfile?>
    suspend fun login(email: String, password: String): Result<UserProfile>
    suspend fun register(email: String, password: String, name: String): Result<UserProfile>
    suspend fun saveOnboardingProfile(niche: String, audience: String, language: String, goals: List<String>): Result<UserProfile>
    suspend fun logout()
}
