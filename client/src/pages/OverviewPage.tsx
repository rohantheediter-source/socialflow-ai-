import React, { useState, useEffect } from 'react';
import {
  Eye,
  Users,
  Flame,
  TrendingUp,
  Sparkles,
  Clock,
  CheckCircle2,
  Calendar,
  Zap,
  Film,
  PlusCircle
} from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post, SocialAccount } from '../types';
import { PageId } from '../components/Sidebar';

interface OverviewPageProps {
  onSelectPage: (page: PageId) => void;
  onRunAutonomousCommand: (cmd: string) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onSelectPage,
  onRunAutonomousCommand
}) => {
  const [metrics, setMetrics] = useState<any>(null);
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [analyticsData, accountsData, postsData] = await Promise.all([
        ApiClient.getAnalytics(),
        ApiClient.getAccounts(),
        ApiClient.getPosts()
      ]);
      setMetrics(analyticsData.kpis);
      setAccounts(accountsData.accounts || []);
      setPosts(postsData.posts || []);
    } catch (err) {
      console.error('Error loading overview data:', err);
    }
  };

  const scheduledPosts = posts.filter((p) => p.status === 'scheduled' || p.status === 'pending_approval');

  return (
    <div className="space-y-6">
      {/* High-End AI SaaS Hero Banner */}
      <div className="bg-gradient-to-r from-[#1B283F] to-[#151F30] border border-[#1F2E47] rounded-2xl p-6 shadow-glass-card flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#477BFF]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#26D9E8]/20 to-[#477BFF]/20 border border-[#26D9E8]/40 text-[#26D9E8] font-bold text-[11px]">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>AUTONOMOUS SOCIAL MANAGER</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#F5F7FF]">
            Grow your audience with AI precision.
          </h2>
          <p className="text-xs text-[#94A3B8] font-normal max-w-xl leading-relaxed">
            Autonomous multi-agent swarms handle trending discovery, copy generation, 2D GPU video rendering, and scheduled publishing across your channels.
          </p>
        </div>

        {/* 1-Click Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            onClick={() => onRunAutonomousCommand("Create and publish today's Instagram animation")}
            className="px-4 py-2.5 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-glow-primary hover:brightness-110 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4 fill-current" />
            <span>Generate Today's Content</span>
          </button>

          <button
            onClick={() => onSelectPage('calendar')}
            className="px-4 py-2.5 bg-[#151F30] hover:bg-[#1B283F] text-[#F5F7FF] font-semibold rounded-xl text-xs flex items-center gap-2 border border-[#1F2E47] hover:border-[#477BFF]/40 transition-all"
          >
            <Calendar className="w-4 h-4 text-[#26D9E8]" />
            <span>Smart Calendar</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Glass Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          label="Total Impressions"
          value={metrics ? metrics.totalImpressions.toLocaleString() : '1,946,400'}
          change={18.4}
          accent="green"
          icon={<Eye className="w-4 h-4" />}
        />
        <MetricCard
          label="People Reached"
          value={metrics ? metrics.totalReach.toLocaleString() : '1,208,000'}
          change={12.1}
          accent="sky"
          icon={<Users className="w-4 h-4" />}
        />
        <MetricCard
          label="Engagement Rate"
          value={metrics ? `${metrics.avgEngagementRate}%` : '4.82%'}
          change={-2.4}
          accent="amber"
          changePeriod="vs last month"
          icon={<Flame className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Followers"
          value={metrics ? metrics.totalFollowers.toLocaleString() : '167,950'}
          change={8.7}
          accent="green"
          icon={<TrendingUp className="w-4 h-4" />}
        />
      </div>

      {/* Quick Launchpad Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
        <button
          onClick={() => onSelectPage('animation')}
          className="p-4 rounded-2xl bg-gradient-to-b from-[#1B283F]/70 to-[#151F30]/70 border border-[#1F2E47] hover:border-[#477BFF]/50 shadow-card-subtle text-left transition-all group hover:-translate-y-0.5"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#477BFF]/20 to-[#9B6DFF]/20 text-[#26D9E8] flex items-center justify-center font-bold mb-2.5 border border-[#477BFF]/30">
            <Film className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-[#F5F7FF] group-hover:text-[#26D9E8] transition-colors">
            Video Maker
          </h4>
          <p className="text-[11px] text-[#94A3B8] font-normal mt-0.5">
            2D animated GPU videos in seconds.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('story')}
          className="p-4 rounded-2xl bg-gradient-to-b from-[#1B283F]/70 to-[#151F30]/70 border border-[#1F2E47] hover:border-[#477BFF]/50 shadow-card-subtle text-left transition-all group hover:-translate-y-0.5"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#477BFF]/20 to-[#9B6DFF]/20 text-[#477BFF] flex items-center justify-center font-bold mb-2.5 border border-[#477BFF]/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-[#F5F7FF] group-hover:text-[#477BFF] transition-colors">
            Script Writer
          </h4>
          <p className="text-[11px] text-[#94A3B8] font-normal mt-0.5">
            Hooks, storyboards & copy generation.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('thumbnail')}
          className="p-4 rounded-2xl bg-gradient-to-b from-[#1B283F]/70 to-[#151F30]/70 border border-[#1F2E47] hover:border-[#F59E0B]/50 shadow-card-subtle text-left transition-all group hover:-translate-y-0.5"
        >
          <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] flex items-center justify-center font-bold mb-2.5 border border-[#F59E0B]/30">
            <PlusCircle className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-[#F5F7FF] group-hover:text-[#F59E0B] transition-colors">
            Thumbnail Studio
          </h4>
          <p className="text-[11px] text-[#94A3B8] font-normal mt-0.5">
            High CTR YouTube & social covers.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('insights')}
          className="p-4 rounded-2xl bg-gradient-to-b from-[#1B283F]/70 to-[#151F30]/70 border border-[#1F2E47] hover:border-[#9B6DFF]/50 shadow-card-subtle text-left transition-all group hover:-translate-y-0.5"
        >
          <div className="w-9 h-9 rounded-xl bg-[#9B6DFF]/15 text-[#9B6DFF] flex items-center justify-center font-bold mb-2.5 border border-[#9B6DFF]/30">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-[#F5F7FF] group-hover:text-[#9B6DFF] transition-colors">
            Growth AI Insights
          </h4>
          <p className="text-[11px] text-[#94A3B8] font-normal mt-0.5">
            Identify engagement bottlenecks.
          </p>
        </button>
      </div>

      {/* Connected Channels & Upcoming Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connected Channels */}
        <div className="bg-gradient-to-b from-[#1B283F]/80 to-[#151F30]/80 border border-[#1F2E47] rounded-2xl p-5 shadow-glass-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-[#1F2E47] pb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold text-[#F5F7FF] uppercase tracking-wider">Connected Channels</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#477BFF]/15 text-[#26D9E8] border border-[#477BFF]/30">
                  {accounts.length}
                </span>
              </div>
              <button
                onClick={() => onSelectPage('accounts')}
                className="text-xs font-semibold text-[#26D9E8] hover:underline"
              >
                Manage All
              </button>
            </div>

            {accounts.length === 0 ? (
              <div className="text-center py-6 space-y-2">
                <p className="text-xs text-[#94A3B8]">No social channels connected yet.</p>
                <button
                  onClick={() => onSelectPage('accounts')}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] text-white font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Connect Channel</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {accounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="p-3 rounded-xl bg-[#101827] border border-[#1F2E47] flex items-center justify-between text-xs hover:border-[#477BFF]/40 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[#F5F7FF] leading-tight">{acc.handle}</span>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              acc.status === 'connected' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                            }`}
                            title={acc.status === 'connected' ? 'Connected' : 'Needs Reconnect'}
                          />
                        </div>
                        <span className="text-[11px] text-[#94A3B8] font-medium">{acc.followerCount.toLocaleString()} followers</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-[#26D9E8] font-mono">{acc.engagementRate}%</span>
                      <span className="text-[9px] text-[#64748B] block font-medium">Engagement</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#1F2E47] flex items-center justify-between text-xs text-[#94A3B8]">
            <span>OAuth 2.0 Vault</span>
            <span className="text-[#10B981] font-semibold flex items-center gap-1.5 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              AES-256 Encrypted
            </span>
          </div>
        </div>

        {/* Upcoming Posts Pipeline */}
        <div className="lg:col-span-2 bg-gradient-to-b from-[#1B283F]/80 to-[#151F30]/80 border border-[#1F2E47] rounded-2xl p-5 shadow-glass-card">
          <div className="flex items-center justify-between mb-4 border-b border-[#1F2E47] pb-3">
            <div className="flex items-center gap-2.5">
              <h3 className="text-xs font-bold text-[#F5F7FF] uppercase tracking-wider">Upcoming Scheduled Content</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                {scheduledPosts.length} QUEUED
              </span>
            </div>
            <button
              onClick={() => onSelectPage('scheduled')}
              className="text-xs font-semibold text-[#26D9E8] hover:underline"
            >
              View Full Queue
            </button>
          </div>

          <div className="space-y-3">
            {scheduledPosts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="p-3.5 rounded-xl bg-[#101827] border border-[#1F2E47] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:border-[#477BFF]/40 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {post.platforms.map((p) => (
                      <PlatformBadge key={p} platform={p} size="sm" />
                    ))}
                    <span className="text-[11px] text-[#64748B] font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#26D9E8]" />
                      {new Date(post.scheduledFor || post.createdAt).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="font-bold text-[#F5F7FF] truncate max-w-md">{post.title || post.content}</p>
                </div>

                <div className="flex items-center gap-2">
                  {post.status === 'pending_approval' ? (
                    <button
                      onClick={() => onSelectPage('scheduled')}
                      className="px-3 py-1.5 bg-[#F59E0B] text-black font-bold rounded-lg text-xs shadow-md hover:brightness-105 active:scale-95 transition-all"
                    >
                      Approve Post
                    </button>
                  ) : (
                    <span className="text-xs text-[#10B981] flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Auto-Scheduled
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
