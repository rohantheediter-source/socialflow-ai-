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
  BarChart2,
  PenTool,
  Compass,
  MessageCircle,
  Zap,
  HelpCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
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
  const totalImpressions = accounts.reduce((acc, a) => acc + a.impressions30d, 0);
  const avgEngagement = (
    accounts.reduce((acc, a) => acc + a.engagementRate, 0) / (accounts.length || 1)
  ).toFixed(1);

  const totalLikes = posts.reduce((sum, p) => sum + (p.metrics?.likes || 0), 0);
  const totalComments = posts.reduce((sum, p) => sum + (p.metrics?.comments || 0), 0);

  const scheduledPosts = posts.filter((p) => p.status === 'scheduled' || p.status === 'pending_approval');
  const recentPublished = posts.filter((p) => p.status === 'published' || p.status === 'failed');

  const currentChartData = chartDataMap[dateRange];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Neo-Brutalist Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Social Dashboard
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Live Feed
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Welcome back! Managing <b className="text-white underline decoration-[#00F59B] decoration-2">{workspace.name}</b> across all social accounts.
          </p>
        </div>

        {/* Date Selector */}
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border-2 border-white/20 shadow-[3px_3px_0px_#00F59B]">
          {(['7d', '14d', '30d', '90d', '1y'] as DateRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase transition cursor-pointer ${
                dateRange === range
                  ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* EASY NON-TECH SHORTCUTS (4 BIG ACTION CARDS) */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-[#00F59B]" />
          What would you like to do today? (Easy 1-Click Actions)
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/dashboard/studio"
            className="p-4 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] hover:shadow-[6px_6px_0px_#00F59B] hover:-translate-x-0.5 hover:-translate-y-0.5 transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#00F59B] text-slate-950 flex items-center justify-center font-black border-2 border-black">
                <PenTool className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00F59B] group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Write a Post with AI</h3>
              <p className="text-xs text-slate-400 mt-1">
                Enter any topic and AI writes the caption, hooks & tags in 5 seconds.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/growth-analyzer"
            className="p-4 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F43F5E] hover:shadow-[6px_6px_0px_#F43F5E] hover:-translate-x-0.5 hover:-translate-y-0.5 transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black border-2 border-black">
                <TrendingUp className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-400 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Fix Why Views Are Low</h3>
              <p className="text-xs text-slate-400 mt-1">
                Pinpoint video drop-offs & see step-by-step fixes in plain English.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/calendar"
            className="p-4 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] hover:shadow-[6px_6px_0px_#38BDF8] hover:-translate-x-0.5 hover:-translate-y-0.5 transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-sky-400 text-slate-950 flex items-center justify-center font-black border-2 border-black">
                <Calendar className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">View Content Schedule</h3>
              <p className="text-xs text-slate-400 mt-1">
                See your upcoming posts calendar and auto-publish automatically.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/inbox"
            className="p-4 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] hover:shadow-[6px_6px_0px_#A855F7] hover:-translate-x-0.5 hover:-translate-y-0.5 transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-400 text-slate-950 flex items-center justify-center font-black border-2 border-black">
                <MessageCircle className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-400 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Reply to Messages & Comments</h3>
              <p className="text-xs text-slate-400 mt-1">
                All comments in 1 inbox with safe AI reply suggestions.
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* NON-TECH SUMMARY BANNER: WHAT'S HAPPENING THIS WEEK */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#00F59B] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#00F59B] border border-black" />
            <h3 className="text-sm font-black uppercase tracking-wider text-[#00F59B]">
              Weekly Plain-English Summary
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Week 45 Review</span>
        </div>

        <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
          Your audience grew by <span className="text-[#00F59B] font-extrabold">+1,840 new people</span> this week. LinkedIn and YouTube performed best, but your video views on TikTok dropped because intros were too slow.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
          <Link
            href="/dashboard/growth-analyzer"
            className="px-3.5 py-2 rounded-xl font-extrabold bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] hover:shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 transition flex items-center gap-1.5"
          >
            <span>See the 1-Click Fix for Slow Intros</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-slate-400 text-xs">
            Best time to post next: <b className="text-white">Tuesday at 10:00 AM</b>
          </span>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Audience"
          value={totalFollowers.toLocaleString()}
          change={12.4}
          changePeriod="Gained across all 6 accounts"
          icon={<Users className="w-4 h-4" />}
          isAccent
        />
        <MetricCard
          title="Total Views & Impressions"
          value={totalImpressions.toLocaleString()}
          change={18.9}
          changePeriod="People who saw your posts"
          icon={<Eye className="w-4 h-4 text-cyan-400" />}
        />
        <MetricCard
          title="Engagement Rate"
          value={`${avgEngagement}%`}
          change={4.2}
          changePeriod="Average creator is 2.1%"
          icon={<TrendingUp className="w-4 h-4 text-purple-400" />}
        />
        <MetricCard
          title="Likes & Comments"
          value={(totalLikes + totalComments).toLocaleString()}
          change={21.0}
          changePeriod="Active reactions this month"
          icon={<Heart className="w-4 h-4 text-rose-400" />}
        />
      </div>

      {/* INTERACTIVE GROWTH CHART */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#1E293B] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-white">How Your Audience Is Growing Over Time</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select between total followers, views, and engagement to see your trajectory.
            </p>
          </div>

          <div className="flex gap-2">
            {[
              { id: 'followers', label: 'Followers' },
              { id: 'impressions', label: 'Views & Reach' },
              { id: 'engagement', label: 'Engagement %' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setChartMetric(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border-2 cursor-pointer ${
                  chartMetric === tab.id
                    ? 'bg-[#00F59B] text-slate-950 border-black shadow-[2px_2px_0px_#fff]'
                    : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="brutalGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00F59B" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00F59B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#94A3B8"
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
                  border: '2px solid #00F59B',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  boxShadow: '3px 3px 0px #000',
                }}
              />
              <Area
                type="monotone"
                dataKey={chartMetric}
                stroke="#00F59B"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#brutalGlow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CONNECTED CHANNELS STATUS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Your Connected Channels ({accounts.length})
          </h3>
          <Link
            href="/dashboard/accounts"
            className="text-xs font-extrabold text-[#00F59B] hover:underline flex items-center gap-1"
          >
            <span>+ Connect Another Channel</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {accounts.map((acc) => (
            <Link
              key={acc.id}
              href="/dashboard/accounts"
              className="p-3.5 rounded-2xl bg-[#0F172A] border-2 border-white/10 hover:border-[#00F59B] shadow-[3px_3px_0px_#1E293B] hover:shadow-[4px_4px_0px_#00F59B] transition flex flex-col justify-between space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                <span className="w-2 h-2 rounded-full bg-[#00F59B] border border-black" />
              </div>

              <div>
                <p className="text-xs font-black text-white truncate group-hover:text-[#00F59B]">
                  {acc.handle}
                </p>
                <p className="text-[11px] text-slate-400 font-medium">
                  {acc.followerCount.toLocaleString()} followers
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px]">
                <span className="text-slate-400">Rate: {acc.engagementRate}%</span>
                <span className="font-bold text-[#00F59B]">+{acc.growth30dPercent}%</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* TWO COLUMNS: UPCOMING SCHEDULE & RECENT POSTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scheduled Posts Queue */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-extrabold text-white">Upcoming Scheduled Posts</h3>
            </div>
            <Link
              href="/dashboard/calendar"
              className="text-xs font-bold text-sky-400 hover:underline"
            >
              Open Calendar →
            </Link>
          </div>

          <div className="space-y-3">
            {scheduledPosts.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                No scheduled posts. Click "Write a Post with AI" to add one!
              </div>
            ) : (
              scheduledPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-white/10 flex items-start justify-between gap-3"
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

                    <p className="text-xs text-slate-200 line-clamp-2 font-medium">{post.content}</p>

                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-sky-400" />
                      <span>{new Date(post.scheduledFor).toLocaleDateString()} at {new Date(post.scheduledFor).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => publishPostNow(post.id)}
                    className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#00F59B] text-slate-950 border border-black shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 transition"
                  >
                    Post Now
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Performance */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#00F59B]" />
              <h3 className="text-sm font-extrabold text-white">Recent Posts Performance</h3>
            </div>
            <Link
              href="/dashboard/analytics"
              className="text-xs font-bold text-[#00F59B] hover:underline"
            >
              Full Analytics →
            </Link>
          </div>

          <div className="space-y-3">
            {recentPublished.map((post) => (
              <div
                key={post.id}
                className={`p-3.5 rounded-xl border-2 flex items-start justify-between gap-3 ${
                  post.status === 'failed'
                    ? 'bg-rose-950/20 border-rose-500/40'
                    : 'bg-slate-950 border-white/10'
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

                  <p className="text-xs text-slate-200 line-clamp-2 font-medium">{post.content}</p>

                  {post.status === 'failed' && post.failureReason && (
                    <div className="p-2 rounded bg-rose-500/10 text-[11px] text-rose-300 font-medium">
                      <b>What happened:</b> {post.failureReason}
                    </div>
                  )}

                  {post.metrics && post.status === 'published' && (
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                      <span>❤️ {post.metrics.likes} likes</span>
                      <span>💬 {post.metrics.comments} comments</span>
                      <span>👁️ {post.metrics.impressions.toLocaleString()} views</span>
                    </div>
                  )}
                </div>

                {post.status === 'failed' && (
                  <button
                    onClick={() => retryPost(post.id)}
                    className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-500 text-white border border-black shadow-[2px_2px_0px_#fff]"
                  >
                    1-Click Fix & Retry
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
