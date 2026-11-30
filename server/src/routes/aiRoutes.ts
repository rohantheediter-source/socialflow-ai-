import { Router, Response } from 'express';
import { geminiService } from '../services/gemini.js';
import { config } from '../config/index.js';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { supabaseService } from '../database/supabaseService.js';
import { isSupabaseConfigured } from '../database/supabaseClient.js';

const router = Router();

/**
 * Public health & configuration probe for Gemini & Supabase integration
 * Never returns or exposes the actual secret key values.
 */
router.get('/status', async (req: AuthenticatedRequest, res: Response) => {
  const isReady = geminiService.isAvailable();
  const isDbReady = isSupabaseConfigured();
  const tables = await supabaseService.getTablesStatus();

  return res.json({
    configured: isReady,
    service: 'Google Gemini Generative AI',
    model: config.geminiModel,
    status: isReady ? 'ACTIVE' : 'KEY_REQUIRED',
    supabase: {
      connected: isDbReady,
      url: config.supabaseUrl,
      tablesStatus: tables
    },
    features: [
      'AI Caption Generation',
      'Hashtag Generation',
      'Social Media Post Ideas',
      'Content Calendar Suggestions',
      'Post Descriptions & Content Rewriting',
      'Video Script & Storyboard Studio'
    ]
  });
});

/**
 * Inspect status of the 8 Supabase tables
 */
router.get('/tables-status', async (req: AuthenticatedRequest, res: Response) => {
  const tables = await supabaseService.getTablesStatus();
  return res.json({
    supabaseConfigured: isSupabaseConfigured(),
    tables
  });
});

/**
 * 1. AI Caption Generation - Automatically saves to Supabase (Table: captions)
 */
router.post('/caption', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { topic, platform, tone, length, callToAction, targetAudience } = req.body;

    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      return res.status(400).json({ error: 'Field "topic" is required.' });
    }

    const result = await geminiService.generateCaption({
      topic: topic.trim(),
      platform,
      tone,
      length,
      callToAction,
      targetAudience
    });

    // Auto-save to Supabase associated with authenticated user
    const saveResult = await supabaseService.saveCaption({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      topic: topic.trim(),
      platform: platform || 'instagram',
      tone,
      caption: result.caption,
      hook: result.hook,
      callToAction: result.callToAction,
      hashtags: result.hashtags,
      suggestedPlatforms: result.suggestedPlatforms,
      isLiveGemini: result.isLiveGemini
    });

    return res.json({
      ...result,
      savedToSupabase: saveResult.savedToSupabase,
      recordId: saveResult.id,
      authenticatedUserId: req.user!.id
    });
  } catch (err: any) {
    console.error('Error generating caption:', err);
    return res.status(500).json({
      error: err.message || 'Failed to generate AI caption',
      rateLimit: err.status === 429
    });
  }
});

/**
 * 2. Hashtag Generation - Automatically saves to Supabase (Table: hashtags)
 */
router.post('/hashtags', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { topic, platform, niche, count } = req.body;

    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      return res.status(400).json({ error: 'Field "topic" is required.' });
    }

    const result = await geminiService.generateHashtags({
      topic: topic.trim(),
      platform,
      niche,
      count: count ? parseInt(count, 10) : undefined
    });

    // Auto-save to Supabase associated with authenticated user
    const saveResult = await supabaseService.saveHashtags({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      topic: topic.trim(),
      platform: platform || 'instagram',
      niche,
      hashtags: result.hashtags,
      categories: result.categories,
      recommendedCount: result.recommendedCount,
      isLiveGemini: result.isLiveGemini
    });

    return res.json({
      ...result,
      savedToSupabase: saveResult.savedToSupabase,
      recordId: saveResult.id,
      authenticatedUserId: req.user!.id
    });
  } catch (err: any) {
    console.error('Error generating hashtags:', err);
    return res.status(500).json({
      error: err.message || 'Failed to generate hashtags',
      rateLimit: err.status === 429
    });
  }
});

/**
 * 3. Social Media Post Ideas - Automatically saves to Supabase (Table: ai_ideas)
 */
router.post('/post-ideas', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { niche, platform, audience, count } = req.body;

    if (!niche || typeof niche !== 'string' || !niche.trim()) {
      return res.status(400).json({ error: 'Field "niche" is required.' });
    }

    const result = await geminiService.generatePostIdeas({
      niche: niche.trim(),
      platform,
      audience,
      count: count ? parseInt(count, 10) : undefined
    });

    // Auto-save to Supabase associated with authenticated user
    const saveResult = await supabaseService.savePostIdeas({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      topic: niche.trim(),
      niche: niche.trim(),
      ideas: result.ideas
    });

    return res.json({
      ...result,
      savedToSupabase: saveResult.savedToSupabase,
      savedCount: saveResult.savedCount,
      authenticatedUserId: req.user!.id
    });
  } catch (err: any) {
    console.error('Error generating post ideas:', err);
    return res.status(500).json({
      error: err.message || 'Failed to generate post ideas',
      rateLimit: err.status === 429
    });
  }
});

/**
 * 4. Content Calendar Suggestions - Automatically saves to Supabase (Table: content_calendars)
 */
router.post('/calendar-suggestions', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { niche, platforms, daysCount, startDate } = req.body;

    if (!niche || typeof niche !== 'string' || !niche.trim()) {
      return res.status(400).json({ error: 'Field "niche" is required.' });
    }

    const result = await geminiService.generateCalendarSuggestions({
      niche: niche.trim(),
      platforms: Array.isArray(platforms) ? platforms : undefined,
      daysCount: daysCount ? parseInt(daysCount, 10) : undefined,
      startDate
    });

    // Auto-save to Supabase associated with authenticated user
    const saveResult = await supabaseService.saveContentCalendar({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      niche: niche.trim(),
      platforms: Array.isArray(platforms) ? platforms : ['instagram'],
      daysCount: daysCount ? parseInt(daysCount, 10) : 7,
      startDate: startDate || new Date().toISOString().split('T')[0],
      scheduleItems: result.schedule
    });

    return res.json({
      ...result,
      savedToSupabase: saveResult.savedToSupabase,
      recordId: saveResult.id,
      authenticatedUserId: req.user!.id
    });
  } catch (err: any) {
    console.error('Error generating calendar suggestions:', err);
    return res.status(500).json({
      error: err.message || 'Failed to generate calendar suggestions',
      rateLimit: err.status === 429
    });
  }
});

/**
 * 5. Content Rewriting - Automatically saves to Supabase (Table: social_drafts)
 */
router.post('/rewrite', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { content, goal, platform } = req.body;

    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ error: 'Field "content" is required.' });
    }

    const result = await geminiService.rewriteContent({
      content: content.trim(),
      goal: goal || 'viral_hook',
      platform
    });

    // Auto-save rewritten copy as social draft
    const saveResult = await supabaseService.saveDraft({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      title: result.goal || 'AI Content Rewrite',
      content: result.rewritten,
      platforms: platform ? [platform] : ['linkedin', 'x'],
      mediaUrls: [],
      mediaType: 'none',
      tags: ['#AIRewrite', '#OptimizedContent']
    });

    return res.json({
      ...result,
      savedToSupabase: saveResult.savedToSupabase,
      draftId: saveResult.id,
      authenticatedUserId: req.user!.id
    });
  } catch (err: any) {
    console.error('Error rewriting content:', err);
    return res.status(500).json({
      error: err.message || 'Failed to rewrite content',
      rateLimit: err.status === 429
    });
  }
});

export default router;
