'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('alex.rivera@socialpilot.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 600);
  };

  const fillQuickDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demopassword123');
  };

  return (
    <div className="min-h-screen bg-[#090D16] flex flex-col justify-center items-center p-4 selection:bg-[#00F59B]/20 selection:text-[#00F59B]">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-xl shadow-[0_0_20px_rgba(0,245,155,0.4)] group-hover:scale-105 transition">
              S
            </div>
            <div className="flex items-center gap-1.5 text-left">
              <span className="font-extrabold text-white text-xl tracking-tight">SocialPilot</span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
                AI
              </span>
            </div>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Sign In to Social Command
          </h2>
          <p className="text-xs text-slate-400">
            Access multi-platform accounts, growth diagnostics, and AI publishing pipelines.
          </p>
        </div>

        {/* Quick Demo Fill Buttons */}
        <div className="p-4 rounded-2xl bg-slate-900 border-2 border-white/15 shadow-[3px_3px_0px_#38BDF8] space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-300">
            <span className="font-black text-white uppercase flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#00F59B]" />
              Quick Demo 1-Click Login:
            </span>
            <span className="text-[10px] text-[#00F59B] font-mono font-bold bg-[#00F59B]/15 px-2 py-0.5 rounded border border-[#00F59B]/30">No signup needed</span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => fillQuickDemo('alex.rivera@socialpilot.ai')}
              className="px-2 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-black uppercase border-2 border-white/15 shadow-[2px_2px_0px_#00F59B] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition text-center"
            >
              Owner
            </button>
            <button
              type="button"
              onClick={() => fillQuickDemo('elena.r@techvanguard.ai')}
              className="px-2 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-black uppercase border-2 border-white/15 shadow-[2px_2px_0px_#38BDF8] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition text-center"
            >
              Creator
            </button>
            <button
              type="button"
              onClick={() => fillQuickDemo('marcus.v@techvanguard.ai')}
              className="px-2 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-black uppercase border-2 border-white/15 shadow-[2px_2px_0px_#A855F7] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition text-center"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Form Card */}
        <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-black text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="/auth/reset-password"
                  className="text-xs font-bold text-[#00F59B] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{isLoading ? 'Signing In...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

          <div className="pt-3 border-t-2 border-white/10 text-center text-xs font-medium text-slate-400">
            Don't have a workspace yet?{' '}
            <Link href="/auth/register" className="font-black text-[#00F59B] hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

