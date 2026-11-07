'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSocialPilotStore } from '@/lib/store';
import { MetricCard } from '@/components/MetricCard';
import { PlatformBadge, StatusBadge } from '@/components/PlatformBadge';
import { Platform } from '@/types';
import {
  Users,
  Eye,
  TrendingUp,
  Heart,
  Share2,
  Calendar,
  Sparkles,
  ArrowRight,
  Clock,
  Play,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Filter,
  BarChart2
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';

type DateRange = '7d' | '14d' | '30d' | '90d' | '1y';

const chartDataMap: Record<DateRange, { date: string; followers: number; impressions: number; engagement: number }[]> = {
  '7d': [
    { date: 'Mon', followers: 322400, impressions: 42000, engagement: 4.1 },
    { date: 'Tue', followers: 323100, impressions: 58000, engagement: 4.8 },
    { date: 'Wed', followers: 323900, impressions: 64000, engagement: 5.2 },
    { date: 'Thu', followers: 324200, impressions: 71000, engagement: 4.9 },
    { date: 'Fri', followers: 324650, impressions: 69000, engagement: 4.6 },
    { date: 'Sat', followers: 324900, impressions: 51000, engagement: 3.9 },
    { date: 'Sun', followers: 325230, impressions: 62000, engagement: 4.7 },
  ],
  '14d': [
    { date: 'Oct 24', followers: 318000, impressions: 110000, engagement: 4.2 },
    { date: 'Oct 26', followers: 319200, impressions: 125000, engagement: 4.4 },
    { date: 'Oct 28', followers: 320500, impressions: 140000, engagement: 4.5 },
    { date: 'Oct 30', followers: 321800, impressions: 135000, engagement: 4.3 },
    { date: 'Nov 01', followers: 322900, impressions: 160000, engagement: 4.8 },
    { date: 'Nov 03', followers: 324100, impressions: 172000, engagement: 5.1 },
    { date: 'Nov 07', followers: 325230, impressions: 185000, engagement: 4.7 },
  ],
  '30d': [
    { date: 'Week 1', followers: 304000, impressions: 380000, engagement: 3.9 },
    { date: 'Week 2', followers: 311000, impressions: 440000, engagement: 4.2 },
    { date: 'Week 3', followers: 318500, impressions: 520000, engagement: 4.6 },
    { date: 'Week 4', followers: 325230, impressions: 610000, engagement: 4.7 },
  ],
  '90d': [
    { date: 'Month 1', followers: 275000, impressions: 1100000, engagement: 3.6 },
    { date: 'Month 2', followers: 298000, impressions: 1450000, engagement: 4.1 },
    { date: 'Month 3', followers: 325230, impressions: 1840000, engagement: 4.7 },
  ],
  '1y': [
    { date: 'Q1', followers: 180000, impressions: 2800000, engagement: 3.2 },
    { date: 'Q2', followers: 225000, impressions: 3600000, engagement: 3.8 },
    { date: 'Q3', followers: 275000, impressions: 4400000, engagement: 4.1 },
    { date: 'Q4', followers: 325230, impressions: 5800000, engagement: 4.7 },
  ],
};

export default function DashboardPage() {
  const { accounts, posts, publishPostNow, retryPost, workspace, diagnostics } = useSocialPilotStore();
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [chartMetric, setChartMetric] = useState<'followers' | 'impressions' | 'engagement'>('followers');

  // Aggregated live KPIs
  const totalFollowers = accounts.reduce((acc, a) => acc + a.followerCount, 0);
  const totalReach = accounts.reduce((acc, a) => acc + a.reach30d, 0);
  const totalImpressions = accounts.reduce((acc, a) => acc + a.impressions30d, 0);
  const avgEngagement = (
    accounts.reduce((acc, a) => acc + a.engagementRate, 0) / (accounts.length || 1)
  ).toFixed(2);

  const totalLikes = posts.reduce((sum, p) => sum + (p.metrics?.likes || 0), 0);
  const totalComments = posts.reduce((sum, p) => sum + (p.metrics?.comments || 0), 0);

  const scheduledPosts = posts.filter((p) => p.status === 'scheduled' || p.status === 'pending_approval');
  const recentPublished = posts.filter((p) => p.status === 'published' || p.status === 'failed');

  const currentChartData = chartDataMap[dateRange];

  return (
    <div className="space-y-8">
      {/* Top Banner / Welcome & Quick Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Growth Command Center
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#00F59B]/10 text-[#00F59B] border border-[#00F59B]/20">
              Live
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Unified analytics & growth velocity across 6 connected platforms for{' '}
            <span className="text-white font-medium">{workspace.name}</span>.
          </p>
        </div>

        {/* Date Range Selector */}
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-900 border border-white/[0.08] self-start md:self-auto">
          {(['7d', '14d', '30d', '90d', '1y'] as DateRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase transition cursor-pointer ${
                dateRange === range
                  ? 'bg-[#00F59B] text-slate-950 shadow-[0_0_10px_rgba(0,245,155,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* AI-Generated Weekly Executive Summary Callout */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101D2E] via-[#0E1A29] to-[#0A1322] border border-[#00F59B]/25 p-5 sm:p-6 shadow-[0_0_25px_-5px_rgba(0,245,155,0.15)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-[#00F59B]/20 text-[#00F59B]">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00F59B]">
                AI Growth Strategic Briefing • Week 45
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-white">
              Audience momentum up <span className="text-[#00F59B]">+12.4%</span>; Hook retention on TikTok requires immediate adjustment.
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your LinkedIn carousels and YouTube shorts led total reach (+412K impressions), while your X thread cadence dropped by 41% after a 4-day gap. Resolving the 2.4s hook drop on video content is projected to unlock <span className="text-[#00F59B] font-semibold">+28,000 monthly views</span>.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2 shrink-0">
            <Link
              href="/dashboard/growth-analyzer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Review Growth Diagnostics ({diagnostics.length})</span>
            </Link>

            <Link
              href="/dashboard/studio"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 border border-white/[0.08] transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00F59B]" />
              <span>Generate Viral Hooks</span>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Audience"
          value={totalFollowers.toLocaleString()}
          change={12.4}
          changePeriod="vs last 30d"
          icon={<Users className="w-4 h-4" />}
          isAccent
        />
        <MetricCard
          title="Total Impressions"
          value={totalImpressions.toLocaleString()}
          change={18.9}
          changePeriod="vs last 30d"
          icon={<Eye className="w-4 h-4 text-cyan-400" />}
        />
        <MetricCard
          title="Avg Engagement Rate"
          value={`${avgEngagement}%`}
          change={4.2}
          changePeriod="Niche Avg: 2.1%"
          icon={<TrendingUp className="w-4 h-4 text-purple-400" />}
        />
        <MetricCard
          title="Total Likes & Comments"
          value={(totalLikes + totalComments).toLocaleString()}
          change={21.0}
          changePeriod="Across all posts"
          icon={<Heart className="w-4 h-4 text-rose-400" />}
        />
      </div>

      {/* Interactive Growth Chart Section */}
      <div className="rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white">Audience Growth & Reach Velocity</h3>
              <span className="text-xs text-slate-500 font-mono">({dateRange.toUpperCase()})</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-platform historical performance telemetry tracked via official OAuth APIs.
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div className="flex gap-2">
            {[
              { id: 'followers', label: 'Followers' },
              { id: 'impressions', label: 'Impressions' },
              { id: 'engagement', label: 'Engagement %' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setChartMetric(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  chartMetric === tab.id
                    ? 'bg-slate-800 text-[#00F59B] border border-[#00F59B]/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Container */}
        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="growthGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00F59B" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#00F59B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748B"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) =>
                  chartMetric === 'engagement'
                    ? `${val}%`
                    : val >= 1000000
                    ? `${(val / 1000000).toFixed(1)}M`
                    : val >= 1000
                    ? `${(val / 1000).toFixed(0)}k`
                    : val
                }
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey={chartMetric}
                stroke="#00F59B"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#growthGlow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Connected Accounts Status Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Connected Channels ({accounts.length})
            </h3>
            <span className="text-xs text-slate-400">• Official APIs</span>
          </div>
          <Link
            href="/dashboard/accounts"
            className="text-xs font-semibold text-[#00F59B] hover:underline flex items-center gap-1"
          >
            <span>Manage Integrations</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {accounts.map((acc) => (
            <Link
              key={acc.id}
              href="/dashboard/accounts"
              className="p-3.5 rounded-xl bg-slate-900/70 border border-white/[0.08] hover:border-[#00F59B]/40 hover:bg-slate-900 transition flex flex-col justify-between space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                <span
                  className={`w-2 h-2 rounded-full ${
                    acc.status === 'connected'
                      ? 'bg-[#00F59B]'
                      : acc.status === 'needs_refresh'
                      ? 'bg-amber-400'
                      : 'bg-rose-500'
                  }`}
                />
              </div>

              <div>
                <p className="text-xs font-bold text-white truncate group-hover:text-[#00F59B] transition">
                  {acc.handle}
                </p>
                <p className="text-[11px] text-slate-400">
                  {acc.followerCount.toLocaleString()} followers
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-white/[0.06] text-[10px]">
                <span className="text-slate-500">Eng: {acc.engagementRate}%</span>
                <span
                  className={`font-semibold ${
                    acc.growth30dPercent >= 0 ? 'text-[#00F59B]' : 'text-rose-400'
                  }`}
                >
                  {acc.growth30dPercent >= 0 ? `+${acc.growth30dPercent}%` : `${acc.growth30dPercent}%`}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Two-Column Layout: Scheduled Queue & Recent Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scheduled Posts Queue */}
        <div className="rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Upcoming Publishing Queue</h3>
            </div>
            <Link
              href="/dashboard/calendar"
              className="text-xs font-medium text-cyan-400 hover:underline"
            >
              View Calendar
            </Link>
          </div>

          <div className="space-y-3">
            {scheduledPosts.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No scheduled posts in the queue. Create one using the AI Content Studio.
              </div>
            ) : (
              scheduledPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-3.5 rounded-xl bg-slate-900/60 border border-white/[0.06] flex items-start justify-between gap-3"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {post.platforms.map((p) => (
                          <PlatformBadge key={p} platform={p} showLabel={false} size="sm" />
                        ))}
                      </div>
                      <StatusBadge status={post.status} />
                    </div>

                    <p className="text-xs text-slate-200 line-clamp-2">{post.content}</p>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        {new Date(post.scheduledFor).toLocaleDateString()} at{' '}
                        {new Date(post.scheduledFor).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span>By {post.author.name}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => publishPostNow(post.id)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#00F59B]/15 text-[#00F59B] hover:bg-[#00F59B]/25 border border-[#00F59B]/30 transition"
                  >
                    Publish Now
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Performance & Error Recovery */}
        <div className="rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#00F59B]" />
              <h3 className="text-sm font-bold text-white">Recent Posts Performance</h3>
            </div>
            <Link
              href="/dashboard/analytics"
              className="text-xs font-medium text-[#00F59B] hover:underline"
            >
              Full Analytics
            </Link>
          </div>

          <div className="space-y-3">
            {recentPublished.map((post) => (
              <div
                key={post.id}
                className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                  post.status === 'failed'
                    ? 'bg-rose-500/5 border-rose-500/20'
                    : 'bg-slate-900/60 border-white/[0.06]'
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {post.platforms.map((p) => (
                        <PlatformBadge key={p} platform={p} showLabel={false} size="sm" />
                      ))}
                    </div>
                    <StatusBadge status={post.status} />
                  </div>

                  <p className="text-xs text-slate-200 line-clamp-2">{post.content}</p>

                  {post.status === 'failed' && post.failureReason && (
                    <div className="p-2 rounded bg-rose-500/10 text-[11px] text-rose-300">
                      <b>Error:</b> {post.failureReason}
                    </div>
                  )}

                  {post.metrics && post.status === 'published' && (
                    <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                      <span>❤️ {post.metrics.likes} likes</span>
                      <span>💬 {post.metrics.comments} comments</span>
                      <span>👁️ {post.metrics.impressions.toLocaleString()} views</span>
                    </div>
                  )}
                </div>

                {post.status === 'failed' && (
                  <button
                    onClick={() => retryPost(post.id)}
                    className="shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-rose-500 text-white hover:bg-rose-600 transition"
                  >
                    Retry Post
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

