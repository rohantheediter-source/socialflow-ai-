import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db.js';
import { config } from '../config/index.js';
import { User, Workspace } from '../database/types.js';
import { supabase } from '../database/supabaseClient.js';
import { supabaseService } from '../database/supabaseService.js';

export interface AuthResponse {
  token?: string;
  supabaseToken?: string;
  emailVerificationRequired?: boolean;
  message?: string;
  user?: {
    id: string;
    email: string;
    fullName: string;
    role: string;
    avatarUrl?: string;
    emailVerified?: boolean;
  };
  workspace?: Workspace;
}

export class AuthService {
  public static async register(
    email: string,
    password: string,
    fullName: string,
    workspaceName?: string
  ): Promise<AuthResponse> {
    const existing = db.getUserByEmail(email);
    if (existing) {
      throw new Error('An account with this email address already exists');
    }

    let supabaseUserId: string | null = null;
    let supabaseToken: string | undefined = undefined;
    let emailConfirmed = false;

    // 1. Register with official Supabase Auth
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
          console.warn('Supabase Auth signUp notice:', error.message);
          // If Supabase reports user already exists
          if (error.message.toLowerCase().includes('already registered')) {
            throw new Error('An account with this email address already exists in Supabase');
          }
        } else if (data.user) {
          supabaseUserId = data.user.id;
          supabaseToken = data.session?.access_token;
          emailConfirmed = Boolean(data.user.email_confirmed_at || data.session);
        }
      } catch (sbErr: any) {
        if (sbErr.message && sbErr.message.includes('already exists')) {
          throw sbErr;
        }
        console.warn('Supabase Auth signUp exception caught:', sbErr.message);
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
      primaryColor: '#477BFF',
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
      emailVerified: emailConfirmed,
      supabaseUserId: supabaseUserId || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.createUser(newUser);

    // Initial default subscription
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

    // Auto-sync profile to Supabase
    await supabaseService.saveProfile(newUser);

    // If email is not yet confirmed (mandatory email verification rule)
    if (!emailConfirmed) {
      return {
        emailVerificationRequired: true,
        message: 'Account created! Verification link dispatched to your email. Please verify your email before logging in.',
        user: {
          id: newUser.id,
          email: newUser.email,
          fullName: newUser.fullName,
          role: newUser.role,
          avatarUrl: newUser.avatarUrl,
          emailVerified: false
        },
        workspace: newWorkspace
      };
    }

    const token = this.generateToken(newUser);
    return {
      token,
      supabaseToken,
      emailVerificationRequired: false,
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
        avatarUrl: newUser.avatarUrl,
        emailVerified: true
      },
      workspace: newWorkspace
    };
  }

  public static async login(email: string, password: string): Promise<AuthResponse> {
    let supabaseSessionToken: string | undefined = undefined;
    let supabaseUser: any = null;

    // 1. Supabase Auth verification
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes('email not confirmed')) {
            const err = new Error('Email verification is required. Please check your inbox and verify your email before logging in.');
            (err as any).code = 'EMAIL_NOT_VERIFIED';
            throw err;
          }
        } else if (data.session) {
          supabaseSessionToken = data.session.access_token;
          supabaseUser = data.user;
        }
      } catch (sbErr: any) {
        if (sbErr.code === 'EMAIL_NOT_VERIFIED') {
          throw sbErr;
        }
        console.warn('Supabase Auth signIn note:', sbErr.message);
      }
    }

    const user = db.getUserByEmail(email);

    if (!user) {
      if (supabaseSessionToken && supabaseUser) {
        // Hydrate from Supabase user
        const userId = supabaseUser.id;
        const workspaceId = `ws-${uuidv4().slice(0, 8)}`;
        const newWorkspace: Workspace = {
          id: workspaceId,
          name: `${email.split('@')[0]}'s Workspace`,
          slug: `${email.split('@')[0]}-workspace`.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          ownerId: userId,
          industry: 'Technology',
          brandVoice: 'Authoritative, engaging, concise',
          primaryColor: '#477BFF',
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
          fullName: supabaseUser.user_metadata?.full_name || email.split('@')[0],
          role: 'owner',
          avatarUrl: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(email)}`,
          emailVerified: Boolean(supabaseUser.email_confirmed_at),
          supabaseUserId: userId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        db.createUser(newUser);

        if (!newUser.emailVerified) {
          const err = new Error('Email verification is required. Please check your inbox and click the verification link before logging in.');
          (err as any).code = 'EMAIL_NOT_VERIFIED';
          throw err;
        }

        const token = this.generateToken(newUser);
        return {
          token,
          supabaseToken: supabaseSessionToken,
          user: {
            id: newUser.id,
            email: newUser.email,
            fullName: newUser.fullName,
            role: newUser.role,
            avatarUrl: newUser.avatarUrl,
            emailVerified: true
          },
          workspace: newWorkspace
        };
      }
      throw new Error('Invalid email or password');
    }

    // Verify Password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch && !supabaseSessionToken) {
      throw new Error('Invalid email or password');
    }

    // Enforce email verification (if marked false and not demo user)
    if (user.emailVerified === false && user.email !== 'founder@socialflow.ai') {
      const err = new Error('Email verification is required. Please check your inbox and click the verification link before logging in.');
      (err as any).code = 'EMAIL_NOT_VERIFIED';
      throw err;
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
        avatarUrl: user.avatarUrl,
        emailVerified: user.emailVerified ?? true
      },
      workspace
    };
  }

  public static async resendVerification(email: string): Promise<{ success: boolean; message: string }> {
    if (!email) {
      throw new Error('Email address is required');
    }

    if (supabase) {
      try {
        const { error } = await supabase.auth.resend({
          type: 'signup',
          email: email.trim()
        });

        if (error) {
          console.warn('Supabase resend note:', error.message);
        }
      } catch (err: any) {
        console.warn('Supabase resend exception:', err.message);
      }
    }

    return {
      success: true,
      message: `A fresh verification link has been dispatched to ${email}. Please check your inbox and spam folder.`
    };
  }

  public static async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    if (!email) {
      throw new Error('Email is required');
    }

    if (supabase) {
      try {
        await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${config.clientUrl}/#reset-password`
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

  public static async changePassword(
    userId: string,
    currentPass: string,
    newPass: string
  ): Promise<{ success: boolean; message: string }> {
    const user = db.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const isMatch = await bcrypt.compare(currentPass, user.passwordHash);
    if (!isMatch) {
      throw new Error('Current password is incorrect');
    }

    if (newPass.length < 6) {
      throw new Error('New password must be at least 6 characters');
    }

    const salt = await bcrypt.genSalt(10);
    user.passwordHash = await bcrypt.hash(newPass, salt);
    user.updatedAt = new Date().toISOString();
    db.updateUser(user);

    return { success: true, message: 'Password updated successfully' };
  }

  public static async updateProfile(
    userId: string,
    fullName: string,
    avatarUrl?: string
  ): Promise<User> {
    const user = db.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (fullName) user.fullName = fullName.trim();
    if (avatarUrl) user.avatarUrl = avatarUrl.trim();
    user.updatedAt = new Date().toISOString();

    db.updateUser(user);
    await supabaseService.saveProfile(user);

    return user;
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
