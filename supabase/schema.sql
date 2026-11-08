-- ==============================================================================
-- SocialFlow AI - Complete Supabase PostgreSQL Schema with Row-Level Security
-- Production-Ready Multi-User Architecture with Strict Tenant Isolation
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. PROFILES (Extends Supabase auth.users)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  role TEXT DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  current_workspace_id UUID,
  timezone TEXT DEFAULT 'UTC',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 3. WORKSPACES (Private Multi-Tenant Workspaces)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  industry TEXT DEFAULT 'Technology & AI',
  brand_voice TEXT DEFAULT 'Authoritative, engaging, concise',
  primary_color TEXT DEFAULT '#3B82F6',
  default_hashtags TEXT[] DEFAULT ARRAY['#SocialFlowAI', '#AITools', '#Automation'],
  target_audience TEXT DEFAULT 'Founders, Creators, Marketers',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Link profile's current_workspace_id back to workspaces
ALTER TABLE public.profiles 
  DROP CONSTRAINT IF EXISTS fk_profiles_workspace,
  ADD CONSTRAINT fk_profiles_workspace FOREIGN KEY (current_workspace_id) 
  REFERENCES public.workspaces(id) ON DELETE SET NULL;

-- ==============================================================================
-- 4. WORKSPACE MEMBERS (Team Collaboration & RBAC)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workspace_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'invited', 'deactivated')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (workspace_id, user_id)
);

-- ==============================================================================
-- 5. SOCIAL ACCOUNTS (Multi-Channel OAuth 2.0 Credentials & Metrics)
-- ==============================================================================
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
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (workspace_id, platform, platform_account_id)
);

-- ==============================================================================
-- 6. POSTS & SCHEDULING (Content, Video Attachments & Broadcast Status)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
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
  approved_by UUID REFERENCES public.profiles(id),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  ai_generated BOOLEAN DEFAULT true,
  campaign TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 7. ANALYTICS SNAPSHOTS (Time-Series Metrics)
-- ==============================================================================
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

-- ==============================================================================
-- 8. GROWTH INSIGHTS & AI DIAGNOSTICS
-- ==============================================================================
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

-- ==============================================================================
-- 9. RESEARCH TOPICS (Tavily & Gemini Search Discoveries)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.research_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  category TEXT NOT NULL,
  trend_score INTEGER DEFAULT 80,
  audience_interest TEXT,
  opportunity_angle TEXT,
  suggested_platforms TEXT[] DEFAULT ARRAY['instagram', 'youtube', 'x'],
  competitor_insights TEXT,
  generated_hook TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 10. AI SCRIPTS & STORYBOARDS
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.scripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  hook TEXT NOT NULL,
  category TEXT DEFAULT 'educational' CHECK (category IN ('educational', 'entertainment', 'storytelling', 'informational')),
  language TEXT DEFAULT 'English',
  target_platform TEXT DEFAULT 'instagram',
  scenes JSONB NOT NULL DEFAULT '[]'::JSONB,
  full_narration TEXT NOT NULL,
  sound_effects_cues TEXT[] DEFAULT ARRAY[]::TEXT[],
  bg_music_vibe TEXT,
  estimated_duration_sec INTEGER DEFAULT 20,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 11. REMOTION ANIMATIONS & VIDEO COMPOSITIONS
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.animations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  script_id UUID REFERENCES public.scripts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  aspect_ratio TEXT DEFAULT '9:16' CHECK (aspect_ratio IN ('9:16', '16:9', '1:1')),
  duration_frames INTEGER DEFAULT 600,
  fps INTEGER DEFAULT 30,
  scenes JSONB NOT NULL DEFAULT '[]'::JSONB,
  theme JSONB DEFAULT '{"primaryColor": "#3B82F6", "bgColor": "#090A0E"}'::JSONB,
  audio_track_url TEXT,
  preview_url TEXT,
  status TEXT DEFAULT 'completed' CHECK (status IN ('draft', 'rendering', 'completed', 'failed')),
  render_progress INTEGER DEFAULT 100,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 12. THUMBNAILS (Branded Canvas Visuals)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.thumbnails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT,
  layout TEXT DEFAULT 'bold_centered',
  brand_color TEXT DEFAULT '#3B82F6',
  aspect_ratio TEXT DEFAULT '16:9',
  stickers TEXT[] DEFAULT ARRAY[]::TEXT[],
  preview_url TEXT,
  variations TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 13. AUTONOMOUS AGENT EXECUTIONS (10-Agent Swarm Orchestrator Logs)
-- ==============================================================================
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

