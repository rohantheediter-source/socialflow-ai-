import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { geminiService } from '../services/gemini.js';
import { supabaseService } from '../database/supabaseService.js';
import { StoryScript, SocialPlatform } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const scripts = db.getScripts(req.workspaceId!);
  return res.json({ scripts });
});

router.get('/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const script = db.getScript(req.params.id);
  if (!script || script.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Script not found' });
  }
  return res.json(script);
});

router.post('/generate', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { topic, category, language, targetPlatform } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Topic is required to generate script.' });
    }

    const workspace = db.getWorkspace(req.workspaceId!);
    const scriptData = await geminiService.generateScript({
      topic,
      category: category || 'educational',
      language: language || 'English',
      targetPlatform: targetPlatform || 'instagram',
      brandVoice: workspace?.brandVoice
    });

    const newScript: StoryScript = {
      id: `scr-${uuidv4().slice(0, 8)}`,
      workspaceId: req.workspaceId!,
      title: scriptData.title,
      hook: scriptData.hook,
      category: category || 'educational',
      language: language || 'English',
      targetPlatform: (targetPlatform as SocialPlatform) || 'instagram',
      scenes: scriptData.scenes,
      fullNarration: scriptData.fullNarration,
      soundEffectsCues: scriptData.soundEffectsCues,
      bgMusicVibe: scriptData.bgMusicVibe,
      estimatedDurationSec: scriptData.estimatedDurationSec,
      createdAt: new Date().toISOString()
    };

    db.saveScript(newScript);

    // Auto-save script to Supabase table
    await supabaseService.saveScript({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      script: newScript
    });

    return res.status(201).json(newScript);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Script generation failed' });
  }
});

export default router;

