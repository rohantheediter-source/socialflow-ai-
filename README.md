# SocialFlow AI — Autonomous AI Social Media Manager

> Production-quality SaaS platform featuring an intelligent 10-Agent Autonomous Swarm that independently conducts research, scripts narrative storyboards, renders 2D animated videos (Remotion), edits content (FFmpeg), generates branded thumbnails, analyzes audience retention, and publishes across Instagram, Facebook, YouTube, LinkedIn, and X (Twitter).

---

## ⚡ Key Highlights & Architecture

- **Autonomous 10-Agent Swarm Orchestrator**: Execute end-to-end workflows from a single natural language instruction (e.g. *"Create and publish today's Instagram animation"*).
- **Remotion 2D Programmatic Animation**: Pixel-perfect vector animations, dynamic typography, character motion, audio waveforms, and automatic subtitles at 60 FPS in React.
- **FFmpeg Video Processing Pipeline**: Bundled `@ffmpeg-installer/ffmpeg` and `fluent-ffmpeg` for auto-trimming silence, balancing audio ducking, and reframing to **9:16**, **16:9**, and **1:1**.
- **AI Growth Diagnostics**: Deep algorithmic performance auditing explaining why reach dropped, high-engagement topics, and actionable corrective steps.
- **Official Social OAuth 2.0 & Publishing**: Multi-account support for Instagram Graph API, Facebook Pages, YouTube Data API v3, LinkedIn Share API, and X (Twitter) API v2.
- **Linear / Vercel Dark Interface**: Refined dark charcoal aesthetic (`#090A0D`), subtle borders, zero neon gimmicks, and high information density.

---

## 16 Complete SaaS Dashboard Views

1. **Overview**: Unified KPIs (Impressions, Reach, Engagement, Followers), quick command launcher, upcoming queues, and channel status.
2. **Connected Accounts**: Multi-channel manager with connection status, follower counts, engagement stats, and live OAuth 2.0 credential audit.
3. **Analytics**: Cross-platform time-series charts (Recharts), impression velocity, video retention curves, and engagement breakdown.
4. **AI Insights**: Data-grounded diagnostics analyzing why reach dropped, best vs worst content patterns, and growing animation series.
5. **Content Research**: Real-time trending topic discovery with Tavily API & Gemini, audience demand analysis, and competitor whitespace detection.
6. **AI Story Generator**: 4-scene video storyboards with magnetic hooks, character actions, multi-lingual narration (English, Hindi, Spanish, etc.), and sound cues.
7. **Animation Studio**: Interactive Remotion canvas player with real-time scrubber, character animations, kinetic subtitles, and aspect-ratio switcher.
8. **Video Editor**: Automated FFmpeg editing suite with silence trimming, audio level balancing, subtitle burn-in, and resolution exports.
9. **Thumbnail Studio**: HTML5 Canvas thumbnail generator with custom typography, badge presets, brand colors, and high-res PNG export.
10. **Content Calendar**: Interactive multi-day schedule grid with optimal algorithmic posting time indicators (15:30 UTC peak slot).
11. **Scheduled Posts**: Queue manager with human approval gates, scheduled timestamps, retry logic, and instant dispatch triggers.
12. **Published Posts**: Historical archive of broadcasts with verified platform post IDs and engagement analytics.
13. **AI Agents**: Central Autonomous Orchestrator terminal with real-time event logs, subagent status chips, and generated artifact previews.
14. **Notifications**: Real-time alerts for publishing dispatches, AI diagnostic warnings, and approval requests.
15. **Settings**: Workspace brand identity, voice guidelines, default hashtags, and production API status inspection.
16. **Billing**: SaaS tiers (Starter Creator, Growth Pro, Agency Scale), usage meters for swarm runs and accounts, and instant plan upgrades.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Recharts |
| **Animation Engine** | Remotion (`@remotion/player`, `remotion`) |
| **Backend** | Node.js, Express, TypeScript, Helmet, Morgan |
| **Video Processing** | FFmpeg (`@ffmpeg-installer/ffmpeg`, `fluent-ffmpeg`) |
| **Database & Auth** | PostgreSQL / Supabase, JWT session auth, local atomic persistence |
| **AI LLM** | Google Gemini Generative AI (`@google/generative-ai`) |
| **Voice Synthesis** | ElevenLabs Text-to-Speech API |
| **Web Research** | Tavily Search API |
| **Job Queue** | BullMQ + Redis with automatic in-memory asynchronous worker queue |

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24)
- **npm** v9+

### 2. Configuration
Copy `.env.example` to `.env` and fill in your API credentials:
```bash
cp .env.example .env
```

Key environment variables:
```ini
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key

# Optional Integrations
TAVILY_API_KEY=
ELEVENLABS_API_KEY=
META_APP_ID=
GOOGLE_CLIENT_ID=
LINKEDIN_CLIENT_ID=
TWITTER_CLIENT_ID=
```

### 3. Running Locally
Run both backend and frontend concurrently:
```bash
# Start backend API (Port 5000)
cd server
npm run dev

# In another terminal, start client UI (Port 5173)
cd client
npm run dev
```

Visit **`http://localhost:5173`** in your browser.

Default pre-filled demo login:
- **Email**: `founder@socialflow.ai`
- **Password**: `password123`

---

## 🔒 Security & Reliability Rules
- **No Fake API Claims**: Integrations clearly display "Configured" vs "Standby / Dev Sandbox" status.
- **Strict Tenant Isolation**: Workspaces and data access are isolated per account with Row-Level Security rules.
- **No Guaranteed Virality**: Research outputs detect audience interest signals without making false virality claims.
- **Human Approval Gate**: Post orchestrator defaults to pausing before publishing until verified by an operator.

