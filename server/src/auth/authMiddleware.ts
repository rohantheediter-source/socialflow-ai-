import { Request, Response, NextFunction } from 'express';
import { AuthService } from './authService.js';
import { db } from '../database/db.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    workspaceId: string;
    role: string;
  };
  workspaceId?: string;
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // Only allow fallback if explicit dev bypass header is provided
    if (req.headers['x-dev-bypass'] === 'true') {
      const defaultWorkspace = db.getWorkspaces()[0];
      const defaultUser = db.getUsers()[0];
      if (defaultWorkspace && defaultUser) {
        req.user = {
          id: defaultUser.id,
          workspaceId: defaultWorkspace.id,
          role: defaultUser.role
        };
        req.workspaceId = defaultWorkspace.id;
        return next();
      }
    }
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = AuthService.verifyToken(token);
    req.user = {
      id: payload.userId,
      workspaceId: payload.workspaceId,
      role: payload.role
    };
    req.workspaceId = payload.workspaceId;
    next();
  } catch (err: any) {
    if (req.headers['x-dev-bypass'] === 'true') {
      const defaultWorkspace = db.getWorkspaces()[0];
      const defaultUser = db.getUsers()[0];
      if (defaultWorkspace && defaultUser) {
        req.user = {
          id: defaultUser.id,
          workspaceId: defaultWorkspace.id,
          role: defaultUser.role
        };
        req.workspaceId = defaultWorkspace.id;
        return next();
      }
    }
    return res.status(401).json({ error: err.message || 'Invalid or expired token' });
  }
}
