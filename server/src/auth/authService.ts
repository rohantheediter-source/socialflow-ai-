import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db.js';
import { config } from '../config/index.js';
import { User, Workspace } from '../database/types.js';
import { supabase } from '../database/supabaseClient.js';

export interface AuthResponse {
  token: string;
  supabaseToken?: string;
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

    let supabaseUserId: string | null = null;
    let supabaseToken: string | undefined = undefined;

    // Call official Supabase Auth if connected
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              workspace_name: workspaceName || `${fullName.split(' ')[0]}'s Workspace`
            }
          }
        });

        if (error) {
          console.warn('Supabase Auth signUp note:', error.message);
        } else if (data.user) {
          supabaseUserId = data.user.id;
          supabaseToken = data.session?.access_token;
        }
      } catch (sbErr: any) {
        console.warn('Supabase Auth signUp error caught:', sbErr.message);
      }
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const userId = supabaseUserId || `usr-${uuidv4().slice(0, 8)}`;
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
      supabaseToken,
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
    let supabaseSessionToken: string | undefined = undefined;

    // Supabase Auth verification
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (!error && data.session) {
          supabaseSessionToken = data.session.access_token;
        }
      } catch (sbErr: any) {
        console.warn('Supabase Auth signIn note:', sbErr.message);
      }
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      // If user exists in Supabase but not in local DB cache, create local cache entry
      if (supabaseSessionToken) {
        const userId = `usr-${uuidv4().slice(0, 8)}`;
        const workspaceId = `ws-${uuidv4().slice(0, 8)}`;
        const newWorkspace: Workspace = {
          id: workspaceId,
          name: `${email.split('@')[0]}'s Workspace`,
          slug: `${email.split('@')[0]}-workspace`.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          ownerId: userId,
          industry: 'Technology',
          brandVoice: 'Authoritative, engaging, concise',
          primaryColor: '#3B82F6',
          defaultHashtags: ['#SocialFlowAI', '#AITools'],
          targetAudience: 'Creators, Founders',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        db.saveWorkspace(newWorkspace);

        const newUser: User = {
          id: userId,
          workspaceId,
          email,
          passwordHash: await bcrypt.hash(password, 10),
          fullName: email.split('@')[0],
          role: 'owner',
          avatarUrl: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(email)}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        db.createUser(newUser);

        const token = this.generateToken(newUser);
        return {
          token,
          supabaseToken: supabaseSessionToken,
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
      throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch && !supabaseSessionToken) {
      throw new Error('Invalid email or password');
    }

    const workspace = db.getWorkspace(user.workspaceId);
    if (!workspace) {
      throw new Error('Associated workspace not found');
    }

    const token = this.generateToken(user);

    return {
      token,
      supabaseToken: supabaseSessionToken,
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
    if (supabase) {
      try {
        await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${config.clientUrl}/auth/reset-password`
        });
      } catch (err: any) {
        console.warn('Supabase reset password note:', err.message);
      }
    }

    return {
      success: true,
      message: `If an account exists for ${email}, password reset instructions have been dispatched.`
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
