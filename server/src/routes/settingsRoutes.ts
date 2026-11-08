import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { config } from '../config/index.js';

const router = Router();

router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const workspace = db.getWorkspace(req.workspaceId!);
  const serviceStatus = config.getIntegrationsStatus();
  return res.json({ workspace, serviceStatus });
});

router.put('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const workspace = db.getWorkspace(req.workspaceId!);
  if (!workspace) {
    return res.status(404).json({ error: 'Workspace not found' });
  }

  const { name, industry, brandVoice, primaryColor, defaultHashtags, targetAudience } = req.body;

  if (name) workspace.name = name;
  if (industry) workspace.industry = industry;
  if (brandVoice) workspace.brandVoice = brandVoice;
  if (primaryColor) workspace.primaryColor = primaryColor;
  if (Array.isArray(defaultHashtags)) workspace.defaultHashtags = defaultHashtags;
  if (targetAudience) workspace.targetAudience = targetAudience;
  workspace.updatedAt = new Date().toISOString();

  db.saveWorkspace(workspace);
  return res.json({ success: true, workspace });
});

export default router;

