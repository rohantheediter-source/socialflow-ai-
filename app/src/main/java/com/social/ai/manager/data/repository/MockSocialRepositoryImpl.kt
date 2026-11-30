package com.social.ai.manager.data.repository

import com.social.ai.manager.data.mock.MockDataFactory
import com.social.ai.manager.domain.model.SocialAccount
import com.social.ai.manager.domain.model.SocialPlatform
import com.social.ai.manager.domain.repository.SocialRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class MockSocialRepositoryImpl @Inject constructor() : SocialRepository {

    private val accountsState = MutableStateFlow(MockDataFactory.sampleAccounts)

    override fun getAccounts(): Flow<List<SocialAccount>> = accountsState

    override suspend fun connectAccount(platform: SocialPlatform): Result<SocialAccount> {
        val newAcc = SocialAccount(
            id = "acc_${System.currentTimeMillis()}",
            platform = platform,
            accountName = "${platform.displayName} Account",
            handle = "@connected_${platform.name.lowercase()}",
            profilePictureUrl = null,
            isConnected = true,
            followerCount = 1500,
            statusMessage = "Connected & Active"
        )
        accountsState.value = accountsState.value.map { acc ->
            if (acc.platform == platform) newAcc else acc
        }
        return Result.success(newAcc)
    }

    override suspend fun disconnectAccount(accountId: String): Result<Unit> {
        accountsState.value = accountsState.value.map { acc ->
            if (acc.id == accountId) acc.copy(isConnected = false, statusMessage = "Disconnected") else acc
        }
        return Result.success(Unit)
    }
}
