import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { AutonomousOrchestrator } from '../agents/orchestrator.js';

const router = Router();

// Get list of previous agent executions
router.get('/executions', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const executions = db.getAgentExecutions(req.workspaceId!);
  return res.json({ executions });
});

// Get single execution with full step logs & artifacts
router.get('/executions/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const execution = db.getAgentExecution(req.params.id);
  if (!execution || execution.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Execution not found' });
  }
  return res.json(execution);
});

// Dispatch the Central Autonomous Orchestrator!
router.post('/dispatch', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { command, requireApproval } = req.body;
    if (!command) {
      return res.status(400).json({ error: 'Command instruction is required (e.g. "Create and publish today\'s Instagram animation")' });
    }

    // Launch orchestrator
    const execution = await AutonomousOrchestrator.executeWorkflow(
      req.workspaceId!,
      command,
      requireApproval !== undefined ? Boolean(requireApproval) : true
    );

    return res.status(202).json({
      success: true,
      message: 'Autonomous workflow executed through the 10-agent core.',
      execution
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Orchestration execution failed' });
  }
});

export default router;

