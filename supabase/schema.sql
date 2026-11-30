-- ==============================================================================
-- SocialFlow AI - Complete Supabase PostgreSQL Schema with Row-Level Security
-- Production-Ready Multi-User Architecture with Strict Tenant Isolation
-- Covers all 8 Core Tables:
-- 1. profiles (User Profiles)
-- 2. ai_ideas (AI-Generated Ideas)
-- 3. captions (Captions & Hooks)
-- 4. hashtags (Hashtag Collections)
-- 5. social_drafts (Social Media Drafts)
-- 6. scripts (Video Scripts & Storyboards)
-- 7. content_calendars (Content Calendars & Schedules)
-- 8. scheduled_posts (Scheduled Posts & Queue)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. WORKSPACES
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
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

-- ==============================================================================
-- 3. PROFILES (Extends Supabase auth.users)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  role TEXT DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  current_workspace_id UUID REFERENCES public.workspaces(id) ON DELETE SET NULL,
  timezone TEXT DEFAULT 'UTC',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 4. WORKSPACE MEMBERS (Team Collaboration & RBAC)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workspace_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'invited', 'deactivated')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (workspace_id, user_id)
);

-- ==============================================================================
-- 5. AI-GENERATED IDEAS (Table: ai_ideas)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.ai_ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  niche TEXT,
  title TEXT NOT NULL,
  hook TEXT NOT NULL,
  format TEXT NOT NULL,
  description TEXT NOT NULL,
  why_it_works TEXT,
  suggested_platform TEXT DEFAULT 'all',
  is_saved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 6. CAPTIONS & HOOKS (Table: captions)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.captions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  platform TEXT NOT NULL,
  tone TEXT DEFAULT 'engaging',
  caption TEXT NOT NULL,
  hook TEXT,
  call_to_action TEXT,
  hashtags TEXT[] DEFAULT ARRAY[]::TEXT[],
  suggested_platforms TEXT[] DEFAULT ARRAY[]::TEXT[],
  is_live_gemini BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 7. HASHTAGS (Table: hashtags)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.hashtags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  platform TEXT NOT NULL,
  niche TEXT,
  hashtags TEXT[] NOT NULL,
  categories JSONB DEFAULT '{}'::JSONB,
  recommended_count INTEGER DEFAULT 10,
  is_live_gemini BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 8. SOCIAL MEDIA DRAFTS (Table: social_drafts)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.social_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  title TEXT,
  content TEXT NOT NULL,
  platforms TEXT[] NOT NULL,
  media_urls TEXT[] DEFAULT ARRAY[]::TEXT[],
  media_type TEXT DEFAULT 'none' CHECK (media_type IN ('none', 'image', 'video', 'animation', 'carousel')),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'ready')),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  ai_generated BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 9. VIDEO SCRIPTS & STORYBOARDS (Table: scripts)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.scripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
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
-- 10. CONTENT CALENDARS (Table: content_calendars)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.content_calendars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  niche TEXT NOT NULL,
  platforms TEXT[] NOT NULL,
  days_count INTEGER DEFAULT 7,
  start_date DATE DEFAULT CURRENT_DATE,
  schedule_items JSONB NOT NULL DEFAULT '[]'::JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 11. SCHEDULED POSTS (Table: scheduled_posts)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.scheduled_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  draft_id UUID REFERENCES public.social_drafts(id) ON DELETE SET NULL,
  title TEXT,
  content TEXT NOT NULL,
  platforms TEXT[] NOT NULL,
  media_urls TEXT[] DEFAULT ARRAY[]::TEXT[],
  media_type TEXT DEFAULT 'none',
  scheduled_for TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'publishing', 'published', 'failed', 'canceled')),
  published_at TIMESTAMPTZ,
  failure_reason TEXT,
  approval_required BOOLEAN DEFAULT true,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Backward-compatibility posts table (aliasing drafts & scheduled)
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  title TEXT,
  platforms TEXT[] NOT NULL,
  content TEXT NOT NULL,
  media_urls TEXT[] DEFAULT ARRAY[]::TEXT[],
  media_type TEXT DEFAULT 'none',
  status TEXT DEFAULT 'draft',
  scheduled_for TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  failure_reason TEXT,
  metrics JSONB DEFAULT '{"likes": 0, "comments": 0, "shares": 0, "views": 0}'::JSONB,
  approval_required BOOLEAN DEFAULT true,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  ai_generated BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 12. SOCIAL ACCOUNTS (Table: social_accounts)
