package com.social.ai.manager.presentation.navigation

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.social.ai.manager.presentation.accounts.SocialAccountsScreen
import com.social.ai.manager.presentation.analytics.AnalyticsDashboardScreen
import com.social.ai.manager.presentation.approval.ApprovalCenterScreen
import com.social.ai.manager.presentation.audience.AudienceInsightsScreen
import com.social.ai.manager.presentation.auth.LoginScreen
import com.social.ai.manager.presentation.auth.OnboardingScreen
import com.social.ai.manager.presentation.auth.RegisterScreen
import com.social.ai.manager.presentation.calendar.ContentCalendarScreen
import com.social.ai.manager.presentation.competitor.CompetitorAnalysisScreen
import com.social.ai.manager.presentation.dashboard.HomeDashboardScreen
import com.social.ai.manager.presentation.growth.GrowthAnalyzerScreen
import com.social.ai.manager.presentation.notifications.NotificationsScreen
import com.social.ai.manager.presentation.profile.ProfileScreen
import com.social.ai.manager.presentation.reports.WeeklyReportsScreen
import com.social.ai.manager.presentation.research.ResearchCenterScreen
import com.social.ai.manager.presentation.series.DailySeriesManagerScreen
import com.social.ai.manager.presentation.settings.SettingsScreen
import com.social.ai.manager.presentation.splash.SplashScreen
import com.social.ai.manager.presentation.studio.AiContentStudioScreen
import com.social.ai.manager.presentation.theme.BackgroundDark
import com.social.ai.manager.presentation.video.AiVideoGeneratorScreen

@Composable
fun NavGraph(
    navController: NavHostController = rememberNavController()
) {
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route ?: ScreenRoute.Home.route

    val showBottomBar = currentRoute in listOf(
        ScreenRoute.Home.route,
        ScreenRoute.Content.route,
        ScreenRoute.Create.route,
        ScreenRoute.Analytics.route,
        ScreenRoute.Profile.route
    )

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = BackgroundDark
    ) {
        Scaffold(
            containerColor = BackgroundDark,
            bottomBar = {
                if (showBottomBar) {
                    BottomNavBar(
                        currentRoute = currentRoute,
                        onNavigate = { route ->
                            navController.navigate(route) {
                                popUpTo(ScreenRoute.Home.route) { saveState = true }
                                launchSingleTop = true
                                restoreState = true
                            }
                        }
                    )
                }
            }
        ) { paddingValues ->
            NavHost(
                navController = navController,
                startDestination = ScreenRoute.Home.route,
                modifier = Modifier.padding(paddingValues)
            ) {
                composable(ScreenRoute.Splash.route) {
                    SplashScreen(
                        onSplashFinished = {
                            navController.navigate(ScreenRoute.Home.route) {
                                popUpTo(ScreenRoute.Splash.route) { inclusive = true }
                            }
                        }
                    )
                }
                composable(ScreenRoute.Login.route) {
                    LoginScreen(
                        onLoginSuccess = { navController.navigate(ScreenRoute.Home.route) },
                        onNavigateToRegister = { navController.navigate(ScreenRoute.Register.route) }
                    )
                }
                composable(ScreenRoute.Register.route) {
                    RegisterScreen(
                        onRegisterSuccess = { navController.navigate(ScreenRoute.Onboarding.route) },
                        onNavigateToLogin = { navController.navigate(ScreenRoute.Login.route) }
                    )
                }
                composable(ScreenRoute.Onboarding.route) {
                    OnboardingScreen(
                        onOnboardingComplete = { navController.navigate(ScreenRoute.Home.route) }
                    )
                }

                // Main 5 Bottom Nav Tabs
                composable(ScreenRoute.Home.route) {
                    HomeDashboardScreen(
                        onNavigate = { route -> navController.navigate(route) }
                    )
                }
                composable(ScreenRoute.Content.route) {
                    ContentCalendarScreen()
                }
                composable(ScreenRoute.Create.route) {
                    AiContentStudioScreen()
                }
                composable(ScreenRoute.Analytics.route) {
                    AnalyticsDashboardScreen()
                }
                composable(ScreenRoute.Profile.route) {
                    ProfileScreen(
                        onNavigate = { route -> navController.navigate(route) }
                    )
                }

                // Sub-screens
                composable(ScreenRoute.Accounts.route) { SocialAccountsScreen() }
                composable(ScreenRoute.Series.route) { DailySeriesManagerScreen() }
                composable(ScreenRoute.VideoStudio.route) { AiVideoGeneratorScreen() }
                composable(ScreenRoute.Calendar.route) { ContentCalendarScreen() }
                composable(ScreenRoute.ApprovalCenter.route) { ApprovalCenterScreen() }
                composable(ScreenRoute.ResearchCenter.route) { ResearchCenterScreen() }
                composable(ScreenRoute.GrowthAnalyzer.route) { GrowthAnalyzerScreen() }
                composable(ScreenRoute.AudienceInsights.route) { AudienceInsightsScreen() }
                composable(ScreenRoute.CompetitorAnalysis.route) { CompetitorAnalysisScreen() }
                composable(ScreenRoute.WeeklyReports.route) { WeeklyReportsScreen() }
                composable(ScreenRoute.Notifications.route) { NotificationsScreen() }
                composable(ScreenRoute.Settings.route) { SettingsScreen() }
            }
        }
    }
}
