import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';

const router = Router();

router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const notifications = db.getNotifications(req.workspaceId!);
  const unreadCount = notifications.filter(n => !n.isRead).length;
  return res.json({ notifications, unreadCount });
});

router.put('/:id/read', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  db.markNotificationAsRead(req.params.id);
  return res.json({ success: true });
});

export default router;

