import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { remotionRenderer } from '../services/remotionRenderer.js';
import { ffmpegProcessor } from '../services/ffmpegProcessor.js';
import { elevenLabsService } from '../services/elevenlabs.js';
import { AnimationProject } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.get('/animations', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const animations = db.getAnimations(req.workspaceId!);
  return res.json({ animations });
});

router.get('/animations/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const anim = db.getAnimation(req.params.id);
  if (!anim || anim.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Animation not found' });
  }
  return res.json(anim);
});

// Create Remotion animation composition from script or custom scenes
router.post('/animations/create', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, scriptId, scenes, aspectRatio, primaryColor } = req.body;
    let targetScenes = scenes;

    if (scriptId) {
      const script = db.getScript(scriptId);
      if (script) {
        targetScenes = script.scenes;
      }
    }

    if (!targetScenes || targetScenes.length === 0) {
      return res.status(400).json({ error: 'At least one scene is required' });
    }

    const narrationText = targetScenes.map((s: any) => s.narration).join(' ');
    const voiceResult = await elevenLabsService.generateSpeech(narrationText);

    const composition = remotionRenderer.createComposition({
      title: title || 'Untitled Remotion Animation',
      aspectRatio: aspectRatio || '9:16',
      scenes: targetScenes,
      theme: { primaryColor: primaryColor || '#3B82F6' },
      audioTrackUrl: voiceResult.audioUrl
    });

    const newAnimation: AnimationProject = {
      id: `anim-${uuidv4().slice(0, 8)}`,
      workspaceId: req.workspaceId!,
      scriptId,
      title: title || 'Untitled Remotion Animation',
      aspectRatio: aspectRatio || '9:16',
      durationFrames: composition.durationInFrames,
      fps: composition.fps,
      scenes: targetScenes,
      theme: {
        primaryColor: primaryColor || '#3B82F6',
        bgColor: '#090A0E',
        characterStyle: '2D Minimal Vector Geometric',
        fontFamily: 'Inter, sans-serif'
      },
      audioTrackUrl: voiceResult.audioUrl,
      status: 'completed',
      renderProgress: 100,
      previewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString()
    };

    db.saveAnimation(newAnimation);

    return res.status(201).json({ animation: newAnimation, composition });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Animation creation failed' });
  }
});

// AI Video Editor: Process / Resize / Export video with FFmpeg
router.post('/editor/process', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { videoPath, aspectRatio, removePauses, addSubtitles, bgMusicVolume, exportQuality } = req.body;

    const result = await ffmpegProcessor.processVideo(videoPath || 'input.mp4', {
      aspectRatio: aspectRatio || '9:16',
      removePauses: Boolean(removePauses),
      addSubtitles: Boolean(addSubtitles),
      bgMusicVolume: bgMusicVolume !== undefined ? Number(bgMusicVolume) : 0.2,
      exportQuality: exportQuality || 'high'
    });

    return res.json({
      success: true,
      message: `Video processed and formatted to ${result.aspectRatio} (${result.resolution})`,
      export: result
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Video processing failed' });
  }
});

export default router;

