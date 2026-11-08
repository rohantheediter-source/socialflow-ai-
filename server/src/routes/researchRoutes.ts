import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { tavilyService } from '../services/tavily.js';
import { ResearchTopic } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.get('/topics', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const topics = db.getResearchTopics(req.workspaceId!);
  return res.json({ topics });
});

router.post('/discover', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { query, category } = req.body;
    const workspace = db.getWorkspace(req.workspaceId!);
    const targetQuery = query || 'Autonomous AI Workflows & Social Media Trends';
    const targetCategory = category || workspace?.industry || 'Technology';

    const result = await tavilyService.researchTrending(targetQuery, targetCategory);

    const savedTopics: ResearchTopic[] = [];
    for (const t of result.topics) {
      const topicRecord: ResearchTopic = {
        id: `res-${uuidv4().slice(0, 8)}`,
        workspaceId: req.workspaceId!,
        topic: t.topic || targetQuery,
        category: t.category || targetCategory,
        trendScore: t.trendScore || 90,
        audienceInterest: t.audienceInterest || 'Active discussion across tech communities',
        opportunityAngle: t.opportunityAngle || 'Short animated explainer highlighting workflow automation',
        suggestedPlatforms: t.suggestedPlatforms || ['instagram', 'youtube', 'x'],
        competitorInsights: t.competitorInsights,
        generatedHook: t.generatedHook,
        createdAt: new Date().toISOString()
      };
      db.addResearchTopic(topicRecord);
      savedTopics.push(topicRecord);
    }

    return res.json({
      topics: savedTopics,
      sources: result.sources,
      competitorGaps: result.competitorGaps,
      disclaimer: 'Search trends reflect current audience velocity. Algorithmic distribution depends on retention and engagement quality; viral reach is never guaranteed.'
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Research discovery failed' });
  }
});

export default router;

