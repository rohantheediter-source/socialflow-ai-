import React, { useState } from 'react';
import {
  Lock,
  Mail,
  User as UserIcon,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Eye,
  EyeOff,
  Building2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiClient } from '../api/client';

export const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'verify_pending'>('login');
  const [email, setEmail] = useState('founder@socialflow.ai');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [workspaceName, setWorkspaceName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (mode === 'register') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
      if (confirmPassword && password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else if (mode === 'register') {
        const res = await register(email, password, fullName, workspaceName);
        if (res.emailVerificationRequired) {
          setPendingEmail(email);
          setMode('verify_pending');
          setMessage(res.message || 'Verification link sent to your email.');
        }
      } else if (mode === 'forgot') {
        const res = await ApiClient.forgotPassword({ email });
        setMessage(res.message);
      }
    } catch (err: any) {
      if (err.code === 'EMAIL_NOT_VERIFIED' || err.message?.includes('verification is required')) {
        setPendingEmail(email);
        setError('Email verification is required before signing in.');
      } else {
        setError(err.message || 'Operation failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    const targetEmail = pendingEmail || email;
    if (!targetEmail) return;

    setResending(true);
    setError(null);
    try {
      const res = await ApiClient.resendVerification({ email: targetEmail });
      setMessage(res.message || `Verification link sent to ${targetEmail}`);
    } catch (err: any) {
      setError(err.message || 'Failed to resend verification email.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080D18] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-tr from-[#477BFF]/20 via-[#9B6DFF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#26D9E8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Brand Identity Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#477BFF] via-[#9B6DFF] to-[#26D9E8] p-[2px] mx-auto shadow-[0_0_25px_rgba(71,123,255,0.4)]">
            <div className="w-full h-full bg-[#101827] rounded-[14px] flex items-center justify-center font-extrabold text-white text-xl">
              <Sparkles className="w-6 h-6 text-[#26D9E8] fill-current" />
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#F5F7FF] flex items-center justify-center gap-2">
            SocialFlow <span className="bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] text-white px-2.5 py-0.5 rounded-lg text-xs font-bold shadow-sm">AI</span>
          </h1>
          <p className="text-xs text-[#94A3B8] max-w-sm mx-auto leading-relaxed">
            {mode === 'login' && 'Sign in to access your autonomous AI social media command center.'}
            {mode === 'register' && 'Create your private tenant workspace with Supabase Auth.'}
            {mode === 'forgot' && 'Enter your email to receive a secure password reset link.'}
            {mode === 'verify_pending' && 'Email confirmation is mandatory before accessing your workspace.'}
          </p>
        </div>

        {/* Main Card Container */}
        <div className="glass-card rounded-2xl p-6 md:p-8 border border-[#1F2E47] shadow-glass-card space-y-5 bg-[#151F30]/90 backdrop-blur-xl">
          {/* Status Banners */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 font-medium flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{error}</p>
                {error.includes('Email verification is required') && (
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={resending}
                    className="mt-2 text-[11px] font-bold text-[#26D9E8] hover:underline flex items-center gap-1"
                  >
                    <RefreshCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
                    <span>{resending ? 'Resending...' : 'Click to resend verification email'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {message && (
            <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{message}</span>
            </div>
          )}

          {/* Mode: Verification Pending */}
          {mode === 'verify_pending' ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#26D9E8]/20 to-[#477BFF]/20 border border-[#26D9E8]/40 flex items-center justify-center mx-auto text-[#26D9E8]">
                <Mail className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-[#F5F7FF]">Verify Your Email</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  We have dispatched a verification link to{' '}
                  <span className="font-bold text-[#F5F7FF] font-mono">{pendingEmail || email}</span>.
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Per your security policy, email verification is mandatory before signing in.
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resending}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1B283F] hover:bg-[#1F2E47] text-[#26D9E8] font-bold text-xs border border-[#26D9E8]/30 flex items-center justify-center gap-2 transition-all"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                  <span>{resending ? 'Sending...' : 'Resend Verification Email'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setMode('login'); setError(null); setMessage(null); }}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FF] transition-colors"
                >
                  Back to Sign In
                </button>
              </div>
            </div>
          ) : (
            /* Mode: Login / Register / Forgot */
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Full Name</label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Alex Vance"
                        className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Brand / Channel Workspace Name</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={workspaceName}
                        onChange={(e) => setWorkspaceName(e.target.value)}
                        placeholder="e.g. Vance Tech Media"
                        className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] transition-all"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] transition-all"
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-[#F5F7FF]">Password</label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => { setMode('forgot'); setError(null); setMessage(null); }}
                        className="text-[11px] text-[#26D9E8] hover:underline font-semibold"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-10 py-2.5 text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3 text-[#64748B] hover:text-[#F5F7FF]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] transition-all"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 active:scale-95 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(71,123,255,0.35)] transition-all mt-5"
              >
                <span>
                  {loading
                    ? 'Processing...'
                    : mode === 'login'
                    ? 'Sign In to Workspace'
                    : mode === 'register'
                    ? 'Create Free Account'
                    : 'Dispatch Password Reset Link'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Mode Switcher */}
          {mode !== 'verify_pending' && (
            <div className="pt-3 border-t border-[#1F2E47] text-center text-xs text-[#94A3B8]">
              {mode === 'login' ? (
                <p>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('register'); setError(null); setMessage(null); }}
                    className="text-[#26D9E8] hover:underline font-bold"
                  >
                    Sign up now
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setError(null); setMessage(null); }}
                    className="text-[#26D9E8] hover:underline font-bold"
                  >
                    Back to Sign In
                  </button>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Security & Isolation Footnote */}
        <div className="text-center text-xs text-[#94A3B8] space-y-1.5">
          <p className="font-mono text-[11px] text-[#64748B]">
            Demo: <span className="text-[#26D9E8]">founder@socialflow.ai</span> / <span className="text-[#26D9E8]">password123</span>
          </p>
          <div className="flex items-center justify-center gap-2 text-[11px] text-[#64748B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#26D9E8]" />
            <span>Supabase Auth & PostgreSQL Row-Level Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};
