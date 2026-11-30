package com.social.ai.manager

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.social.ai.manager.presentation.navigation.NavGraph
import com.social.ai.manager.presentation.theme.AiSocialTheme
import dagger.hilt.android.AndroidEntryPoint

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AiSocialTheme {
                NavGraph()
            }
        }
    }
}
