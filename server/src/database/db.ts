import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import {
  Workspace,
  User,
  SocialAccount,
  Post,
  AnalyticsSnapshot,
  GrowthInsight,
  ResearchTopic,
  StoryScript,
  AnimationProject,
  ThumbnailProject,
  AgentExecution,
  NotificationItem,
  Subscription
} from './types.js';

interface DatabaseSchema {
  workspaces: Workspace[];
  users: User[];
  socialAccounts: SocialAccount[];
  posts: Post[];
  analyticsSnapshots: AnalyticsSnapshot[];
  growthInsights: GrowthInsight[];
  researchTopics: ResearchTopic[];
  scripts: StoryScript[];
  animations: AnimationProject[];
  thumbnails: ThumbnailProject[];
  agentExecutions: AgentExecution[];
  notifications: NotificationItem[];
  subscriptions: Subscription[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

class DatabaseService {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadOrInitialize();
  }

  private ensureDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadOrInitialize(): DatabaseSchema {
    this.ensureDir();
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      } catch (err) {
        console.error('Error loading database file, reinitializing seeded data:', err);
      }
    }

    const seeded = this.generateSeedData();
    fs.writeFileSync(DB_FILE, JSON.stringify(seeded, null, 2), 'utf-8');
    return seeded;
  }

  public save() {
    this.ensureDir();
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save database file:', err);
    }
  }

  private generateSeedData(): DatabaseSchema {
    const defaultWorkspaceId = 'ws-socialflow-main';
    const defaultUserId = 'usr-admin-01';

    const defaultWorkspace: Workspace = {
      id: defaultWorkspaceId,
      name: 'SocialFlow Global Studio',
      slug: 'socialflow-global',
      ownerId: defaultUserId,
      industry: 'Technology & AI Education',
      brandVoice: 'Authoritative, engaging, concise, and cinematic',
      primaryColor: '#3B82F6',
      defaultHashtags: ['#SocialFlowAI', '#AITools', '#Automation', '#TechTrends', '#CreatorEconomy'],
      targetAudience: 'Content Creators, SaaS Founders, Digital Marketers, Video Producers',
      createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    };

    const defaultUser: User = {
      id: defaultUserId,
      workspaceId: defaultWorkspaceId,
      email: 'founder@socialflow.ai',
      // bcrypt hash for "password123"
      passwordHash: '$2b$10$MIP/GMSdcnReyaPWYKC/1ONF.uScBWYKA4wyojf5XZ05ClHcjWs/G',
      fullName: 'Alex Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'owner',
      emailVerified: true,
      createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    };

    const socialAccounts: SocialAccount[] = [
      {
        id: 'acc-ig-01',
        workspaceId: defaultWorkspaceId,
        platform: 'instagram',
        platformAccountId: 'ig_178414058291039',
        handle: '@socialflow.ai',
        displayName: 'SocialFlow AI Official',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        accessToken: 'EAAGm0PXqOkBO1...simulated_token',
        scopes: ['instagram_basic', 'instagram_content_publish', 'pages_read_engagement', 'instagram_manage_insights'],
        status: 'connected',
        followerCount: 28450,
        followingCount: 184,
        postsCount: 142,
        engagementRate: 4.82,
        reach30d: 312500,
        impressions30d: 589400,
        lastSyncedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 45 * 86400000).toISOString()
      },
      {
        id: 'acc-yt-01',
        workspaceId: defaultWorkspaceId,
        platform: 'youtube',
        platformAccountId: 'UC_xGnP9d832Kla9Z',
        handle: 'SocialFlow AI Studio',
        displayName: 'SocialFlow AI Studio (YouTube)',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        accessToken: 'ya29.a0AfH6SM...simulated_token',
        scopes: ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly'],
        status: 'connected',
        followerCount: 64200,
        followingCount: 42,
        postsCount: 89,
        engagementRate: 6.14,
        reach30d: 780000,
        impressions30d: 1420000,
        lastSyncedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 50 * 86400000).toISOString()
      },
      {
        id: 'acc-li-01',
        workspaceId: defaultWorkspaceId,
        platform: 'linkedin',
        platformAccountId: 'urn:li:organization:9847291',
        handle: 'company/socialflow-ai',
        displayName: 'SocialFlow AI Enterprise',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        accessToken: 'AQV7N4K...simulated_token',
        scopes: ['w_member_social', 'r_organization_social', 'w_organization_social'],
        status: 'connected',
        followerCount: 19800,
        followingCount: 12,
        postsCount: 64,
        engagementRate: 3.45,
        reach30d: 148000,
        impressions30d: 265000,
        lastSyncedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 40 * 86400000).toISOString()
      },
      {
        id: 'acc-x-01',
        workspaceId: defaultWorkspaceId,
        platform: 'x',
        platformAccountId: '148291048201',
        handle: '@socialflow_hq',
        displayName: 'SocialFlow HQ',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        accessToken: '148291048201-k49z...simulated_token',
        scopes: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'],
        status: 'connected',
        followerCount: 41200,
        followingCount: 310,
        postsCount: 320,
        engagementRate: 2.91,
        reach30d: 420000,
        impressions30d: 910000,
        lastSyncedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 45 * 86400000).toISOString()
      },
      {
        id: 'acc-fb-01',
        workspaceId: defaultWorkspaceId,
        platform: 'facebook',
        platformAccountId: 'page_1029384756',
        handle: 'SocialFlow AI Platform',
        displayName: 'SocialFlow AI Community',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        accessToken: 'EAAGm0PXqOkBO2...simulated_token',
        scopes: ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'],
        status: 'connected',
        followerCount: 14300,
        followingCount: 5,
        postsCount: 78,
        engagementRate: 2.15,
        reach30d: 84000,
        impressions30d: 162000,
        lastSyncedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 35 * 86400000).toISOString()
      }
    ];

    // Generate 30 days of realistic time-series analytics
    const analyticsSnapshots: AnalyticsSnapshot[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const dateStr = d.toISOString().split('T')[0];
      const baseImpressions = 55000 + Math.floor(Math.sin(i / 3) * 12000) + Math.floor(Math.random() * 8000);
      const baseReach = Math.floor(baseImpressions * 0.62);
      const baseViews = Math.floor(baseImpressions * 0.48);
      const likes = Math.floor(baseViews * 0.054);
      const comments = Math.floor(likes * 0.12);
      const shares = Math.floor(likes * 0.08);
      const engagementRate = parseFloat(((likes + comments + shares) / (baseImpressions || 1) * 100).toFixed(2));

      analyticsSnapshots.push({
        id: `snap-${dateStr}`,
        workspaceId: defaultWorkspaceId,
        platform: 'all',
        date: dateStr,
        impressions: baseImpressions,
        reach: baseReach,
        views: baseViews,
        engagementRate,
        likes,
        comments,
        shares,
        followersGrowth: 120 + Math.floor(Math.random() * 80) - (i === 4 ? 40 : 0),
        retentionPercent: 58.4 + Math.sin(i / 4) * 6
      });
    }

    const growthInsights: GrowthInsight[] = [
      {
        id: 'ins-01',
        workspaceId: defaultWorkspaceId,
        category: 'reach_decline',
        title: 'Reach Dip on Thursday-Friday Cycle',
        problemDetected: 'Organic reach dropped 24% between Day 22 and Day 25 compared to the 30-day moving median.',
        evidence: 'Algorithm retention drop-off on static carousel posts exceeding 7 slides without interactive hook questions.',
        impactLevel: 'high',
        explanation: 'Instagram & LinkedIn currently prioritize short-form vertical animations with audio within the first 3 seconds over static slide carousels.',
        recommendedSolution: 'Convert 10-slide carousels into 25-second animated explainer reels with an audio hook in the first 1.8 seconds.',
        actionableSteps: [
          'Switch posting schedule from 11:00 AM UTC to 15:30 UTC for peak cross-Atlantic engagement',
          'Add dynamic animated caption subtitles with high-contrast text',
          'Deploy the Autonomous Script Agent to rewrite hooks with polarizing contrarian openers'
        ],
        createdAt: new Date().toISOString()
      },
      {
        id: 'ins-02',
        workspaceId: defaultWorkspaceId,
        category: 'best_performing',
        title: 'Animated "System Architecture" Series Crushing Benchmarks',
        problemDetected: 'Opportunity gap: 2D animated breakdown format is generating 3.4x higher shares than industry average.',
        evidence: 'The "How Autonomous Agents Reason" 9:16 animation achieved 84,200 views with a 72% 3-second completion rate.',
        impactLevel: 'critical',
        explanation: 'Engineers and tech leads are bookmarking and sharing visual system workflows. Animated visual metaphors outcompete plain talking-head clips.',
        recommendedSolution: 'Establish a recurring Tuesday/Saturday animated series called "Deconstructed AI" using the Remotion animation template.',
        actionableSteps: [
          'Generate 4 scripts around Datacenter cooling, LLM tokenization, Vector DB indexing, and Multi-Agent consensus',
          'Schedule Remotion renders with 1080x1920 60fps export presets',
          'Auto-cross-post simultaneously to YouTube Shorts and Instagram Reels'
        ],
        createdAt: new Date().toISOString()
      },
      {
        id: 'ins-03',
        workspaceId: defaultWorkspaceId,
        category: 'mistakes',
        title: 'Hashtag Cannibalization & Generic Descriptions',
        problemDetected: 'Posts are repeatedly using banned/oversaturated tags like #tech (500M+ posts) diluting discovery rank.',
        evidence: 'Discovery via Explore feed dropped from 38% to 14% on posts featuring broad non-specific tags.',
        impactLevel: 'moderate',
        explanation: 'Meta algorithms now use vector embeddings on caption text and spoken audio rather than hashtag counts. 3-5 niche tags yield 2.2x better target reach.',
        recommendedSolution: 'Let the AI Caption & SEO Agent dynamically inject contextual keywords and limit tags to 4 tight domain identifiers.',
        actionableSteps: [
          'Enable automatic SEO tag generation in Settings',
          'Remove generic evergreen tags from default presets',
          'Incorporate voiceover transcription directly into metadata'
        ],
        createdAt: new Date().toISOString()
      }
    ];

    const researchTopics: ResearchTopic[] = [
      {
        id: 'res-01',
        workspaceId: defaultWorkspaceId,
        topic: 'Autonomous Multi-Agent Swarms replacing Traditional Microservices',
        category: 'AI Architecture',
        trendScore: 94,
        audienceInterest: 'Extreme spike in search intent following agentic frameworks release',
        opportunityAngle: 'Explain how 5 specialized subagents talk to each other without human intervention using an animated restaurant kitchen analogy',
        suggestedPlatforms: ['youtube', 'instagram', 'linkedin', 'x'],
        competitorInsights: 'Competitors post dry text threads; an animated 2D pipeline visual will stand out immediately',
        generatedHook: 'Stop writing monolithic code. Here is how autonomous AI agents are running entire companies while the founders sleep.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'res-02',
        workspaceId: defaultWorkspaceId,
        topic: 'Why 90% of AI Video Generators fail at Kinetic Typography',
        category: 'Creator Tech',
        trendScore: 88,
        audienceInterest: 'High engagement among content editors and motion graphic designers',
        opportunityAngle: 'Demonstrate how Remotion code-based animation produces crisp text that diffusion video models blur',
        suggestedPlatforms: ['instagram', 'youtube', 'x'],
        competitorInsights: 'Visual side-by-side comparison formats get 4x more bookmarks',
        generatedHook: 'Most AI video looks like an oil painting melted in the microwave. Here is the code trick pros use for razor-sharp animation.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'res-03',
        workspaceId: defaultWorkspaceId,
        topic: 'The 3-Second Retention Secret for Social Media in 2026',
        category: 'Growth Strategy',
        trendScore: 91,
        audienceInterest: 'Broad appeal to founders, creators, and agency marketers',
        opportunityAngle: 'Breaking down visual hook velocity, sound design punches, and subtitle text styling',
        suggestedPlatforms: ['youtube', 'instagram', 'linkedin'],
        competitorInsights: 'Top channels use kinetic zoom-ins and ambient tension risers',
        generatedHook: 'If your viewer does not see visual movement within 1.2 seconds, they have already scrolled past your $1,000 video.',
        createdAt: new Date().toISOString()
      }
    ];

    const scripts: StoryScript[] = [
      {
        id: 'scr-01',
        workspaceId: defaultWorkspaceId,
        title: 'How Autonomous Agents Coordinate: The Swarm',
        hook: 'What if your software did not just follow instructions, but held a board meeting with itself to solve problems?',
        category: 'educational',
        language: 'English',
        targetPlatform: 'instagram',
        scenes: [
          {
            sceneNumber: 1,
            durationSeconds: 4,
            title: 'The Bottleneck Problem',
            characterAction: 'Tired developer staring at 20 browser tabs with clock ticking furiously',
            backgroundPrompt: 'Minimalist dark cyberpunk office desk with blue hologram screens',
            narration: 'Most people think AI is just a chatbot answering questions. But single prompts break down on complex tasks.',
            visualEffects: 'Glitch transition, clock speedup',
            onScreenText: 'Single Prompts Are Dead'
          },
          {
            sceneNumber: 2,
            durationSeconds: 5,
            title: 'Enter The Orchestrator',
            characterAction: 'Central conductor robot orchestrating four distinct glowing satellite nodes',
            backgroundPrompt: 'Deep space neural network matrix with illuminated data highways',
            narration: 'Autonomous swarms assign roles: A researcher uncovers data, a strategist plans, and a critic verifies every output.',
            visualEffects: 'Nodes lighting up sequentially, pulse lines',
            onScreenText: 'The Multi-Agent Swarm'
          },
          {
            sceneNumber: 3,
            durationSeconds: 5,
            title: 'Self-Correction in Action',
            characterAction: 'Red error flag caught by verification agent and instantly corrected into green checkmark',
            backgroundPrompt: 'High-speed assembly line with digital laser precision checks',
            narration: 'When one agent hallucinates, the reviewer catches the mistake before it ever reaches production.',
            visualEffects: 'Instant error snap and green glow',
            onScreenText: 'Zero Hallucination Loops'
          },
          {
            sceneNumber: 4,
            durationSeconds: 4,
            title: 'The Takeaway & Call to Action',
            characterAction: 'Rocket launch animation with SocialFlow AI dashboard overlay',
            backgroundPrompt: 'Deep charcoal minimalist gradient with floating 3D glass icon',
            narration: 'This is not the future. SocialFlow AI runs this autonomous loop for your channels right now. Link in bio.',
            visualEffects: 'Smooth cinematic zoom out',
            onScreenText: 'Automate Your Social Empire'
          }
        ],
        fullNarration: 'Most people think AI is just a chatbot answering questions. But single prompts break down on complex tasks. Autonomous swarms assign roles: A researcher uncovers data, a strategist plans, and a critic verifies every output. When one agent hallucinates, the reviewer catches the mistake before it ever reaches production. This is not the future. SocialFlow AI runs this autonomous loop for your channels right now. Link in bio.',
        soundEffectsCues: ['0.0s: Deep cinematic bass drop', '4.0s: Futuristic digital chime', '9.0s: Laser zap error-fix', '14.0s: Sub-bass riser'],
        bgMusicVibe: 'Cinematic Ambient Electronic with uplifting synth pulses',
        estimatedDurationSec: 18,
        createdAt: new Date().toISOString()
      }
    ];

    const animations: AnimationProject[] = [
      {
        id: 'anim-01',
        workspaceId: defaultWorkspaceId,
        scriptId: 'scr-01',
        title: 'Autonomous Swarm Explained (Remotion Composition)',
        aspectRatio: '9:16',
        durationFrames: 540, // 18 seconds @ 30fps
        fps: 30,
        scenes: scripts[0].scenes,
        theme: {
          primaryColor: '#3B82F6',
          bgColor: '#090A0E',
          characterStyle: '2D Minimal Vector Geometric',
          fontFamily: 'Inter, sans-serif'
        },
        audioTrackUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-future-112318.mp3',
        status: 'completed',
        renderProgress: 100,
        previewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
        createdAt: new Date().toISOString()
      }
    ];

    const thumbnails: ThumbnailProject[] = [
      {
        id: 'thm-01',
        workspaceId: defaultWorkspaceId,
        title: 'AUTONOMOUS AI SWARMS',
        subtitle: 'How 1 Prompt Runs 5 Agents',
        layout: 'bold_centered',
        brandColor: '#3B82F6',
        aspectRatio: '16:9',
        stickers: ['60fps', 'Remotion', 'Case Study'],
        previewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
        variations: [
          'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80'
        ],
        createdAt: new Date().toISOString()
      }
    ];

    const posts: Post[] = [
      {
        id: 'pst-01',
        workspaceId: defaultWorkspaceId,
        authorId: defaultUserId,
        title: 'Autonomous Multi-Agent Workflows: The New Paradigm',
        platforms: ['instagram', 'x', 'linkedin'],
        content: `What if your software did not just follow instructions, but held a board meeting with itself to solve problems?\n\nSingle prompts break down on complex tasks. The secret is breaking tasks across specialized subagents:\n\n1. Research Agent scans public signals\n2. Script Agent crafts narrative hooks\n3. Remotion Agent renders kinetic motion\n4. SEO Agent tailors platform metadata\n\nFull breakdown inside SocialFlow AI. Which part of your content workflow takes the most time?\n\n#SocialFlowAI #AIAgents #Automation #Remotion #TechTrends`,
        mediaUrls: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80'],
        mediaType: 'animation',
        status: 'published',
        publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
        metrics: {
          likes: 1420,
          comments: 218,
          shares: 412,
          saves: 680,
          impressions: 48500,
          reach: 34200,
          views: 29800,
          watchTimeSeconds: 420000
        },
        approvalRequired: true,
        approvedBy: defaultUserId,
        tags: ['#SocialFlowAI', '#AIAgents', '#Automation'],
        aiGenerated: true,
        campaign: 'Agent Launch Q1',
        createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 86400000).toISOString()
      },
      {
        id: 'pst-02',
        workspaceId: defaultWorkspaceId,
        authorId: defaultUserId,
        title: 'Why Code-Based Video Beats Generative Diffusion for Typography',
        platforms: ['youtube', 'linkedin'],
        content: `Most AI video models blur text into illegible hieroglyphics.\n\nHere is how we solved it with @remotion: programmatic React components mapped directly to audio waveforms with pixel-perfect frame rendering.\n\nCheck out the side-by-side render test below!`,
        mediaUrls: ['https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80'],
        mediaType: 'video',
        status: 'scheduled',
        scheduledFor: new Date(Date.now() + 18 * 3600000).toISOString(),
        metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
        approvalRequired: true,
        tags: ['#VideoEditing', '#Remotion', '#ReactJS'],
        aiGenerated: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'pst-03',
        workspaceId: defaultWorkspaceId,
        authorId: defaultUserId,
        title: 'The 3-Second Retention Framework for Technical Content',
        platforms: ['instagram', 'x', 'facebook'],
        content: `The first 90 frames decide whether your post reaches 500 people or 50,000.\n\n3 rules we learned analyzing 1.2M social impressions this month:\n- Punch punchline before introducing context\n- Kinetic motion every 1.5 seconds\n- Native platform aspect ratio matching`,
        mediaUrls: ['https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80'],
        mediaType: 'image',
        status: 'pending_approval',
        scheduledFor: new Date(Date.now() + 42 * 3600000).toISOString(),
        metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
        approvalRequired: true,
        tags: ['#GrowthHacking', '#ContentStrategy'],
        aiGenerated: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    const notifications: NotificationItem[] = [
      {
        id: 'notif-01',
        workspaceId: defaultWorkspaceId,
        title: 'Instagram Post Published Successfully',
        message: 'Your animation "Autonomous Multi-Agent Workflows" has been published to Instagram & LinkedIn.',
        type: 'success',
        isRead: false,
        link: '/posts/pst-01',
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
      },
      {
        id: 'notif-02',
        workspaceId: defaultWorkspaceId,
        title: 'AI Diagnostic Alert',
        message: 'Weekly reach declined 24% on static posts. Recommended action: switch to 25s Remotion video shorts.',
        type: 'warning',
        isRead: false,
        link: '/insights',
        createdAt: new Date(Date.now() - 8 * 3600000).toISOString()
      },
      {
        id: 'notif-03',
        workspaceId: defaultWorkspaceId,
        title: 'Approval Requested',
        message: 'The Autonomous Orchestrator has created tomorrow\'s scheduled post for YouTube & LinkedIn.',
        type: 'info',
        isRead: true,
        link: '/calendar',
        createdAt: new Date(Date.now() - 24 * 3600000).toISOString()
      }
    ];

    const subscriptions: Subscription[] = [
      {
        id: 'sub-01',
        workspaceId: defaultWorkspaceId,
        planId: 'pro',
        status: 'active',
        billingInterval: 'monthly',
        currentPeriodEnd: new Date(Date.now() + 24 * 86400000).toISOString(),
        aiGenerationsLimit: 500,
        aiGenerationsUsed: 84,
        connectedAccountsLimit: 10
      }
    ];

    return {
      workspaces: [defaultWorkspace],
      users: [defaultUser],
      socialAccounts,
      posts,
      analyticsSnapshots,
      growthInsights,
      researchTopics,
      scripts,
      animations,
      thumbnails,
      agentExecutions: [],
      notifications,
      subscriptions
    };
  }

  // Helper getters and CRUD methods
  public getWorkspaces(): Workspace[] { return this.data.workspaces; }
  public getWorkspace(id: string): Workspace | undefined { return this.data.workspaces.find(w => w.id === id); }
  public saveWorkspace(w: Workspace): void {
    const idx = this.data.workspaces.findIndex(item => item.id === w.id);
    if (idx >= 0) this.data.workspaces[idx] = w;
    else this.data.workspaces.push(w);
    this.save();
  }

  public getUsers(): User[] { return this.data.users; }
  public getUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }
  public getUserById(id: string): User | undefined {
    return this.data.users.find(u => u.id === id);
  }
  public createUser(user: User): User {
    this.data.users.push(user);
    this.save();
    return user;
  }
  public updateUser(user: User): User {
    const idx = this.data.users.findIndex(u => u.id === user.id);
    if (idx >= 0) {
      this.data.users[idx] = user;
    } else {
      this.data.users.push(user);
    }
    this.save();
    return user;
  }

  public getSocialAccounts(workspaceId: string): SocialAccount[] {
    return this.data.socialAccounts.filter(a => a.workspaceId === workspaceId);
  }
  public getSocialAccount(id: string): SocialAccount | undefined {
    return this.data.socialAccounts.find(a => a.id === id);
  }
  public saveSocialAccount(acc: SocialAccount): void {
    const idx = this.data.socialAccounts.findIndex(a => a.id === acc.id);
    if (idx >= 0) this.data.socialAccounts[idx] = acc;
    else this.data.socialAccounts.push(acc);
    this.save();
  }
  public deleteSocialAccount(id: string): void {
    this.data.socialAccounts = this.data.socialAccounts.filter(a => a.id !== id);
    this.save();
  }

  public getPosts(workspaceId: string): Post[] {
    return this.data.posts.filter(p => p.workspaceId === workspaceId);
  }
  public getPost(id: string): Post | undefined {
    return this.data.posts.find(p => p.id === id);
  }
  public savePost(post: Post): Post {
    const idx = this.data.posts.findIndex(p => p.id === post.id);
    if (idx >= 0) this.data.posts[idx] = post;
    else this.data.posts.push(post);
    this.save();
    return post;
  }
  public deletePost(id: string): void {
    this.data.posts = this.data.posts.filter(p => p.id !== id);
    this.save();
  }

  public getAnalyticsSnapshots(workspaceId: string): AnalyticsSnapshot[] {
    return this.data.analyticsSnapshots.filter(s => s.workspaceId === workspaceId);
  }
  public addAnalyticsSnapshot(snapshot: AnalyticsSnapshot): void {
    this.data.analyticsSnapshots.push(snapshot);
    this.save();
  }

  public getGrowthInsights(workspaceId: string): GrowthInsight[] {
    return this.data.growthInsights.filter(g => g.workspaceId === workspaceId);
  }
  public addGrowthInsight(insight: GrowthInsight): void {
    this.data.growthInsights.unshift(insight);
    this.save();
  }

  public getResearchTopics(workspaceId: string): ResearchTopic[] {
    return this.data.researchTopics.filter(r => r.workspaceId === workspaceId);
  }
  public addResearchTopic(topic: ResearchTopic): ResearchTopic {
    this.data.researchTopics.unshift(topic);
    this.save();
    return topic;
  }

  public getScripts(workspaceId: string): StoryScript[] {
    return this.data.scripts.filter(s => s.workspaceId === workspaceId);
  }
  public getScript(id: string): StoryScript | undefined {
    return this.data.scripts.find(s => s.id === id);
  }
  public saveScript(script: StoryScript): StoryScript {
    const idx = this.data.scripts.findIndex(s => s.id === script.id);
    if (idx >= 0) this.data.scripts[idx] = script;
    else this.data.scripts.unshift(script);
    this.save();
    return script;
  }

  public getAnimations(workspaceId: string): AnimationProject[] {
    return this.data.animations.filter(a => a.workspaceId === workspaceId);
  }
  public getAnimation(id: string): AnimationProject | undefined {
    return this.data.animations.find(a => a.id === id);
  }
  public saveAnimation(anim: AnimationProject): AnimationProject {
    const idx = this.data.animations.findIndex(a => a.id === anim.id);
    if (idx >= 0) this.data.animations[idx] = anim;
    else this.data.animations.unshift(anim);
    this.save();
    return anim;
  }

  public getThumbnails(workspaceId: string): ThumbnailProject[] {
    return this.data.thumbnails.filter(t => t.workspaceId === workspaceId);
  }
  public saveThumbnail(thumb: ThumbnailProject): ThumbnailProject {
    const idx = this.data.thumbnails.findIndex(t => t.id === thumb.id);
    if (idx >= 0) this.data.thumbnails[idx] = thumb;
    else this.data.thumbnails.unshift(thumb);
    this.save();
    return thumb;
  }

  public getAgentExecutions(workspaceId: string): AgentExecution[] {
    return this.data.agentExecutions.filter(e => e.workspaceId === workspaceId);
  }
  public getAgentExecution(id: string): AgentExecution | undefined {
    return this.data.agentExecutions.find(e => e.id === id);
  }
  public saveAgentExecution(exec: AgentExecution): AgentExecution {
    const idx = this.data.agentExecutions.findIndex(e => e.id === exec.id);
    if (idx >= 0) this.data.agentExecutions[idx] = exec;
    else this.data.agentExecutions.unshift(exec);
    this.save();
    return exec;
  }

  public getNotifications(workspaceId: string): NotificationItem[] {
    return this.data.notifications.filter(n => n.workspaceId === workspaceId);
  }
  public addNotification(notif: NotificationItem): NotificationItem {
    this.data.notifications.unshift(notif);
    this.save();
    return notif;
  }
  public markNotificationAsRead(id: string): void {
    const notif = this.data.notifications.find(n => n.id === id);
    if (notif) {
      notif.isRead = true;
      this.save();
    }
  }

  public getSubscription(workspaceId: string): Subscription | undefined {
    return this.data.subscriptions.find(s => s.workspaceId === workspaceId);
  }
  public saveSubscription(sub: Subscription): void {
    const idx = this.data.subscriptions.findIndex(s => s.workspaceId === sub.workspaceId);
    if (idx >= 0) this.data.subscriptions[idx] = sub;
    else this.data.subscriptions.push(sub);
    this.save();
  }
}

export const db = new DatabaseService();

