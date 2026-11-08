import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';

const router = Router();

const PLANS = [
  {
    id: 'starter',
    name: 'Starter Creator',
    priceMonthly: 29,
    priceYearly: 290,
    features: [
      'Up to 3 Connected Social Accounts',
      '50 Autonomous AI Generations/month',
      'Remotion 720p Video Exports',
      'Standard AI Story & Script Generator',
      'Weekly Analytics Reports'
    ],
    accountLimit: 3,
    generationLimit: 50
  },
  {
    id: 'pro',
    name: 'Growth Pro',
    priceMonthly: 79,
    priceYearly: 790,
    popular: true,
    features: [
      'Up to 10 Connected Social Accounts',
      '500 Autonomous AI Generations/month',
      'Full 10-Agent Swarm Orchestrator',
      'Remotion 1080p 60fps Animation Studio',
      'Neural Voiceovers (ElevenLabs integration)',
      'Automated FFmpeg Video Editor & Resize',
      'Real-Time Algorithmic Scheduling & Diagnostics'
    ],
    accountLimit: 10,
    generationLimit: 500
  },
  {
    id: 'agency',
    name: 'Agency Scale',
    priceMonthly: 199,
    priceYearly: 1990,
    features: [
      'Unlimited Social Accounts & Workspaces',
      'Unlimited Autonomous Swarm Generations',
      'Dedicated BullMQ Background Worker Queue',
      'Remotion 4K Ultra Animation Engine',
      'Custom Brand Voice & Character Tuning',
      'Multi-seat Team Approvals & RLS Security',
      '24/7 Priority API Gateway SLA'
    ],
    accountLimit: 100,
    generationLimit: 10000
  }
];

router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  let subscription = db.getSubscription(req.workspaceId!);
  if (!subscription) {
    subscription = {
      id: `sub-${Date.now()}`,
      workspaceId: req.workspaceId!,
      planId: 'pro',
      status: 'active',
      billingInterval: 'monthly',
      currentPeriodEnd: new Date(Date.now() + 24 * 86400000).toISOString(),
      aiGenerationsLimit: 500,
      aiGenerationsUsed: 84,
      connectedAccountsLimit: 10
    };
    db.saveSubscription(subscription);
  }

  const currentPlan = PLANS.find(p => p.id === subscription!.planId) || PLANS[1];

  return res.json({
    subscription,
    currentPlan,
    availablePlans: PLANS,
    usage: {
      aiGenerations: {
        used: subscription.aiGenerationsUsed,
        limit: subscription.aiGenerationsLimit,
        percent: Math.min(100, Math.round((subscription.aiGenerationsUsed / subscription.aiGenerationsLimit) * 100))
      },
      accounts: {
        used: db.getSocialAccounts(req.workspaceId!).length,
        limit: subscription.connectedAccountsLimit
      }
    }
  });
});

router.post('/upgrade', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const { planId, billingInterval } = req.body;
  const targetPlan = PLANS.find(p => p.id === planId);
  if (!targetPlan) {
    return res.status(400).json({ error: 'Invalid plan selected' });
  }

  let subscription = db.getSubscription(req.workspaceId!);
  if (!subscription) {
    subscription = {
      id: `sub-${Date.now()}`,
      workspaceId: req.workspaceId!,
      planId: planId as any,
      status: 'active',
      billingInterval: billingInterval || 'monthly',
      currentPeriodEnd: new Date(Date.now() + 30 * 86400000).toISOString(),
      aiGenerationsLimit: targetPlan.generationLimit,
      aiGenerationsUsed: 0,
      connectedAccountsLimit: targetPlan.accountLimit
    };
  } else {
    subscription.planId = planId as any;
    subscription.billingInterval = billingInterval || subscription.billingInterval;
    subscription.aiGenerationsLimit = targetPlan.generationLimit;
    subscription.connectedAccountsLimit = targetPlan.accountLimit;
  }

  db.saveSubscription(subscription);

  db.addNotification({
    id: `notif-${Date.now()}`,
    workspaceId: req.workspaceId!,
    title: 'Plan Updated',
    message: `Your workspace subscription has been upgraded to ${targetPlan.name}.`,
    type: 'success',
    isRead: false,
    link: '/billing',
    createdAt: new Date().toISOString()
  });

  return res.json({ success: true, message: `Upgraded to ${targetPlan.name}`, subscription });
});

export default router;

