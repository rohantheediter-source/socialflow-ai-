'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import {
  Settings,
  User,
  Key,
  Bell,
  ShieldCheck,
  Check,
  Save,
  Globe,
  Sliders,
  Sparkles,
  Lock,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SettingsPage() {
  const { user, updateUserProfile, isDemoMode, toggleDemoMode } = useSocialPilotStore();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio || '');
  const [timezone, setTimezone] = useState(user.timezone);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Custom API keys state
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');

  // Notification toggles
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [publishingFailures, setPublishingFailures] = useState(true);
  const [weeklyGrowthBriefing, setWeeklyGrowthBriefing] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      bio,
      timezone,
    });
    setSavedSuccess(true);
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#00F59B', '#10B981'],
      });
    } catch {
      // fallback
    }
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Account & Integration Settings
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure profile credentials, environment API keys, and notification triggers.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      {/* Demo Mode vs Live Account Toggle Banner */}
      <div className="p-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F59B] animate-pulse" />
            <h3 className="text-sm font-bold text-white">Demo Data Simulation Mode</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
            When enabled, SocialPilot AI populates the dashboard with realistic cross-network follower growth, retention curves, and sample inbox threads for testing. Toggle off to connect fresh production accounts.
          </p>
        </div>

        <button
          onClick={toggleDemoMode}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
            isDemoMode
              ? 'bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.25)]'
              : 'bg-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          {isDemoMode ? 'Demo Mode Active' : 'Enable Demo Mode'}
        </button>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
            <User className="w-4 h-4 text-[#00F59B]" />
            <h3 className="text-sm font-bold text-white">User Profile</h3>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#00F59B]/40"
            />
            <div>
              <p className="text-xs font-bold text-white">{user.name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
              <span className="inline-block mt-1 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-[#00F59B] uppercase font-bold">
                {user.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Bio & Focus
            </label>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Timezone (For Content Calendar Scheduling)
            </label>
            <input
              type="text"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
            />
          </div>
        </div>

        {/* AI & Environment Integration Keys */}
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
            <Key className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">AI Provider Keys (Optional Override)</h3>
          </div>

          <p className="text-xs text-slate-400">
            By default, SocialPilot AI operates with built-in heuristic synthesis engines. If you supply custom API credentials via <code>.env.local</code> or below, direct Gemini 1.5 Flash or OpenAI GPT-4o calls are routed automatically.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Gemini API Key
              </label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                OpenAI API Key
              </label>
              <input
                type="password"
                placeholder="sk-proj-..."
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
            <Bell className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white">Notification Triggers</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/[0.04] cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Publishing Failure Alerts</span>
                <span className="text-[11px] text-slate-400">
                  Immediate notification if an API token expires or aspect ratio is rejected
                </span>
              </div>
              <input
                type="checkbox"
                checked={publishingFailures}
                onChange={(e) => setPublishingFailures(e.target.checked)}
                className="rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/[0.04] cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Engagement Spike Alerts (200%+ outliers)</span>
                <span className="text-[11px] text-slate-400">
                  Real-time alerts when a post goes viral so you can engage commenters quickly
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/[0.04] cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Weekly AI Growth Executive Briefing</span>
                <span className="text-[11px] text-slate-400">
                  Synthesized audit delivered every Monday at 8:00 AM EST
                </span>
              </div>
              <input
                type="checkbox"
                checked={weeklyGrowthBriefing}
                onChange={(e) => setWeeklyGrowthBriefing(e.target.checked)}
                className="rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Account Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}

