package com.social.ai.manager.presentation.navigation

sealed class ScreenRoute(val route: String) {
    object Splash : ScreenRoute("splash")
    object Login : ScreenRoute("login")
    object Register : ScreenRoute("register")
    object Onboarding : ScreenRoute("onboarding")

    // Main 5 Bottom Nav Tabs
    object Home : ScreenRoute("home")
    object Content : ScreenRoute("content")
    object Create : ScreenRoute("create")
    object Analytics : ScreenRoute("analytics")
    object Profile : ScreenRoute("profile")

    // Sub-screens
    object Accounts : ScreenRoute("accounts")
    object Series : ScreenRoute("series")
    object VideoStudio : ScreenRoute("video_studio")
    object Calendar : ScreenRoute("calendar")
    object ApprovalCenter : ScreenRoute("approval_center")
    object ResearchCenter : ScreenRoute("research_center")
    object GrowthAnalyzer : ScreenRoute("growth_analyzer")
    object AudienceInsights : ScreenRoute("audience_insights")
    object CompetitorAnalysis : ScreenRoute("competitor_analysis")
    object WeeklyReports : ScreenRoute("weekly_reports")
    object Notifications : ScreenRoute("notifications")
    object Settings : ScreenRoute("settings")
}
