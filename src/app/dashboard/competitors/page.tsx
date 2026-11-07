'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { PlatformBadge } from '@/components/PlatformBadge';
import { Platform } from '@/types';
import {
  Users,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Plus,
  Trash2,
  ExternalLink,
  Target,
  BarChart3,
  Layers,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function CompetitorsPage() {
  const { competitors, addCompetitor, removeCompetitor, workspace } = useSocialPilotStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [compName, setCompName] = useState('');
  const [compHandle, setCompHandle] = useState('');
  const [compPlatform, setCompPlatform] = useState<Platform>('linkedin');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (compName.trim() && compHandle.trim()) {
      addCompetitor(compName.trim(), compHandle.trim(), compPlatform);
      setCompName('');
      setCompHandle('');
      setIsAddModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Competitor Benchmark Radar
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Public Signals
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Analyze publicly accessible competitor cadences, engagement benchmarks, and content theme opportunities.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Track New Competitor</span>
        </button>
      </div>

      {/* Ethical Compliance Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#00F59B] shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300">
          <span className="font-semibold text-white block mb-0.5">
            Ethical Intelligence Standard
          </span>
          SocialPilot AI strictly processes publicly indexed metrics, published post timestamps, and public follower figures. We strictly comply with platform developer policies and never access private accounts, unauthorized cookies, or private analytics.
        </div>
      </div>

      {/* Competitors Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {competitors.map((comp) => (
          <div
            key={comp.id}
            className="p-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] hover:border-[#00F59B]/30 transition space-y-4 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <img
                    src={comp.avatar}
                    alt={comp.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{comp.name}</h4>
                    <p className="text-[11px] text-slate-400">{comp.handle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <PlatformBadge platform={comp.platform} showLabel={false} size="sm" />
                  <button
                    onClick={() => removeCompetitor(comp.id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 my-4 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-white/[0.04]">
                  <span className="text-slate-500 block text-[10px] uppercase">Followers</span>
                  <span className="text-base font-bold text-white">
                    {comp.followerCount >= 1000000
                      ? `${(comp.followerCount / 1000000).toFixed(1)}M`
                      : `${(comp.followerCount / 1000).toFixed(0)}k`}
                  </span>
                  <span className="text-[10px] text-emerald-400 block font-semibold">
                    +{comp.followerGrowthRate}% growth
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-white/[0.04]">
                  <span className="text-slate-500 block text-[10px] uppercase">Avg Engagement</span>
                  <span className="text-base font-bold text-white">{comp.avgEngagementRate}%</span>
                  <span className="text-[10px] text-slate-400 block">
                    {comp.postingFrequencyWeekly} posts / wk
                  </span>
                </div>
              </div>

              {/* Top Themes & Opportunities */}
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Primary Content Themes
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {comp.contentThemes.map((thm, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-300"
                      >
                        {thm}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#00F59B] block mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Detected Content Opportunities
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-300">
                    {comp.opportunities.map((opp, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#00F59B]">•</span>
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Action */}
            <div className="pt-3 border-t border-white/[0.06]">
              <Link
                href={`/dashboard/studio?platform=${comp.platform}&prompt=${encodeURIComponent(
                  `Create a high-impact post exploiting this competitor gap: ${comp.opportunities[0] || ''}`
                )}`}
                className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-white/[0.08] transition flex items-center justify-center gap-1.5"
              >
                <span>Draft Counter-Strategy in Studio</span>
                <ArrowRight className="w-3 h-3 text-[#00F59B]" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Competitor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl space-y-4">
            <h4 className="text-base font-bold text-white">Track Competitor Handle</h4>
            <p className="text-xs text-slate-400">
              Add any public social media profile to benchmark posting rhythms and content opportunities.
            </p>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Brand or Creator Name
                </label>
                <input
                  type="text"
                  required
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  placeholder="e.g. Sprout Social"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Public Handle
                </label>
                <input
                  type="text"
                  required
                  value={compHandle}
                  onChange={(e) => setCompHandle(e.target.value)}
                  placeholder="e.g. @sproutsocial"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Channel
                </label>
                <select
                  value={compPlatform}
                  onChange={(e) => setCompPlatform(e.target.value as Platform)}
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                >
                  <option value="linkedin">LinkedIn</option>
                  <option value="x">X (Twitter)</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="youtube">YouTube</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)]"
                >
                  Add Competitor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

