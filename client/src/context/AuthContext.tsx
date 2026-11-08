import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Workspace } from '../types';
import { ApiClient } from '../api/client';

interface AuthContextType {
  user: User | null;
  workspace: Workspace | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, name: string, wsName?: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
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
      // Auto login to default demo workspace in dev mode if empty
      localStorage.removeItem('socialflow_token');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, []);

  const login = async (email: string, pass: string) => {
    const res = await ApiClient.login({ email, password: pass });
    localStorage.setItem('socialflow_token', res.token);
    setUser(res.user);
    setWorkspace(res.workspace);
  };

  const register = async (email: string, pass: string, name: string, wsName?: string) => {
    const res = await ApiClient.register({ email, password: pass, fullName: name, workspaceName: wsName });
    localStorage.setItem('socialflow_token', res.token);
    setUser(res.user);
    setWorkspace(res.workspace);
  };

  const logout = () => {
    localStorage.removeItem('socialflow_token');
    setUser(null);
    setWorkspace(null);
  };

  return (
    <AuthContext.Provider value={{ user, workspace, loading, login, register, logout, refreshProfile }}>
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
