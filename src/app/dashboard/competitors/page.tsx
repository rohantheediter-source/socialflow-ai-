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
  ArrowRight,
  Flame,
  Award,
  Zap,
  CheckCircle2,
  XCircle,
  Eye,
  MessageSquare,
  ThumbsUp,
  Radar
} from 'lucide-react';
import Link from 'next/link';

interface CompetitorPostTeardown {
  id: string;
  competitorName: string;
  platform: Platform;
  postedAt: string;
  headline: string;
  estimatedImpressions: number;
  likes: number;
  comments: number;
  verdict: 'High Performer' | 'Underperformed' | 'Average';
  whyItWorkedOrFailed: string;
  opportunityForUs: string;
  suggestedPrompt: string;
}

const mockPostTeardowns: CompetitorPostTeardown[] = [
  {
    id: 'ct_01',
    competitorName: 'Buffer',
    platform: 'x',
    postedAt: '4 hours ago',
    headline: 'We asked 400 remote workers what their biggest productivity blocker was in 2026. Here are the results: 🧵',
    estimatedImpressions: 145000,
    likes: 840,
    comments: 142,
    verdict: 'High Performer',
    whyItWorkedOrFailed: 'Data-backed survey hook created curiosity. Thread format captured high dwell time and bookmark velocity.',
    opportunityForUs: 'Buffer provided survey data but zero actionable AI tool solutions. We can publish the tactical automation workflow to solve their #1 surveyed blocker.',
    suggestedPrompt: 'Write an actionable X thread providing the 3-step AI automation workflow that solves the #1 remote work productivity blocker.',
  },
  {
    id: 'ct_02',
    competitorName: 'Hootsuite',
    platform: 'linkedin',
    postedAt: 'Yesterday',
    headline: 'Announcing our 2026 Social Media Governance Enterprise Architecture Whitepaper. Download link in comments.',
    estimatedImpressions: 38000,
    likes: 114,
    comments: 9,
    verdict: 'Underperformed',
    whyItWorkedOrFailed: 'Corporate press-release tone with passive PDF download link. Zero personal narrative, sparking zero comment debate.',
    opportunityForUs: 'Publish a raw, unfiltered contrarian take: "Why 80-page corporate social governance whitepapers fail and what agile teams do instead."',
    suggestedPrompt: 'Draft a contrarian LinkedIn thought leadership post contrasting sluggish corporate social governance with high-velocity agile creator workflows.',
  },
  {
    id: 'ct_03',
    competitorName: 'Sprout Social',
    platform: 'instagram',
    postedAt: '2 days ago',
    headline: 'Reel: POV - Your client asks for a viral TikTok by 5 PM on a Friday 😭 #AgencyLife #SocialMediaManager',
    estimatedImpressions: 195000,
    likes: 4200,
    comments: 310,
    verdict: 'High Performer',
    whyItWorkedOrFailed: 'High-relatability comedic pain point. High shareability among agency account managers via DMs.',
    opportunityForUs: 'Spin agency humor into a tactical outcome: "POV - You actually generated a viral TikTok in 4 minutes using SocialPilot AI."',
    suggestedPrompt: 'Create a relatable Instagram Reel script turning client deadline stress into an AI automation triumph.',
  },
];

