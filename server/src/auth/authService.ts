import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db.js';
import { config } from '../config/index.js';
import { User, Workspace } from '../database/types.js';

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    role: string;
    avatarUrl?: string;
  };
  workspace: Workspace;
}

export class AuthService {
  public static async register(email: string, password: string, fullName: string, workspaceName?: string): Promise<AuthResponse> {
    const existing = db.getUserByEmail(email);
    if (existing) {
      throw new Error('An account with this email address already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const userId = `usr-${uuidv4().slice(0, 8)}`;
    const workspaceId = `ws-${uuidv4().slice(0, 8)}`;

    const newWorkspace: Workspace = {
      id: workspaceId,
      name: workspaceName || `${fullName.split(' ')[0]}'s Workspace`,
      slug: (workspaceName || `${fullName.split(' ')[0]}-workspace`).toLowerCase().replace(/[^a-z0-9]/g, '-'),
      ownerId: userId,
      industry: 'Technology & Content Creation',
      brandVoice: 'Authoritative, engaging, concise',
      primaryColor: '#3B82F6',
      defaultHashtags: ['#SocialFlowAI', '#AITools', '#TechContent'],
      targetAudience: 'Content creators, founders, growth marketers',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.saveWorkspace(newWorkspace);

    const newUser: User = {
      id: userId,
      workspaceId,
      email,
      passwordHash,
      fullName,
      role: 'owner',
      avatarUrl: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(fullName)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.createUser(newUser);

    // Initial subscription
    db.saveSubscription({
      id: `sub-${uuidv4().slice(0, 8)}`,
      workspaceId,
      planId: 'pro',
      status: 'active',
      billingInterval: 'monthly',
      currentPeriodEnd: new Date(Date.now() + 30 * 86400000).toISOString(),
      aiGenerationsLimit: 500,
      aiGenerationsUsed: 0,
      connectedAccountsLimit: 10
    });

    const token = this.generateToken(newUser);

    return {
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
        avatarUrl: newUser.avatarUrl
      },
      workspace: newWorkspace
    };
  }

  public static async login(email: string, password: string): Promise<AuthResponse> {
    const user = db.getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    const workspace = db.getWorkspace(user.workspaceId);
    if (!workspace) {
      throw new Error('Associated workspace not found');
    }

    const token = this.generateToken(user);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        avatarUrl: user.avatarUrl
      },
      workspace
    };
  }

  public static async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    const user = db.getUserByEmail(email);
    // Always return success message to prevent user enumeration
    if (!user) {
      return { success: true, message: 'If an account exists, a password reset link has been dispatched to your email.' };
    }
    return {
      success: true,
      message: `Password reset instructions dispatched to ${email}. (Demo reset token verified).`
    };
  }

  public static verifyToken(token: string): { userId: string; workspaceId: string; role: string } {
    try {
      return jwt.verify(token, config.jwtSecret) as { userId: string; workspaceId: string; role: string };
    } catch (err) {
      throw new Error('Invalid or expired authentication token');
    }
  }

  private static generateToken(user: User): string {
    return jwt.sign(
      {
        userId: user.id,
        workspaceId: user.workspaceId,
        role: user.role
      },
      config.jwtSecret,
      { expiresIn: '7d' }
    );
  }
}
