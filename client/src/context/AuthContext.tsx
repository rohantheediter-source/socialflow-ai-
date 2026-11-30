import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Workspace } from '../types';
import { ApiClient } from '../api/client';
import { supabase } from '../lib/supabase';

interface RegisterResult {
  emailVerificationRequired?: boolean;
  message?: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  workspace: Workspace | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, name: string, wsName?: string) => Promise<RegisterResult>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  updateUserProfile: (fullName: string, avatarUrl?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshProfile = async () => {
    try {
      const data = await ApiClient.getMe();
      setUser(data.user);
      setWorkspace(data.workspace);
    } catch (err) {
      console.warn('Auth session expired or unauthenticated:', err);
      localStorage.removeItem('socialflow_token');
      localStorage.removeItem('supabase_token');
      setUser(null);
      setWorkspace(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();

    // Supabase Auth listener
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        localStorage.setItem('supabase_token', session.access_token);
      } else if (event === 'SIGNED_OUT') {
        localStorage.removeItem('supabase_token');
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, pass: string) => {
    const res = await ApiClient.login({ email, password: pass });
    localStorage.setItem('socialflow_token', res.token);
    if (res.supabaseToken) {
      localStorage.setItem('supabase_token', res.supabaseToken);
    }
    setUser(res.user);
    setWorkspace(res.workspace);
  };

  const register = async (email: string, pass: string, name: string, wsName?: string): Promise<RegisterResult> => {
    const res = await ApiClient.register({ email, password: pass, fullName: name, workspaceName: wsName });

    if (res.emailVerificationRequired) {
      return {
        emailVerificationRequired: true,
        message: res.message || 'Verification link sent to your email. Please verify your email before logging in.',
        email
      };
    }

    if (res.token) {
      localStorage.setItem('socialflow_token', res.token);
      if (res.supabaseToken) {
        localStorage.setItem('supabase_token', res.supabaseToken);
      }
      setUser(res.user);
      setWorkspace(res.workspace);
    }

    return { emailVerificationRequired: false };
  };

  const updateUserProfile = async (fullName: string, avatarUrl?: string) => {
    const res = await ApiClient.updateProfile({ fullName, avatarUrl });
    if (res.user) {
      setUser((prev) => (prev ? { ...prev, ...res.user } : res.user));
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      // Ignore
    }
    localStorage.removeItem('socialflow_token');
    localStorage.removeItem('supabase_token');
    setUser(null);
    setWorkspace(null);
  };

  return (
    <AuthContext.Provider value={{ user, workspace, loading, login, register, logout, refreshProfile, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
