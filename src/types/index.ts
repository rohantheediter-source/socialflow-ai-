export type Platform = 'instagram' | 'facebook' | 'youtube' | 'linkedin' | 'tiktok' | 'x';

export type UserRole = 'owner' | 'admin' | 'editor' | 'reviewer' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  currentWorkspaceId: string;
  bio?: string;
  timezone: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  industry: string;
  brandVoice: string;
  primaryColor: string;
  defaultHashtags: string[];
  createdAt: string;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: 'active' | 'invited';
  joinedAt: string;
}

export interface SocialAccount {
  id: string;
  workspaceId: string;
  platform: Platform;
  handle: string;
  displayName: string;
  avatar: string;
  status: 'connected' | 'needs_refresh' | 'disconnected';
  followerCount: number;
  followingCount: number;
  postsCount: number;
  engagementRate: number; // percentage e.g. 3.4
  reach30d: number;
  impressions30d: number;
  lastSyncedAt: string;
  tokenExpiresAt: string;
  capabilities: string[];
  limitations: string[];
  growth30dPercent: number;
}

export type PostStatus = 'draft' | 'pending_approval' | 'scheduled' | 'published' | 'failed';
export type MediaType = 'none' | 'image' | 'video' | 'carousel';

export interface Post {
  id: string;
  workspaceId: string;
  brandName: string;
  platforms: Platform[];
  content: string;
  mediaUrls: string[];
  mediaType: MediaType;
  status: PostStatus;
  scheduledFor: string;
  publishedAt?: string;
  failureReason?: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  metrics?: {
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    impressions: number;
    reach: number;
    retentionRate?: number;
  };
  approvalHistory?: {
    userName: string;
    action: 'submitted' | 'approved' | 'rejected' | 'requested_changes';
    comment?: string;
    timestamp: string;
  }[];
}

export interface InboxReply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  isAiGenerated: boolean;
}

export interface InboxMessage {
  id: string;
  workspaceId: string;
  platform: Platform;
  type: 'comment' | 'dm';
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  postTitle?: string;
  postThumbnail?: string;
  createdAt: string;
  status: 'unread' | 'read' | 'resolved';
  sentiment: 'positive' | 'neutral' | 'urgent' | 'negative';
  replies: InboxReply[];
}

export interface GrowthDiagnostic {
  id: string;
  platform: Platform;
  category: 'hooks' | 'cadence' | 'engagement' | 'retention' | 'hashtags' | 'audience_match';
  problemDetected: string;
  evidence: string;
  impactLevel: 'critical' | 'high' | 'moderate';
  explanation: string;
  recommendedSolution: string;
  actionableTask: {
    title: string;
    ctaLabel: string;
    type: 'create_content' | 'adjust_schedule' | 'update_bio' | 'refine_hook';
    studioPrompt?: string;
  };
  isMeasuredData: boolean;
}

export interface GrowthTask {
  id: string;
  dayNumber: number; // 1 to 30
  title: string;
  description: string;
  category: 'hook' | 'engagement' | 'retention' | 'consistency' | 'optimization';
  completed: boolean;
  impactScore: number; // e.g. +12% reach
  suggestedPlatform: Platform;
}

export interface Competitor {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  avatar: string;
  followerCount: number;
  followerGrowthRate: number; // %
  avgEngagementRate: number; // %
  postingFrequencyWeekly: number;
  topFormats: string[];
  contentThemes: string[];
  opportunities: string[];
  lastAnalyzedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'scheduled' | 'publish_success' | 'publish_failed' | 'engagement_spike' | 'growth_report' | 'team_approval';
  timestamp: string;
  read: boolean;
  link?: string;
}

export type SubscriptionPlanId = 'free' | 'pro' | 'agency';

export interface SubscriptionInfo {
  planId: SubscriptionPlanId;
  planName: string;
  status: 'active' | 'trialing' | 'canceled';
  billingInterval: 'monthly' | 'yearly';
  currentPeriodEnd: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  usage: {
    accountsConnected: number;
    accountsLimit: number;
    aiGenerationsUsed: number;
    aiGenerationsLimit: number;
    brandsCount: number;
    brandsLimit: number;
    teamMembersCount: number;
    teamMembersLimit: number;
  };
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  message: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
}

export interface SystemHealthMetric {
  service: string;
  status: 'operational' | 'degraded' | 'outage';
  latencyMs: number;
  lastCheck: string;
  quotaRemaining?: string;
}

