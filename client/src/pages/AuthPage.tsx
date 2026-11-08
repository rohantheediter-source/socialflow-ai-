import React, { useState } from 'react';
import { Bot, Lock, Mail, User as UserIcon, ArrowRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiClient } from '../api/client';

export const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('founder@socialflow.ai');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('Alex Vance');
  const [workspaceName, setWorkspaceName] = useState('SocialFlow Global Studio');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else if (mode === 'register') {
        await register(email, password, fullName, workspaceName);
      } else if (mode === 'forgot') {
        const res = await ApiClient.forgotPassword({ email });
        setMessage(res.message);
      }
    } catch (err: any) {
      setError(err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] flex flex-col justify-center items-center p-4 selection:bg-[#00F59B] selection:text-black">
      <div className="w-full max-w-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#00F59B] border-2 border-black flex items-center justify-center font-black text-black text-xl mx-auto shadow-[3px_3px_0px_#FFFFFF]">
            SF
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-1.5">
            SocialFlow <span className="bg-[#00F59B] text-black px-1.5 rounded text-sm border border-black shadow-[1px_1px_0px_#FFF]">AI</span>
          </h1>
          <p className="text-xs text-slate-400 font-semibold">
            {mode === 'login' && 'Sign in to access your autonomous AI social manager.'}
            {mode === 'register' && 'Create your private workspace and AI orchestrator.'}
            {mode === 'forgot' && 'Reset your password to regain workspace access.'}
          </p>
        </div>

        {/* Brutalist Card */}
        <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-6 shadow-[6px_6px_0px_#00F59B] space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[#F43F5E]/15 border-2 border-[#F43F5E]/40 text-xs text-[#F43F5E] font-extrabold">
              {error}
            </div>
          )}

          {message && (
            <div className="p-3 rounded-xl bg-[#00F59B]/15 border-2 border-[#00F59B]/40 text-xs text-[#00F59B] font-extrabold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-black text-white mb-1">Your Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Vance"
                      className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl pl-9 pr-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-[#00F59B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-white mb-1">Brand / Channel Name</label>
                  <input
                    type="text"
                    required
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="e.g. My Media Studio"
                    className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl px-3.5 py-2 text-xs text-white font-semibold focus:outline-none focus:border-[#00F59B]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-black text-white mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl pl-9 pr-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-[#00F59B]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-black text-white">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-[#38BDF8] hover:underline font-bold"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl pl-9 pr-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-[#00F59B]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center justify-center gap-2 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all mt-5"
            >
              <span>
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In to Workspace'
                  : mode === 'register'
                  ? 'Create Free Account'
                  : 'Send Reset Link'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle Modes */}
          <div className="pt-3 border-t-2 border-[#1E293B] text-center text-xs text-slate-400 font-semibold">
            {mode === 'login' ? (
              <p>
                New here?{' '}
                <button
                  onClick={() => setMode('register')}
                  className="text-[#00F59B] hover:underline font-extrabold"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-[#00F59B] hover:underline font-extrabold"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Demo Credentials Notice */}
        <div className="text-center text-xs text-slate-400 space-y-1">
          <p className="font-bold">
            Demo pre-filled: <code className="text-[#00F59B] bg-[#0F172A] px-1.5 py-0.5 rounded border border-[#1E293B]">founder@socialflow.ai / password123</code>
          </p>
          <p className="flex items-center justify-center gap-1 text-[11px] text-slate-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00F59B]" />
            Powered by Supabase Auth with Row-Level Security
          </p>
        </div>
      </div>
    </div>
  );
};
