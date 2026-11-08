import { Router, Response } from 'express';
import { AuthService } from '../auth/authService.js';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';

const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { email, password, fullName, workspaceName } = req.body;
    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Email, password, and full name are required.' });
    }
    const result = await AuthService.register(email, password, fullName, workspaceName);
    return res.status(201).json(result);
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const result = await AuthService.login(email, password);
    return res.json(result);
  } catch (err: any) {
    return res.status(401).json({ error: err.message || 'Login failed' });
  }
});

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required.' });
    }
    const result = await AuthService.requestPasswordReset(email);
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Password reset request failed' });
  }
});

router.get('/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = db.getUserById(req.user!.id);
  const workspace = db.getWorkspace(req.workspaceId!);
  if (!user || !workspace) {
    return res.status(404).json({ error: 'User or workspace not found.' });
  }
  return res.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      avatarUrl: user.avatarUrl
    },
    workspace
  });
});

export default router;

