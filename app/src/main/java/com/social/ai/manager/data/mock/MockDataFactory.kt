package com.social.ai.manager.data.mock

import com.social.ai.manager.domain.model.*

object MockDataFactory {

    val sampleProfile = UserProfile(
        id = "usr_9921",
        email = "alex.dev@ai-social.com",
        name = "Alex Vance",
        brandName = "CyberPulse Tech",
        niche = "Cybersecurity & AI",
        targetAudience = "Tech Professionals, Software Engineers, & Founders",
        preferredLanguage = "English (US)",
        contentGoals = listOf("Brand Awareness", "Lead Generation", "Daily Educational Series"),
        connectedPlatforms = listOf(
            SocialPlatform.INSTAGRAM,
            SocialPlatform.YOUTUBE,
            SocialPlatform.LINKEDIN,
            SocialPlatform.FACEBOOK
        )
    )

    val sampleAccounts = listOf(
        SocialAccount("acc_1", SocialPlatform.INSTAGRAM, "CyberPulse Official", "@cyberpulse_ai", null, true, 42800, "Active & Syncing"),
        SocialAccount("acc_2", SocialPlatform.YOUTUBE, "CyberPulse Hub", "@cyberpulse_yt", null, true, 118000, "Active & Syncing"),
        SocialAccount("acc_3", SocialPlatform.LINKEDIN, "CyberPulse Inc", "cyberpulse-inc", null, true, 19400, "Active & Syncing"),
        SocialAccount("acc_4", SocialPlatform.FACEBOOK, "CyberPulse Community", "@cyberpulse_fb", null, true, 8900, "Active & Syncing")
    )

    val samplePosts = listOf(
        ContentPost(
            id = "pst_101",
            platform = SocialPlatform.INSTAGRAM,
            title = "5 Critical Zero-Day Vulnerabilities in 2025",
            body = "Cybersecurity threats are evolving faster than ever. Here are 5 zero-day exploits every developer and IT admin must protect against today...",
            hashtags = listOf("#CyberSecurity", "#Infosec", "#TechNews", "#AI", "#DeveloperTips"),
            hook = "Are your cloud servers safe from this 2025 stealth attack?",
            callToAction = "Save this post and drop a comment below for the full patch guide!",
            postType = "Carousel",
            status = PostStatus.PENDING_APPROVAL,
            scheduledTime = "Today, 5:30 PM",
            isApproved = false
        ),
        ContentPost(
            id = "pst_102",
            platform = SocialPlatform.YOUTUBE,
            title = "How Quantum Cryptography Will Break Encryption",
            body = "In this short episode, we unpack lattice-based post-quantum cryptography and why NIST is rushing new standards.",
            hashtags = listOf("#YouTubeShorts", "#QuantumComputing", "#CyberPulse", "#Coding"),
            hook = "Your 256-bit password could be decrypted in seconds by 2028.",
            callToAction = "Subscribe for daily AI and security breakdowns!",
            postType = "Reel",
            status = PostStatus.APPROVED,
            scheduledTime = "Tomorrow, 10:00 AM",
            isApproved = true
        ),
        ContentPost(
            id = "pst_103",
            platform = SocialPlatform.LINKEDIN,
            title = "Building a Zero-Trust Architecture for AI Agents",
            body = "As autonomous AI agents gain access to database connections and API tokens, legacy perimeter security is obsolete. Here is our 4-pillar Zero Trust framework for agentic workflows...",
            hashtags = listOf("#ArtificialIntelligence", "#CyberSecurity", "#TechLeadership", "#SoftwareEngineering"),
            hook = "Why giving AI agents API access is your biggest security risk in 2025.",
            callToAction = "Share with your CTO or Lead Security Architect.",
            postType = "Article",
            status = PostStatus.SCHEDULED,
            scheduledTime = "Friday, 8:00 AM",
            isApproved = true
        ),
        ContentPost(
            id = "pst_104",
            platform = SocialPlatform.FACEBOOK,
            title = "Phishing Attack Trends Report: Q1 2025",
            body = "Deepfake audio and hyper-personalized spear phishing emails have increased 340% this quarter. Read our complete breakdown and employee training recommendations.",
            hashtags = listOf("#CyberSafety", "#BusinessSecurity", "#Deepfakes"),
            hook = "Would your team fall for an AI voice clone of your CEO?",
            callToAction = "Visit our website for the downloadable PDF audit checklist.",
            postType = "Post",
            status = PostStatus.PUBLISHED,
            scheduledTime = "Yesterday, 2:00 PM",
            isApproved = true
        )
    )

    val sampleSeries = listOf(
        ContentSeries(
            id = "srs_1",
            name = "30 Days of Cybersecurity",
            topic = "Fundamental and Advanced Information Security Concepts",
            targetAudience = "Developers, IT Admins, Tech Enthusiasts",
            totalEpisodes = 30,
            currentEpisode = 5,
            isActive = true
        ),
        ContentSeries(
            id = "srs_2",
            name = "AI Tools for Developers",
            topic = "Practical AI coding assistants, agents, and automation tools",
            targetAudience = "Software Engineers and Architects",
            totalEpisodes = 14,
            currentEpisode = 3,
            isActive = true
        )
    )

