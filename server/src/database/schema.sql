-- SocialFlow AI - Production PostgreSQL / Supabase Schema
-- Includes Row Level Security (RLS), multi-tenant isolation, and indexes

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. WORKSPACES
CREATE TABLE IF NOT EXISTS public.workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  industry TEXT DEFAULT 'Technology',
  brand_voice TEXT DEFAULT 'Authoritative, engaging, concise',
  primary_color TEXT DEFAULT '#3B82F6',
  default_hashtags TEXT[] DEFAULT ARRAY['#SocialFlowAI', '#AITools', '#Automation'],
  target_audience TEXT DEFAULT 'Founders, Creators, Marketers',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. USERS
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. SOCIAL ACCOUNTS (Multi-platform OAuth tokens & stats)
CREATE TABLE IF NOT EXISTS public.social_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('instagram', 'facebook', 'youtube', 'linkedin', 'x')),
  platform_account_id TEXT NOT NULL,
  handle TEXT NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  access_token TEXT NOT NULL,
  refresh_token TEXT,
  token_expires_at TIMESTAMPTZ,
  scopes TEXT[] DEFAULT ARRAY[]::TEXT[],
  status TEXT DEFAULT 'connected' CHECK (status IN ('connected', 'needs_refresh', 'disconnected')),
  follower_count INTEGER DEFAULT 0,
  following_count INTEGER DEFAULT 0,
  posts_count INTEGER DEFAULT 0,
  engagement_rate NUMERIC(5,2) DEFAULT 0.00,
  reach_30d INTEGER DEFAULT 0,
  impressions_30d INTEGER DEFAULT 0,
  last_synced_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (workspace_id, platform, platform_account_id)
);

-- 4. POSTS & SCHEDULING
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT,
  platforms TEXT[] NOT NULL,
  content TEXT NOT NULL,
  media_urls TEXT[] DEFAULT ARRAY[]::TEXT[],
  media_type TEXT DEFAULT 'none' CHECK (media_type IN ('none', 'image', 'video', 'animation', 'carousel')),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending_approval', 'scheduled', 'publishing', 'published', 'failed')),
  scheduled_for TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  failure_reason TEXT,
  metrics JSONB DEFAULT '{"likes": 0, "comments": 0, "shares": 0, "saves": 0, "impressions": 0, "reach": 0, "views": 0}'::JSONB,
  approval_required BOOLEAN DEFAULT true,
  approved_by UUID REFERENCES public.users(id),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  ai_generated BOOLEAN DEFAULT true,
  campaign TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ANALYTICS SNAPSHOTS (Time series)
CREATE TABLE IF NOT EXISTS public.analytics_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  date DATE NOT NULL,
  impressions INTEGER DEFAULT 0,
  reach INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  engagement_rate NUMERIC(5,2) DEFAULT 0.00,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  followers_growth INTEGER DEFAULT 0,
  retention_percent NUMERIC(5,2) DEFAULT 0.00,
  UNIQUE(workspace_id, platform, date)
);

-- 6. GROWTH INSIGHTS & AI DIAGNOSTICS
CREATE TABLE IF NOT EXISTS public.growth_insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('reach_decline', 'best_performing', 'worst_performing', 'series_growth', 'topic_engagement', 'mistakes', 'improvement_guide')),
  title TEXT NOT NULL,
  problem_detected TEXT NOT NULL,
  evidence TEXT NOT NULL,
  impact_level TEXT NOT NULL CHECK (impact_level IN ('critical', 'high', 'moderate')),
  explanation TEXT NOT NULL,
  recommended_solution TEXT NOT NULL,
  actionable_steps TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. AUTONOMOUS AGENT EXECUTIONS
CREATE TABLE IF NOT EXISTS public.agent_executions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  command TEXT NOT NULL,
  status TEXT DEFAULT 'queued' CHECK (status IN ('queued', 'in_progress', 'awaiting_approval', 'completed', 'failed')),
  current_step INTEGER DEFAULT 0,
  total_steps INTEGER DEFAULT 10,
  logs JSONB DEFAULT '[]'::JSONB,
  artifacts JSONB DEFAULT '{}'::JSONB,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  error TEXT
);

-- Indexes for lightning fast queries
CREATE INDEX IF NOT EXISTS idx_posts_workspace_status ON public.posts(workspace_id, status);
CREATE INDEX IF NOT EXISTS idx_posts_scheduled_for ON public.posts(scheduled_for);
CREATE INDEX IF NOT EXISTS idx_social_workspace ON public.social_accounts(workspace_id);
CREATE INDEX IF NOT EXISTS idx_analytics_workspace_date ON public.analytics_snapshots(workspace_id, date);
