package com.social.ai.manager.domain.repository

import com.social.ai.manager.domain.model.SocialAccount
import com.social.ai.manager.domain.model.SocialPlatform
import kotlinx.coroutines.flow.Flow

interface SocialRepository {
    fun getAccounts(): Flow<List<SocialAccount>>
    suspend fun connectAccount(platform: SocialPlatform): Result<SocialAccount>
    suspend fun disconnectAccount(accountId: String): Result<Unit>
}