export default function CompetitorsPage() {
  const { competitors, addCompetitor, removeCompetitor, workspace, accounts } = useSocialPilotStore();
  const [activeTab, setActiveTab] = useState<'cards' | 'head_to_head' | 'white_space' | 'post_teardowns'>('cards');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [compName, setCompName] = useState('');
  const [compHandle, setCompHandle] = useState('');
  const [compPlatform, setCompPlatform] = useState<Platform>('linkedin');

  // Your Workspace calculated metrics for comparison
  const yourFollowers = accounts.reduce((acc, a) => acc + a.followerCount, 0);
  const yourAvgEngagement = (
    accounts.reduce((acc, a) => acc + a.engagementRate, 0) / (accounts.length || 1)
  ).toFixed(2);
  const yourWeeklyCadence = 14;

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
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Competitor Radar
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#A855F7] text-white border-2 border-black shadow-[2px_2px_0px_#fff]">
              Public Insights
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            See what other brands in your space are posting, find topics they ignore, and beat them.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Track Another Brand</span>
        </button>
      </div>

      {/* Ethical Compliance Disclaimer */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center font-black shrink-0 border-2 border-black shadow-[2px_2px_0px_#fff]">
          <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div className="text-xs text-slate-300 space-y-1">
          <p className="font-black text-sm text-white">
            100% Legal & Ethical Intelligence Guarantee
          </p>
          <p className="text-slate-300 leading-relaxed">
            We only scan public profiles, public follower counts, and public engagement metrics via official platform APIs. We never hack, scrape private accounts, or violate terms of service.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b-2 border-white/10 pb-3 overflow-x-auto">
        {[
          { id: 'cards', label: `Tracked Competitors (${competitors.length})`, icon: Users },
          { id: 'head_to_head', label: 'Head-to-Head Comparison', icon: BarChart3 },
          { id: 'white_space', label: 'Topics They Missed (Opportunities)', icon: Target },
          { id: 'post_teardowns', label: 'Public Post Breakdowns', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer whitespace-nowrap border ${
                isActive
                  ? 'bg-[#00F59B] text-slate-950 border-black shadow-[3px_3px_0px_#ffffff]'
                  : 'text-slate-400 hover:text-white bg-slate-900 border-white/10'
              }`}
            >
              <Icon className="w-4 h-4 stroke-[2.5]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: COMPETITOR CARDS */}
      {activeTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {competitors.map((comp) => (
            <div
              key={comp.id}
              className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] hover:shadow-[6px_6px_0px_#A855F7] hover:-translate-x-0.5 hover:-translate-y-0.5 transition space-y-4 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-white/10">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={comp.avatar}
                      alt={comp.name}
                      className="w-10 h-10 rounded-xl object-cover border-2 border-black shadow-[1px_1px_0px_#fff]"
                    />
                    <div>
                      <h4 className="text-sm font-black text-white">{comp.name}</h4>
                      <p className="text-xs text-[#00F59B] font-mono font-bold">{comp.handle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <PlatformBadge platform={comp.platform} showLabel={false} size="sm" />
                    <button
                      onClick={() => removeCompetitor(comp.id)}
                      className="text-slate-400 hover:text-rose-400 p-1 transition cursor-pointer"
                      title="Remove Competitor"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 my-4 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950 border-2 border-white/10">
                    <span className="text-slate-400 block text-[10px] font-black uppercase">Followers</span>
                    <span className="text-lg font-black text-white">
                      {comp.followerCount >= 1000000
                        ? `${(comp.followerCount / 1000000).toFixed(1)}M`
                        : `${(comp.followerCount / 1000).toFixed(0)}k`}
                    </span>
                    <span className="text-[10px] text-[#00F59B] block font-bold mt-0.5">
                      +{comp.followerGrowthRate}% growth
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border-2 border-white/10">
                    <span className="text-slate-400 block text-[10px] font-black uppercase">Avg Engagement</span>
                    <span className="text-lg font-black text-white">{comp.avgEngagementRate}%</span>
                    <span className="text-[10px] text-slate-300 block font-medium mt-0.5">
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
                      Detected White-Space Gaps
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

              {/* Action: Open in Studio */}
              <div className="pt-3 border-t border-white/[0.06]">
                <Link
                  href={`/dashboard/studio?platform=${comp.platform}&prompt=${encodeURIComponent(
                    `Create an actionable post exploiting this competitor weakness: ${comp.opportunities[0] || ''}`
                  )}`}
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-[#00F59B]/15 text-[#00F59B] hover:bg-[#00F59B]/25 border border-[#00F59B]/30 transition flex items-center justify-center gap-1.5"
                >
                  <span>Draft Counter-Strategy in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: HEAD-TO-HEAD COMPARISON TABLE */}
      {activeTab === 'head_to_head' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white">Direct Head-to-Head Performance Benchmark</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Comparing your workspace <b className="text-[#00F59B]">{workspace.name}</b> against monitored competitors.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="border-b border-white/[0.08] text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/60">
                <tr>
                  <th className="py-3 px-4">Entity</th>
                  <th className="py-3 px-4">Total Audience</th>
                  <th className="py-3 px-4">Avg Engagement %</th>
                  <th className="py-3 px-4">Weekly Posts</th>
                  <th className="py-3 px-4">Growth Rate</th>
                  <th className="py-3 px-4">Dominant Format</th>
                  <th className="py-3 px-4 text-right">Competitive Edge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {/* YOUR BRAND ROW */}
                <tr className="bg-[#00F59B]/5 border-y border-[#00F59B]/30">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00F59B] animate-pulse" />
                    <span>{workspace.name} (You)</span>
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-white">
                    {yourFollowers.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-[#00F59B]">
                    {yourAvgEngagement}%
                  </td>
                  <td className="py-4 px-4 font-mono text-white">{yourWeeklyCadence}/wk</td>
                  <td className="py-4 px-4 font-mono text-[#00F59B] font-bold">+12.4%</td>
                  <td className="py-4 px-4 text-slate-200">Reels & PDF Carousels</td>
                  <td className="py-4 px-4 text-right">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-[#00F59B] text-slate-950">
                      Highest Eng. Velocity
                    </span>
                  </td>
                </tr>

                {/* COMPETITORS ROWS */}
                {competitors.map((comp) => (
                  <tr key={comp.id} className="hover:bg-slate-900/40 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-200 flex items-center gap-2">
                      <PlatformBadge platform={comp.platform} showLabel={false} size="sm" />
                      <span>{comp.name}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {comp.followerCount >= 1000000
                        ? `${(comp.followerCount / 1000000).toFixed(1)}M`
                        : `${(comp.followerCount / 1000).toFixed(0)}k`}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {comp.avgEngagementRate}%
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {comp.postingFrequencyWeekly}/wk
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      +{comp.followerGrowthRate}%
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {comp.topFormats[0] || 'Text Threads'}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-400">
                      <span className="text-[11px] text-amber-400">
                        {comp.followerCount > yourFollowers ? 'Legacy Audience Scale' : 'Niche Authority'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: WHITE-SPACE OPPORTUNITY RADAR */}
      {activeTab === 'white_space' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white">White-Space Content Opportunity Radar</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Content topics categorized by audience search demand versus competitor saturation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: High Demand, Low Competitor Coverage (WINNING ANGLE) */}
            <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>High Demand White Space (Your Unfair Advantage)</span>
              </div>
              <p className="text-xs text-slate-300">
                Audience actively searches for these topics, but Buffer, Hootsuite, and Sprout rarely cover them:
              </p>
              <ul className="space-y-2 text-xs">
                <li className="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/20 flex items-start justify-between gap-3">
                  <div>
                    <b className="text-white block">Step-by-Step AI Workflow Automations</b>
                    <span className="text-slate-400 text-[11px]">
                      Competitors stay surface-level; detailed code/workflow teardowns generate 4.8x more bookmarks.
                    </span>
                  </div>
                  <Link
                    href={`/dashboard/studio?prompt=${encodeURIComponent('Create a step-by-step AI workflow automation guide')}`}
                    className="shrink-0 px-2.5 py-1 rounded bg-[#00F59B] text-slate-950 font-bold text-[10px]"
                  >
                    Draft
                  </Link>
                </li>

                <li className="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/20 flex items-start justify-between gap-3">
                  <div>
                    <b className="text-white block">Algorithmic Failure Case Studies & Post Mortems</b>
                    <span className="text-slate-400 text-[11px]">
                      Competitors only share sanitized success stories; authentic failure breakdowns build deep brand affinity.
                    </span>
                  </div>
                  <Link
                    href={`/dashboard/studio?prompt=${encodeURIComponent('Why our last campaign failed and the 3 lessons learned')}`}
                    className="shrink-0 px-2.5 py-1 rounded bg-[#00F59B] text-slate-950 font-bold text-[10px]"
                  >
                    Draft
                  </Link>
                </li>
              </ul>
            </div>

            {/* Box 2: Over-Saturated Topics to Avoid */}
            <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/30 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <XCircle className="w-4 h-4" />
                <span>Over-Saturated Topics (High Noise, Low ROI)</span>
              </div>
              <p className="text-xs text-slate-300">
                Competitors drown the feed with these generic tropes. Avoid unless you have a radical contrarian angle:
              </p>
              <ul className="space-y-2 text-xs">
                <li className="p-3 rounded-xl bg-slate-950/80 border border-rose-500/20">
                  <b className="text-rose-300 block">"Top 10 AI Tools to Boost Productivity"</b>
                  <span className="text-slate-400 text-[11px]">
                    Over 14,000 posts published weekly with identical listicles. Organic impressions have dropped 68%.
                  </span>
                </li>

                <li className="p-3 rounded-xl bg-slate-950/80 border border-rose-500/20">
                  <b className="text-rose-300 block">Generic Corporate Press Releases & Award Badges</b>
                  <span className="text-slate-400 text-[11px]">
                    Generates near-zero comment discussion depth, causing algorithmic suppression within 2 hours.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PUBLIC POSTS TEARDOWN FEED */}
      {activeTab === 'post_teardowns' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white">Public Competitor Post Teardowns & Rebuttal Engine</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Live algorithmic post-mortem analyzing why competitor posts succeeded or underperformed.
            </p>
          </div>

          <div className="space-y-4">
            {mockPostTeardowns.map((td) => (
              <div
                key={td.id}
                className="p-5 rounded-2xl bg-slate-900/80 border border-white/[0.06] hover:border-[#00F59B]/30 transition space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <PlatformBadge platform={td.platform} />
                    <span className="text-xs font-bold text-white">{td.competitorName}</span>
                    <span className="text-[11px] text-slate-500 font-mono">• {td.postedAt}</span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      td.verdict === 'High Performer'
                        ? 'bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30'
                        : td.verdict === 'Underperformed'
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {td.verdict}
                  </span>
                </div>

                {/* Original Post Headline */}
                <p className="text-xs text-slate-200 italic bg-slate-950 p-3 rounded-xl border border-white/[0.04]">
                  "{td.headline}"
                </p>

                {/* Metrics row */}
                <div className="flex items-center gap-4 text-[11px] text-slate-400 font-mono">
                  <span>👁️ ~{td.estimatedImpressions.toLocaleString()} Est. Impressions</span>
                  <span>❤️ {td.likes} Likes</span>
                  <span>💬 {td.comments} Comments</span>
                </div>

                {/* Algorithmic Teardown */}
                <div className="p-3 rounded-xl bg-slate-950/70 text-xs space-y-1">
                  <span className="text-slate-400 font-semibold block">🔍 Algorithmic Teardown:</span>
                  <p className="text-slate-300">{td.whyItWorkedOrFailed}</p>
                </div>

                {/* Opportunity & 1-Click Action */}
                <div className="p-3 rounded-xl bg-[#00F59B]/10 border border-[#00F59B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5 flex-1">
                    <span className="font-bold text-[#00F59B] block">🎯 Counter-Play Opportunity:</span>
                    <p className="text-slate-200">{td.opportunityForUs}</p>
                  </div>

                  <Link
                    href={`/dashboard/studio?platform=${td.platform}&prompt=${encodeURIComponent(td.suggestedPrompt)}`}
                    className="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)] transition flex items-center gap-1.5"
                  >
                    <span>Execute Counter-Post</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