-- ==============================================================================
-- 14. NOTIFICATIONS
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  is_read BOOLEAN DEFAULT false,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 15. SUBSCRIPTIONS & USAGE GATING
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE UNIQUE,
  plan_id TEXT NOT NULL DEFAULT 'pro' CHECK (plan_id IN ('starter', 'pro', 'agency')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'trialing', 'canceled')),
  billing_interval TEXT NOT NULL DEFAULT 'monthly' CHECK (billing_interval IN ('monthly', 'yearly')),
  current_period_end TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '30 days'),
  ai_generations_limit INTEGER DEFAULT 500,
  ai_generations_used INTEGER DEFAULT 0,
  connected_accounts_limit INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 16. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.growth_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.animations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.thumbnails ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_executions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Helper function: Check if current user is member of workspace
CREATE OR REPLACE FUNCTION public.is_workspace_member(ws_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.workspace_members
    WHERE workspace_id = ws_id AND user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.workspaces
    WHERE id = ws_id AND owner_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles Policies
CREATE POLICY "Users can view and edit own profile"
  ON public.profiles FOR ALL
  USING (auth.uid() = id);

-- Workspaces Policies
CREATE POLICY "Users can access their own workspaces"
  ON public.workspaces FOR ALL
  USING (owner_id = auth.uid() OR id IN (
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  ));

-- Workspace Members Policies
CREATE POLICY "Members can view workspace collaborators"
  ON public.workspace_members FOR SELECT
  USING (public.is_workspace_member(workspace_id));

CREATE POLICY "Owners can manage workspace members"
  ON public.workspace_members FOR ALL
  USING (workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid()));

-- Social Accounts Policies
CREATE POLICY "Workspace members can access social accounts"
  ON public.social_accounts FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Posts Policies
CREATE POLICY "Workspace members can access posts"
  ON public.posts FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Analytics Policies
CREATE POLICY "Workspace members can view analytics"
  ON public.analytics_snapshots FOR SELECT
  USING (public.is_workspace_member(workspace_id));

-- Growth Insights Policies
CREATE POLICY "Workspace members can access insights"
  ON public.growth_insights FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Research Topics Policies
CREATE POLICY "Workspace members can access research"
  ON public.research_topics FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Scripts Policies
CREATE POLICY "Workspace members can access scripts"
  ON public.scripts FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Animations Policies
CREATE POLICY "Workspace members can access animations"
  ON public.animations FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Thumbnails Policies
CREATE POLICY "Workspace members can access thumbnails"
  ON public.thumbnails FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Agent Executions Policies
CREATE POLICY "Workspace members can access executions"
  ON public.agent_executions FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Notifications Policies
CREATE POLICY "Workspace members can view notifications"
  ON public.notifications FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Subscriptions Policies
CREATE POLICY "Workspace members can view subscription"
  ON public.subscriptions FOR SELECT
  USING (public.is_workspace_member(workspace_id));

-- ==============================================================================
-- 17. AUTOMATIC PROFILE & WORKSPACE CREATION TRIGGER (auth.users -> profiles)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_ws_id UUID;
  user_name TEXT;
BEGIN
  user_name := COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1));
  
  -- Create Profile
  INSERT INTO public.profiles (id, name, email, avatar_url, role)
  VALUES (
    new.id,
    user_name,
    new.email,
    'https://api.dicebear.com/7.x/shapes/svg?seed=' || encode(user_name::bytea, 'hex'),
    'owner'
  );

  -- Create Default Private Workspace
  INSERT INTO public.workspaces (owner_id, name, slug)
  VALUES (
    new.id,
    user_name || '''s Studio',
    lower(regexp_replace(user_name, '[^a-zA-Z0-9]', '-', 'g')) || '-' || substr(md5(random()::text), 1, 6)
  )
  RETURNING id INTO new_ws_id;

  -- Set Profile's Active Workspace
  UPDATE public.profiles SET current_workspace_id = new_ws_id WHERE id = new.id;

  -- Add to Workspace Members as Owner
  INSERT INTO public.workspace_members (workspace_id, user_id, role)
  VALUES (new_ws_id, new.id, 'owner');

  -- Create Default Pro Subscription
  INSERT INTO public.subscriptions (workspace_id, plan_id, ai_generations_limit, ai_generations_used, connected_accounts_limit)
  VALUES (new_ws_id, 'pro', 500, 0, 10);

  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users insert
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_posts_ws_status ON public.posts(workspace_id, status);
CREATE INDEX IF NOT EXISTS idx_posts_scheduled ON public.posts(scheduled_for);
CREATE INDEX IF NOT EXISTS idx_social_ws ON public.social_accounts(workspace_id);
CREATE INDEX IF NOT EXISTS idx_analytics_ws_date ON public.analytics_snapshots(workspace_id, date);
CREATE INDEX IF NOT EXISTS idx_notif_ws_read ON public.notifications(workspace_id, is_read);
