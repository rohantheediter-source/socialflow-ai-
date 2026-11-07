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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              App Settings
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Preferences
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Manage your personal profile, notification alerts, and optional custom AI keys.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] animate-in fade-in">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      {/* Demo Mode vs Live Account Toggle Banner */}
      <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#00F59B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#00F59B] border border-black" />
            <h3 className="text-sm font-black uppercase tracking-wider text-white">Preview Demo Data Mode</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed max-w-xl font-medium">
            Turn this on to preview realistic analytics charts and pre-filled comments. Turn off whenever you want to work with fresh, clean accounts.
          </p>
        </div>

        <button
          onClick={toggleDemoMode}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border-2 transition shrink-0 cursor-pointer ${
            isDemoMode
              ? 'bg-[#00F59B] text-slate-950 border-black shadow-[3px_3px_0px_#ffffff]'
              : 'bg-slate-800 text-slate-200 border-white/20 hover:border-white/40'
          }`}
        >
          {isDemoMode ? '✓ Demo Mode Active' : 'Switch to Demo Mode'}
        </button>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b-2 border-white/10">
            <User className="w-4 h-4 text-[#00F59B] stroke-[2.5]" />
            <h3 className="text-sm font-black uppercase text-white">Your Profile</h3>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-black shadow-[2px_2px_0px_#fff]"
            />
            <div>
              <p className="text-sm font-black text-white">{user.name}</p>
              <p className="text-xs text-slate-400 font-mono">{user.email}</p>
              <span className="inline-block mt-1 text-[10px] font-black px-2 py-0.5 rounded-md bg-[#00F59B] text-slate-950 uppercase border border-black">
                {user.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
              Short Bio or Title
            </label>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
              Timezone (For Scheduling Posts)
            </label>
            <input
              type="text"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
            />
          </div>
        </div>

        {/* AI & Environment Integration Keys */}
        <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b-2 border-white/10">
            <Key className="w-4 h-4 text-sky-400 stroke-[2.5]" />
            <h3 className="text-sm font-black uppercase text-white">Custom AI API Keys (Optional)</h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            SocialPilot AI includes built-in AI generators. If you want to use your personal Google Gemini or OpenAI accounts directly, enter your keys below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Google Gemini API Key
              </label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                OpenAI API Key
              </label>
              <input
                type="password"
                placeholder="sk-proj-..."
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
              />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b-2 border-white/10">
            <Bell className="w-4 h-4 text-purple-400 stroke-[2.5]" />
            <h3 className="text-sm font-black uppercase text-white">Notification Alerts</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border-2 border-white/10 cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Publishing Failure Alerts</span>
                <span className="text-xs text-slate-400">
                  Alert me immediately if a post fails to publish
                </span>
              </div>
              <input
                type="checkbox"
                checked={publishingFailures}
                onChange={(e) => setPublishingFailures(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border-2 border-white/10 cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Viral Post Alerts (200%+ Spike)</span>
                <span className="text-xs text-slate-400">
                  Notify me when a post gets unusual traffic so I can reply to comments
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border-2 border-white/10 cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">Monday Morning Summary</span>
                <span className="text-xs text-slate-400">
                  Plain-English growth recap sent every Monday at 8:00 AM
                </span>
              </div>
              <input
                type="checkbox"
                checked={weeklyGrowthBriefing}
                onChange={(e) => setWeeklyGrowthBriefing(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
              />
            </label>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
          >
            <Save className="w-4 h-4 stroke-[2.5]" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}