    val sampleEpisodes = listOf(
        SeriesEpisode("ep_1", "srs_1", 1, "What is Cybersecurity?", "Core principles of Confidentiality, Integrity, and Availability.", "Overview of CIA triad.", "Script breakdown...", "Caption text...", listOf("#CyberSecurity"), true),
        SeriesEpisode("ep_2", "srs_1", 2, "What is Ethical Hacking?", "Penetration testing and white-hat security testing.", "Overview of ethical hacking.", "Script breakdown...", "Caption text...", listOf("#EthicalHacking"), true),
        SeriesEpisode("ep_3", "srs_1", 3, "Understanding Malware", "Viruses, Trojans, Ransomware, and Worms explained.", "Malware classifications.", "Script breakdown...", "Caption text...", listOf("#Malware"), true),
        SeriesEpisode("ep_4", "srs_1", 4, "What is Phishing?", "Social engineering tactics and prevention.", "Phishing attack vectors.", "Script breakdown...", "Caption text...", listOf("#Phishing"), true),
        SeriesEpisode("ep_5", "srs_1", 5, "Securing API Tokens & Secrets", "Preventing token leaks in git repositories.", "API security best practices.", "Script breakdown...", "Caption text...", listOf("#DevSecOps"), false)
    )

    val sampleVideoJobs = listOf(
        VideoJob(
            id = "vid_1",
            topic = "Top 3 Ransomware Defense Strategies for 2025",
            aspectRatio = "9:16",
            platform = SocialPlatform.INSTAGRAM,
            status = VideoStatus.WAN_2_2_RENDERING,
            progressPercent = 65,
            script = "Ransomware attacks are moving at machine speed in 2025. Here are the 3 non-negotiable steps to protect your cloud backups...",
            voice = "Echo (Male, Energetic Tech Tone)"
        ),
        VideoJob(
            id = "vid_2",
            topic = "How AI LLMs Leak Sensitive Data",
            aspectRatio = "16:9",
            platform = SocialPlatform.YOUTUBE,
            status = VideoStatus.FINISHED,
            progressPercent = 100,
            script = "Prompt injection can force LLMs to bypass system instructions and reveal confidential API keys...",
            voice = "Nova (Female, Professional)"
        )
    )

    val sampleResearchTopics = listOf(
        ResearchTopic(
            id = "res_1",
            title = "NIST Publishes Final Post-Quantum Encryption Standards",
            niche = "Cybersecurity",
            viralityScore = 94,
            summary = "NIST has released the finalized algorithms for quantum-resistant encryption, urging organizations to begin migration immediately.",
            keyTakeaways = listOf("CRYALS-Kyber chosen as primary general encryption standard.", "RSA and ECC will be vulnerable within 5-10 years.", "Migration requires updating TLS infrastructure."),
            sources = listOf("https://nist.gov/quantum-crypto", "https://techcrunch.com/post-quantum")
        ),
        ResearchTopic(
            id = "res_2",
            title = "Autonomous AI Agents Reaching 80% Software Task Automation",
            niche = "Artificial Intelligence",
            viralityScore = 88,
            summary = "Benchmark reports show new multi-agent frameworks successfully completing complex dev tasks end-to-end without human intervention.",
            keyTakeaways = listOf("Self-correction loops reduced code bug rates by 45%.", "Developers shift role from typing code to prompt architectural auditing."),
            sources = listOf("https://arxiv.org/abs/ai-agents-2025", "https://github.com/blog/ai-agentic-benchmarks")
        )
    )

    val sampleAnalytics = listOf(
        AnalyticsData(SocialPlatform.INSTAGRAM, 42800, "+12.4%", 245000, 480000, 5.8, "5 Zero-Day Exploits Reel"),
        AnalyticsData(SocialPlatform.YOUTUBE, 118000, "+18.2%", 890000, 1420000, 8.4, "Quantum Computing Explainer"),
        AnalyticsData(SocialPlatform.LINKEDIN, 19400, "+8.9%", 84000, 162000, 6.2, "Zero-Trust Architecture Article"),
        AnalyticsData(SocialPlatform.FACEBOOK, 8900, "+3.1%", 32000, 54000, 4.1, "Phishing Attack Trends Infographic")
    )

    val sampleGrowthReport = GrowthReport(
        id = "rep_2025_01",
        overallHealthScore = 84,
        mainBottleneck = "Video Retention drops sharply after the first 3 seconds due to low-energy initial hooks.",
        issues = listOf(
            GrowthIssue(
                title = "Weak Hook Retention on Short-Form Video",
                evidence = "62% of viewers scroll away on Instagram Reels before 4 seconds.",
                reason = "Introductory text on Reels is too generic and lacks immediate high-stakes curiosity.",
                solution = "Use question-based hooks with visual warning cues in the first 2 seconds.",
                example = "Instead of 'Today we look at passwords', use 'Is your main password inside this leaked 2025 database?'"
            ),
            GrowthIssue(
                title = "Inconsistent LinkedIn Posting Schedule",
                evidence = "Only 2 posts published last week vs target 5 posts.",
                reason = "Manual creation bottleneck during peak working hours.",
                solution = "Use the AI Content Studio to auto-generate weekly LinkedIn long-form posts on Sunday.",
                example = "Batch 5 posts in 10 minutes using automated series templates."
            )
        ),
        growthActionPlan = listOf(
            "Implement high-impact curiosity hooks on all 9:16 video scripts.",
            "Schedule 3 daily series episodes for automated morning publishing.",
            "Cross-post top performing YouTube Shorts to Instagram Reels automatically.",
            "Run competitor hook analysis every Monday morning."
        )
    )
}
