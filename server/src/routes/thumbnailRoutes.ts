import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { ThumbnailProject } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const thumbnails = db.getThumbnails(req.workspaceId!);
  return res.json({ thumbnails });
});

router.post('/generate', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const { title, subtitle, layout, brandColor, aspectRatio, stickers } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Thumbnail title is required' });
  }

  const variations = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80'
  ];

  const newThumb: ThumbnailProject = {
    id: `thm-${uuidv4().slice(0, 8)}`,
    workspaceId: req.workspaceId!,
    title: title.toUpperCase(),
    subtitle: subtitle || '',
    layout: layout || 'bold_centered',
    brandColor: brandColor || '#3B82F6',
    aspectRatio: aspectRatio || '16:9',
    stickers: stickers || ['60 FPS', '4K', 'Case Study'],
    previewUrl: variations[0],
    variations,
    createdAt: new Date().toISOString()
  };

  db.saveThumbnail(newThumb);
  return res.status(201).json(newThumb);
});

export default router;

