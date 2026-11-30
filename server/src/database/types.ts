export type SocialPlatform = 'instagram' | 'facebook' | 'youtube' | 'linkedin' | 'x';

export type PostStatus = 'draft' | 'pending_approval' | 'scheduled' | 'publishing' | 'published' | 'failed';

export type ImpactLevel = 'critical' | 'high' | 'moderate';

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  industry: string;
  brandVoice: string;
  primaryColor: string;
  defaultHashtags: string[];
  targetAudience: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  workspaceId: string;
  email: string;
  passwordHash: string;
  fullName: string;
  avatarUrl?: string;
  role: 'owner' | 'admin' | 'editor' | 'viewer';
  emailVerified?: boolean;
  supabaseUserId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SocialAccount {
  id: string;
  workspaceId: string;
  platform: SocialPlatform;
  platformAccountId: string;
  handle: string;
  displayName: string;
  avatarUrl?: string;
  accessToken: string;
  refreshToken?: string;
  tokenExpiresAt?: string;
  scopes: string[];
  status: 'connected' | 'needs_refresh' | 'disconnected';
  followerCount: number;
  followingCount: number;
  postsCount: number;
  engagementRate: number;
  reach30d: number;
  impressions30d: number;
  lastSyncedAt: string;
  createdAt: string;
}

export interface PostMetrics {
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  impressions: number;
  reach: number;
  views: number;
  watchTimeSeconds?: number;
}

export interface Post {
  id: string;
  workspaceId: string;
  authorId: string;
  title?: string;
  platforms: SocialPlatform[];
  content: string;
  mediaUrls: string[];
  mediaType: 'none' | 'image' | 'video' | 'animation' | 'carousel';
  status: PostStatus;
  scheduledFor?: string;
  publishedAt?: string;
  failureReason?: string;
  metrics: PostMetrics;
  approvalRequired: boolean;
  approvedBy?: string;
  tags: string[];
  aiGenerated: boolean;
  campaign?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsSnapshot {
  id: string;
  workspaceId: string;
  platform: SocialPlatform | 'all';
  date: string;
  impressions: number;
  reach: number;
  views: number;
  engagementRate: number;
  likes: number;
  comments: number;
  shares: number;
  followersGrowth: number;
  retentionPercent: number;
}

export interface GrowthInsight {
  id: string;
  workspaceId: string;
  category: 'reach_decline' | 'best_performing' | 'worst_performing' | 'series_growth' | 'topic_engagement' | 'mistakes' | 'improvement_guide';
  title: string;
  problemDetected: string;
  evidence: string;
  impactLevel: ImpactLevel;
  explanation: string;
  recommendedSolution: string;
  actionableSteps: string[];
  createdAt: string;
}

export interface ResearchTopic {
  id: string;
  workspaceId: string;
  topic: string;
  category: string;
  trendScore: number; // 0-100
  audienceInterest: string;
  opportunityAngle: string;
  suggestedPlatforms: SocialPlatform[];
  competitorInsights?: string;
  generatedHook?: string;
  createdAt: string;
}

export interface SceneDescription {
  sceneNumber: number;
  durationSeconds: number;
  title: string;
  characterAction: string;
  backgroundPrompt: string;
  narration: string;
  dialogue?: string;
  visualEffects: string;
  onScreenText: string;
}

export interface StoryScript {
  id: string;
  workspaceId: string;
  title: string;
  hook: string;
  category: 'educational' | 'entertainment' | 'storytelling' | 'informational';
  language: string;
  targetPlatform: SocialPlatform;
  scenes: SceneDescription[];
  fullNarration: string;
  soundEffectsCues: string[];
  bgMusicVibe: string;
  estimatedDurationSec: number;
  createdAt: string;
}

export interface AnimationProject {
  id: string;
  workspaceId: string;
  scriptId?: string;
  title: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
  durationFrames: number;
  fps: number;
  scenes: SceneDescription[];
  theme: {
    primaryColor: string;
    bgColor: string;
    characterStyle: string;
    fontFamily: string;
  };
  audioTrackUrl?: string;
  subtitlesUrl?: string;
  previewUrl?: string;
  renderedVideoUrl?: string;
  status: 'draft' | 'rendering' | 'completed' | 'failed';
  renderProgress: number;
  createdAt: string;
}

export interface ThumbnailProject {
  id: string;
  workspaceId: string;
  title: string;
  subtitle?: string;
  layout: 'bold_centered' | 'split_face' | 'minimal_card' | 'high_impact_badge';
  brandColor: string;
  backgroundImageUrl?: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  stickers: string[];
  previewUrl?: string;
  variations: string[];
  createdAt: string;
}

export interface AgentExecutionLog {
  agentName: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: string;
  data?: any;
}

export interface AgentExecution {
  id: string;
  workspaceId: string;
  command: string;
  status: 'queued' | 'in_progress' | 'awaiting_approval' | 'completed' | 'failed';
  currentStep: number;
  totalSteps: number;
  logs: AgentExecutionLog[];
  artifacts: {
    researchTopic?: ResearchTopic;
    script?: StoryScript;
    animation?: AnimationProject;
    thumbnail?: ThumbnailProject;
    seo?: {
      title: string;
      caption: string;
      hashtags: string[];
      keywords: string[];
      hooks: string[];
    };
    scheduledPost?: Post;
  };
  startedAt: string;
  completedAt?: string;
  error?: string;
}

export interface NotificationItem {
  id: string;
  workspaceId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  workspaceId: string;
  planId: 'starter' | 'pro' | 'agency';
  status: 'active' | 'trialing' | 'canceled';
  billingInterval: 'monthly' | 'yearly';
  currentPeriodEnd: string;
  aiGenerationsLimit: number;
  aiGenerationsUsed: number;
  connectedAccountsLimit: number;
}

