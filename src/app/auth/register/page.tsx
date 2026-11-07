'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  User,
  Building,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workspaceName, setWorkspaceName] = useState('');
  const [industry, setIndustry] = useState('B2B SaaS & Tech');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#090D16] flex flex-col justify-center items-center p-4 selection:bg-[#00F59B]/20 selection:text-[#00F59B]">
      <div className="w-full max-w-md space-y-6">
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
            Create Your Growth Command Center
          </h2>
          <p className="text-xs text-slate-400">
            Join 5,000+ creators and agencies scaling multi-platform distribution.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] space-y-5">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                Your Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                  placeholder="Alex Rivera"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                Brand or Agency Name
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                  placeholder="Acme Growth Studio"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                Primary Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full text-xs font-bold rounded-xl bg-slate-950 border-2 border-white/15 px-3.5 py-3 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              >
                <option value="B2B SaaS & Tech">B2B SaaS & Tech</option>
                <option value="Creator Economy & Media">Creator Economy & Media</option>
                <option value="E-Commerce & DTC">E-Commerce & DTC</option>
                <option value="Agency & Consulting">Agency & Consulting</option>
                <option value="Personal Brand & Coaching">Personal Brand & Coaching</option>
              </select>
            </div>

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
                  placeholder="alex@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                  placeholder="Minimum 8 characters"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{isLoading ? 'Creating Workspace...' : 'Start 14-Day Free Pro Trial'}</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

          <div className="pt-3 border-t border-white/[0.08] text-center text-xs text-slate-400">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-bold text-[#00F59B] hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

