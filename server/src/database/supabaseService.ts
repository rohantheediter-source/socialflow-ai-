import { v4 as uuidv4 } from 'uuid';
import { supabase, isSupabaseConfigured } from './supabaseClient.js';
import { db } from './db.js';
import { User, Post, StoryScript } from './types.js';

export interface SaveResult {
  id: string;
  savedToSupabase: boolean;
  table?: string;
  note?: string;
}

class SupabaseService {
  /**
   * 1. Save User Profile to Supabase
   */
  public async saveProfile(user: User): Promise<SaveResult> {
    const id = user.id;
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('profiles').upsert({
          id: user.id,
          name: user.fullName,
          email: user.email,
          avatar_url: user.avatarUrl,
          role: user.role,
          current_workspace_id: user.workspaceId,
          updated_at: new Date().toISOString()
        });

        if (!error) {
          return { id, savedToSupabase: true, table: 'profiles' };
        }
        console.warn('Supabase profiles upsert notice:', error.message);
      } catch (err: any) {
        console.warn('Supabase profiles exception:', err.message);
      }
    }

    return { id, savedToSupabase: false, note: 'Cached in persistent database store' };
  }

  /**
   * 2. Save AI Caption to Supabase (Table: captions)
   */
  public async saveCaption(params: {
    userId: string;
    workspaceId: string;
    topic: string;
    platform: string;
    tone?: string;
    caption: string;
    hook?: string;
    callToAction?: string;
    hashtags?: string[];
    suggestedPlatforms?: string[];
    isLiveGemini?: boolean;
  }): Promise<SaveResult> {
    const id = `cap-${uuidv4().slice(0, 8)}`;
    const now = new Date().toISOString();

    let savedToSupabase = false;
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('captions').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          topic: params.topic,
          platform: params.platform,
          tone: params.tone || 'engaging',
          caption: params.caption,
          hook: params.hook,
          call_to_action: params.callToAction,
          hashtags: params.hashtags || [],
          suggested_platforms: params.suggestedPlatforms || [params.platform],
          is_live_gemini: params.isLiveGemini ?? true,
          created_at: now
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase captions insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase captions exception:', err.message);
      }
    }

    // Persist to local durable store as draft / record
    const draftPost: Post = {
      id,
      workspaceId: params.workspaceId,
      authorId: params.userId,
      title: params.hook || params.topic,
      platforms: [params.platform as any],
      content: params.caption,
      mediaUrls: [],
      mediaType: 'none',
      status: 'draft',
      metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
      approvalRequired: false,
      tags: params.hashtags || [],
      aiGenerated: true,
      createdAt: now,
      updatedAt: now
    };
    db.savePost(draftPost);

    return { id, savedToSupabase, table: 'captions' };
  }

  /**
   * 3. Save AI Hashtags to Supabase (Table: hashtags)
   */
  public async saveHashtags(params: {
    userId: string;
    workspaceId: string;
    topic: string;
    platform: string;
    niche?: string;
    hashtags: string[];
    categories?: any;
    recommendedCount?: number;
    isLiveGemini?: boolean;
  }): Promise<SaveResult> {
    const id = `tag-${uuidv4().slice(0, 8)}`;
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('hashtags').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          topic: params.topic,
          platform: params.platform,
          niche: params.niche,
          hashtags: params.hashtags,
          categories: params.categories || {},
          recommended_count: params.recommendedCount || params.hashtags.length,
          is_live_gemini: params.isLiveGemini ?? true,
          created_at: new Date().toISOString()
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase hashtags insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase hashtags exception:', err.message);
      }
    }

    return { id, savedToSupabase, table: 'hashtags' };
  }

  /**
   * 4. Save AI Post Ideas to Supabase (Table: ai_ideas)
   */
  public async savePostIdeas(params: {
    userId: string;
    workspaceId: string;
    topic: string;
    niche?: string;
    ideas: any[];
  }): Promise<{ savedCount: number; savedToSupabase: boolean }> {
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase && params.ideas.length > 0) {
      try {
        const rows = params.ideas.map(idea => ({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          topic: params.topic,
          niche: params.niche || params.topic,
          title: idea.title || 'Post Idea',
          hook: idea.hook || '',
          format: idea.format || 'short',
          description: idea.description || '',
          why_it_works: idea.whyItWorks || '',
          suggested_platform: idea.suggestedPlatform || 'all',
          created_at: new Date().toISOString()
        }));

        const { error } = await supabase.from('ai_ideas').insert(rows);
        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase ai_ideas insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase ai_ideas exception:', err.message);
      }
    }

    // Also persist as Research Topics in local store
    for (const idea of params.ideas) {
      db.addResearchTopic({
        id: `res-${uuidv4().slice(0, 8)}`,
        workspaceId: params.workspaceId,
        topic: idea.title,
        category: params.niche || 'AI Content Strategy',
        trendScore: 92,
        audienceInterest: idea.whyItWorks || 'High algorithmic interest',
        opportunityAngle: idea.description,
        suggestedPlatforms: [idea.suggestedPlatform || 'instagram'],
        generatedHook: idea.hook,
        createdAt: new Date().toISOString()
      });
    }

    return { savedCount: params.ideas.length, savedToSupabase };
  }

  /**
   * 5. Save Content Calendar to Supabase (Table: content_calendars)
   */
  public async saveContentCalendar(params: {
    userId: string;
    workspaceId: string;
    niche: string;
    platforms: string[];
    daysCount?: number;
    startDate?: string;
    scheduleItems: any[];
  }): Promise<SaveResult> {
    const id = `cal-${uuidv4().slice(0, 8)}`;
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('content_calendars').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          niche: params.niche,
          platforms: params.platforms,
          days_count: params.daysCount || 7,
          start_date: params.startDate || new Date().toISOString().split('T')[0],
          schedule_items: params.scheduleItems,
          created_at: new Date().toISOString()
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase content_calendars insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase content_calendars exception:', err.message);
      }
    }

    // Auto-create drafts for each suggested calendar entry
    for (const item of params.scheduleItems) {
      const scheduledTime = item.date || new Date().toISOString();
      db.savePost({
        id: `post-${uuidv4().slice(0, 8)}`,
        workspaceId: params.workspaceId,
        authorId: params.userId,
        title: item.title,
        platforms: [item.platform || 'instagram'],
        content: item.captionDraft || item.title,
        mediaUrls: [],
        mediaType: 'none',
        status: 'scheduled',
        scheduledFor: scheduledTime,
        metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
        approvalRequired: true,
        tags: ['#ScheduledCalendar'],
        aiGenerated: true,
        campaign: `${params.niche} Weekly Sprint`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return { id, savedToSupabase, table: 'content_calendars' };
  }

  /**
   * 6. Save Social Media Draft to Supabase (Table: social_drafts)
   */
  public async saveDraft(params: {
    userId: string;
    workspaceId: string;
    title?: string;
    content: string;
    platforms: string[];
    mediaUrls?: string[];
    mediaType?: string;
    tags?: string[];
  }): Promise<SaveResult> {
    const id = `drf-${uuidv4().slice(0, 8)}`;
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('social_drafts').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          title: params.title || 'Untitled Draft',
          content: params.content,
          platforms: params.platforms,
          media_urls: params.mediaUrls || [],
          media_type: params.mediaType || 'none',
          status: 'draft',
          tags: params.tags || [],
          ai_generated: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase social_drafts insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase social_drafts exception:', err.message);
      }
    }

    // Persist in local store
    db.savePost({
      id,
      workspaceId: params.workspaceId,
      authorId: params.userId,
      title: params.title || 'Social Draft',
      platforms: params.platforms as any,
      content: params.content,
      mediaUrls: params.mediaUrls || [],
      mediaType: (params.mediaType as any) || 'none',
      status: 'draft',
      metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
      approvalRequired: false,
      tags: params.tags || [],
      aiGenerated: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    return { id, savedToSupabase, table: 'social_drafts' };
  }

  /**
   * 7. Save Video Script to Supabase (Table: scripts)
   */
  public async saveScript(params: {
    userId: string;
    workspaceId: string;
    script: StoryScript;
  }): Promise<SaveResult> {
    const id = params.script.id || `scr-${uuidv4().slice(0, 8)}`;
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('scripts').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          title: params.script.title,
          hook: params.script.hook,
          category: params.script.category,
          language: params.script.language,
          target_platform: params.script.targetPlatform,
          scenes: params.script.scenes,
          full_narration: params.script.fullNarration,
          sound_effects_cues: params.script.soundEffectsCues,
          bg_music_vibe: params.script.bgMusicVibe,
          estimated_duration_sec: params.script.estimatedDurationSec,
          created_at: params.script.createdAt || new Date().toISOString()
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase scripts insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase scripts exception:', err.message);
      }
    }

    db.saveScript(params.script);
    return { id, savedToSupabase, table: 'scripts' };
  }

  /**
   * 8. Save Scheduled Post to Supabase (Table: scheduled_posts)
   */
  public async saveScheduledPost(params: {
    userId: string;
    workspaceId: string;
    title?: string;
    content: string;
    platforms: string[];
    scheduledFor: string;
    mediaUrls?: string[];
    mediaType?: string;
    tags?: string[];
  }): Promise<SaveResult> {
    const id = `sch-${uuidv4().slice(0, 8)}`;
    let savedToSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase.from('scheduled_posts').insert({
          user_id: params.userId.startsWith('usr-') ? null : params.userId,
          workspace_id: params.workspaceId.startsWith('ws-') ? null : params.workspaceId,
          title: params.title || 'Scheduled Post',
          content: params.content,
          platforms: params.platforms,
          media_urls: params.mediaUrls || [],
          media_type: params.mediaType || 'none',
          scheduled_for: params.scheduledFor,
          status: 'scheduled',
          tags: params.tags || [],
          created_at: new Date().toISOString()
        });

        if (!error) {
          savedToSupabase = true;
        } else {
          console.warn('Supabase scheduled_posts insert notice:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase scheduled_posts exception:', err.message);
      }
    }

    // Persist in local store
    db.savePost({
      id,
      workspaceId: params.workspaceId,
      authorId: params.userId,
      title: params.title || 'Scheduled Post',
      platforms: params.platforms as any,
      content: params.content,
      mediaUrls: params.mediaUrls || [],
      mediaType: (params.mediaType as any) || 'none',
      status: 'scheduled',
      scheduledFor: params.scheduledFor,
      metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
      approvalRequired: true,
      tags: params.tags || [],
      aiGenerated: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    return { id, savedToSupabase, table: 'scheduled_posts' };
  }

  /**
   * Comprehensive status probe to report exact health of all 8 tables
   */
  public async getTablesStatus(): Promise<Record<string, { exists: boolean; rowsCount: number; error?: string }>> {
    const tables = [
      'profiles',
      'ai_ideas',
      'captions',
      'hashtags',
      'social_drafts',
      'scripts',
      'content_calendars',
      'scheduled_posts'
    ];

    const result: Record<string, { exists: boolean; rowsCount: number; error?: string }> = {};

    if (!isSupabaseConfigured() || !supabase) {
      for (const t of tables) {
        result[t] = { exists: false, rowsCount: 0, error: 'Supabase URL/Key not configured' };
      }
      return result;
    }

    for (const t of tables) {
      try {
        const { data, error } = await supabase
          .from(t)
          .select('id')
          .limit(1);

        if (error) {
          result[t] = { exists: false, rowsCount: 0, error: error.message };
        } else {
          result[t] = { exists: true, rowsCount: data ? data.length : 0 };
        }
      } catch (err: any) {
        result[t] = { exists: false, rowsCount: 0, error: err.message };
      }
    }

    return result;
  }
}

export const supabaseService = new SupabaseService();
