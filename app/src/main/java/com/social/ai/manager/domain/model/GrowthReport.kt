package com.social.ai.manager.domain.model

data class GrowthIssue(
    val title: String,
    val evidence: String,
    val reason: String,
    val solution: String,
    val example: String
)

data class GrowthReport(
    val id: String,
    val overallHealthScore: Int, // 0 - 100
    val mainBottleneck: String,
    val issues: List<GrowthIssue>,
    val growthActionPlan: List<String>
)
