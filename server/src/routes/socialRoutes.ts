import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { config } from '../config/index.js';
import { SocialPlatform, SocialAccount } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Get all connected accounts for workspace
router.get('/accounts', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const accounts = db.getSocialAccounts(req.workspaceId!);
  const statuses = config.getIntegrationsStatus();
  return res.json({ accounts, serviceIntegrations: statuses });
});

// Connect account (OAuth simulation or credentials setup)
router.post('/accounts/connect', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const { platform, handle, displayName, avatarUrl } = req.body;
  if (!platform || !handle) {
    return res.status(400).json({ error: 'Platform and account handle are required' });
  }

  const newAccount: SocialAccount = {
    id: `acc-${platform}-${uuidv4().slice(0, 6)}`,
    workspaceId: req.workspaceId!,
    platform: platform as SocialPlatform,
    platformAccountId: `${platform}_${Date.now()}`,
    handle: handle.startsWith('@') ? handle : `@${handle}`,
    displayName: displayName || handle,
    avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/identicon/svg?seed=${handle}`,
    accessToken: `token_${platform}_${Date.now()}_oauth2`,
    scopes: ['read', 'write', 'publish_content', 'read_insights'],
    status: 'connected',
    followerCount: Math.floor(Math.random() * 25000 + 5000),
    followingCount: Math.floor(Math.random() * 500 + 50),
    postsCount: Math.floor(Math.random() * 120 + 20),
    engagementRate: parseFloat((Math.random() * 3 + 2.5).toFixed(2)),
    reach30d: Math.floor(Math.random() * 300000 + 50000),
    impressions30d: Math.floor(Math.random() * 600000 + 100000),
    lastSyncedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  db.saveSocialAccount(newAccount);

  db.addNotification({
    id: `notif-${Date.now()}`,
    workspaceId: req.workspaceId!,
    title: 'New Account Connected',
    message: `Successfully connected ${platform.toUpperCase()} account (${newAccount.handle}).`,
    type: 'success',
    isRead: false,
    link: '/accounts',
    createdAt: new Date().toISOString()
  });

  return res.status(201).json(newAccount);
});

// Disconnect account
router.delete('/accounts/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const account = db.getSocialAccount(req.params.id);
  if (!account || account.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Account not found or access denied' });
  }

  db.deleteSocialAccount(req.params.id);
  return res.json({ success: true, message: `Disconnected ${account.handle} successfully.` });
});

// Get OAuth Authorize URLs for official platforms
router.get('/oauth/urls', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const urls = {
    meta: config.meta.appId
      ? `https://www.facebook.com/v19.0/dialog/oauth?client_id=${config.meta.appId}&redirect_uri=${encodeURIComponent(config.meta.redirectUri)}&scope=instagram_basic,instagram_content_publish,pages_show_list,pages_read_engagement`
      : null,
    youtube: config.youtube.clientId
      ? `https://accounts.google.com/o/oauth2/v2/auth?client_id=${config.youtube.clientId}&redirect_uri=${encodeURIComponent(config.youtube.redirectUri)}&response_type=code&scope=https://www.googleapis.com/auth/youtube.upload`
      : null,
    linkedin: config.linkedin.clientId
      ? `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${config.linkedin.clientId}&redirect_uri=${encodeURIComponent(config.linkedin.redirectUri)}&scope=w_member_social`
      : null,
    twitter: config.twitter.clientId
      ? `https://twitter.com/i/oauth2/authorize?response_type=code&client_id=${config.twitter.clientId}&redirect_uri=${encodeURIComponent(config.twitter.redirectUri)}&scope=tweet.read%20tweet.write%20users.read`
      : null
  };

  return res.json({ urls, serviceStatus: config.getIntegrationsStatus() });
});

export default router;