-- Stores connected channels with AES-256 encrypted tokens & audience telemetry
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.social_accounts (
  id TEXT PRIMARY KEY,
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
  status TEXT NOT NULL DEFAULT 'connected' CHECK (status IN ('connected', 'needs_refresh', 'disconnected')),
  follower_count INTEGER DEFAULT 0,
  following_count INTEGER DEFAULT 0,
  posts_count INTEGER DEFAULT 0,
  engagement_rate NUMERIC(5,2) DEFAULT 0.0,
  reach_30d INTEGER DEFAULT 0,
  impressions_30d INTEGER DEFAULT 0,
  last_synced_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 13. NOTIFICATIONS (Table: notifications)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.notifications (
  id TEXT PRIMARY KEY,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  is_read BOOLEAN DEFAULT false,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 14. ANALYTICS SNAPSHOTS (Table: analytics_snapshots)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.analytics_snapshots (
  id TEXT PRIMARY KEY,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  date DATE NOT NULL,
  impressions INTEGER DEFAULT 0,
  reach INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  engagement_rate NUMERIC(5,2) DEFAULT 0.0,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  followers_growth INTEGER DEFAULT 0,
  retention_percent NUMERIC(5,2) DEFAULT 0.0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 15. GROWTH INSIGHTS (Table: growth_insights)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.growth_insights (
  id TEXT PRIMARY KEY,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  problem_detected TEXT NOT NULL,
  evidence TEXT,
  impact_level TEXT DEFAULT 'moderate' CHECK (impact_level IN ('critical', 'high', 'moderate')),
  explanation TEXT,
  recommended_solution TEXT,
  actionable_steps TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 16. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.captions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hashtags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_calendars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduled_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.growth_insights ENABLE ROW LEVEL SECURITY;

-- Helper Function: Check Workspace Membership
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

-- Profiles: Users manage their own profile
DROP POLICY IF EXISTS "Users can view and edit own profile" ON public.profiles;
CREATE POLICY "Users can view and edit own profile"
  ON public.profiles FOR ALL
  USING (auth.uid() = id);

-- Workspaces: Owner or members can access
DROP POLICY IF EXISTS "Users can access their own workspaces" ON public.workspaces;
CREATE POLICY "Users can access their own workspaces"
  ON public.workspaces FOR ALL
  USING (owner_id = auth.uid() OR id IN (
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  ));

-- AI Ideas: User access
DROP POLICY IF EXISTS "Users can manage own ai ideas" ON public.ai_ideas;
CREATE POLICY "Users can manage own ai ideas"
  ON public.ai_ideas FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Captions: User access
DROP POLICY IF EXISTS "Users can manage own captions" ON public.captions;
CREATE POLICY "Users can manage own captions"
  ON public.captions FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Hashtags: User access
DROP POLICY IF EXISTS "Users can manage own hashtags" ON public.hashtags;
CREATE POLICY "Users can manage own hashtags"
  ON public.hashtags FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Social Drafts: User access
DROP POLICY IF EXISTS "Users can manage own drafts" ON public.social_drafts;
CREATE POLICY "Users can manage own drafts"
  ON public.social_drafts FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Video Scripts: User access
DROP POLICY IF EXISTS "Users can manage own scripts" ON public.scripts;
CREATE POLICY "Users can manage own scripts"
  ON public.scripts FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Content Calendars: User access
DROP POLICY IF EXISTS "Users can manage own calendars" ON public.content_calendars;
CREATE POLICY "Users can manage own calendars"
  ON public.content_calendars FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Scheduled Posts: User access
DROP POLICY IF EXISTS "Users can manage own scheduled posts" ON public.scheduled_posts;
CREATE POLICY "Users can manage own scheduled posts"
  ON public.scheduled_posts FOR ALL
  USING (auth.uid() = user_id OR public.is_workspace_member(workspace_id));

-- Posts: Backward-compatible access
DROP POLICY IF EXISTS "Users can manage own posts" ON public.posts;
CREATE POLICY "Users can manage own posts"
  ON public.posts FOR ALL
  USING (auth.uid() = author_id OR public.is_workspace_member(workspace_id));

-- Social Accounts: Workspace members access
DROP POLICY IF EXISTS "Users can manage workspace social accounts" ON public.social_accounts;
CREATE POLICY "Users can manage workspace social accounts"
  ON public.social_accounts FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Notifications: Workspace members access
DROP POLICY IF EXISTS "Users can manage workspace notifications" ON public.notifications;
CREATE POLICY "Users can manage workspace notifications"
  ON public.notifications FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Analytics Snapshots: Workspace members access
DROP POLICY IF EXISTS "Users can view workspace analytics" ON public.analytics_snapshots;
CREATE POLICY "Users can view workspace analytics"
  ON public.analytics_snapshots FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- Growth Insights: Workspace members access
DROP POLICY IF EXISTS "Users can view workspace growth insights" ON public.growth_insights;
CREATE POLICY "Users can view workspace growth insights"
  ON public.growth_insights FOR ALL
  USING (public.is_workspace_member(workspace_id));

-- ==============================================================================
-- 13. AUTOMATIC PROFILE CREATION TRIGGER (auth.users -> public.profiles)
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
  )
  ON CONFLICT (id) DO NOTHING;

  -- Create Default Workspace
  INSERT INTO public.workspaces (owner_id, name, slug)
  VALUES (
    new.id,
    user_name || '''s Studio',
    lower(regexp_replace(user_name, '[^a-zA-Z0-9]', '-', 'g')) || '-' || substr(md5(random()::text), 1, 6)
  )
  ON CONFLICT DO NOTHING
  RETURNING id INTO new_ws_id;

  IF new_ws_id IS NOT NULL THEN
    UPDATE public.profiles SET current_workspace_id = new_ws_id WHERE id = new.id;
    INSERT INTO public.workspace_members (workspace_id, user_id, role)
    VALUES (new_ws_id, new.id, 'owner')
    ON CONFLICT DO NOTHING;
  END IF;

  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_ai_ideas_user ON public.ai_ideas(user_id);
CREATE INDEX IF NOT EXISTS idx_captions_user ON public.captions(user_id);
CREATE INDEX IF NOT EXISTS idx_hashtags_user ON public.hashtags(user_id);
CREATE INDEX IF NOT EXISTS idx_drafts_user ON public.social_drafts(user_id);
CREATE INDEX IF NOT EXISTS idx_scripts_user ON public.scripts(user_id);
CREATE INDEX IF NOT EXISTS idx_calendars_user ON public.content_calendars(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduled_user ON public.scheduled_posts(user_id, scheduled_for);
CREATE INDEX IF NOT EXISTS idx_social_accounts_ws ON public.social_accounts(workspace_id);
CREATE INDEX IF NOT EXISTS idx_social_accounts_platform ON public.social_accounts(platform);
CREATE INDEX IF NOT EXISTS idx_notifications_ws ON public.notifications(workspace_id);
CREATE INDEX IF NOT EXISTS idx_analytics_ws ON public.analytics_snapshots(workspace_id, platform, date);
CREATE INDEX IF NOT EXISTS idx_growth_insights_ws ON public.growth_insights(workspace_id);
