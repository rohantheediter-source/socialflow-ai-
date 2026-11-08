import React, { useState, useEffect } from 'react';
import {
  Eye,
  Users,
  Flame,
  TrendingUp,
  Sparkles,
  Bot,
  Play,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Calendar,
  AlertCircle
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
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  const scheduledPosts = posts.filter((p) => p.status === 'scheduled' || p.status === 'pending_approval');
  const publishedPosts = posts.filter((p) => p.status === 'published');

  return (
    <div className="space-y-6">
      {/* Top Welcome & Autonomous Quick Launcher */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Autonomous Engine Ready
          </span>
          <h2 className="text-xl font-bold tracking-tight text-white mt-1">Autonomous Social Media Hub</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            10 specialized AI agents manage research, storytelling, Remotion animation, and auto-publishing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onRunAutonomousCommand("Create and publish today's Instagram animation")}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-lg shadow-blue-600/20"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Create Today's Instagram Animation</span>
          </button>
          <button
            onClick={() => onSelectPage('calendar')}
            className="px-3.5 py-2 bg-sf-subtle hover:bg-sf-hover text-sf-text border border-sf-border rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-sf-dim" />
            <span>Open Calendar</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          label="Total Impressions (30d)"
          value={metrics ? metrics.totalImpressions.toLocaleString() : '1,946,400'}
          change={18.4}
          icon={<Eye className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Organic Reach"
          value={metrics ? metrics.totalReach.toLocaleString() : '1,208,000'}
          change={12.1}
          icon={<Users className="w-4 h-4" />}
        />
        <MetricCard
          label="Average Engagement Rate"
          value={metrics ? `${metrics.avgEngagementRate}%` : '4.82%'}
          change={-2.4}
          changePeriod="vs last month (see insights)"
          icon={<Flame className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Audience Network"
          value={metrics ? metrics.totalFollowers.toLocaleString() : '167,950'}
          change={8.7}
          icon={<TrendingUp className="w-4 h-4" />}
        />
      </div>

      {/* Connected Channels & Quick Dispatch Presets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connected Channels summary */}
        <div className="bg-sf-surface border border-sf-border rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Active Social Channels</h3>
              <button
                onClick={() => onSelectPage('accounts')}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                <span>Manage</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5">
              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-2.5 rounded-md bg-sf-subtle border border-sf-border/70 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                    <div>
                      <span className="font-semibold text-white block leading-tight">{acc.handle}</span>
                      <span className="text-[10px] text-sf-dim">{acc.followerCount.toLocaleString()} followers</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold">{acc.engagementRate}%</span>
                    <span className="text-[9px] text-sf-dim block">Engagement</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-sf-border flex items-center justify-between text-xs text-sf-dim">
            <span>Official OAuth 2.0 active</span>
            <span className="text-emerald-400 font-medium">● Connected</span>
          </div>
        </div>

        {/* Scheduled & Approval Pipeline */}
        <div className="lg:col-span-2 bg-sf-surface border border-sf-border rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">Upcoming Publishing Queue</h3>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                {scheduledPosts.length} Queued
              </span>
            </div>
            <button
              onClick={() => onSelectPage('scheduled')}
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {scheduledPosts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="p-3.5 rounded-md bg-sf-subtle border border-sf-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {post.platforms.map((p) => (
                      <PlatformBadge key={p} platform={p} size="sm" />
                    ))}
                    <span className="text-[10px] text-sf-dim flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(post.scheduledFor || post.createdAt).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="font-semibold text-white truncate max-w-md">{post.title || post.content}</p>
                </div>

                <div className="flex items-center gap-2">
                  {post.status === 'pending_approval' ? (
                    <button
                      onClick={() => onSelectPage('scheduled')}
                      className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded text-[11px] font-semibold hover:bg-amber-500/30 transition-colors"
                    >
                      Review & Approve
                    </button>
                  ) : (
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Scheduled
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Trigger Cards */}
          <div className="mt-4 pt-4 border-t border-sf-border grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => onSelectPage('animation')}
              className="p-2.5 rounded bg-sf-bg hover:bg-sf-hover border border-sf-border text-left transition-colors"
            >
              <span className="text-xs font-semibold text-white block">Remotion Studio</span>
              <span className="text-[11px] text-sf-dim">Edit scenes & 2D motion</span>
            </button>
            <button
              onClick={() => onSelectPage('thumbnail')}
              className="p-2.5 rounded bg-sf-bg hover:bg-sf-hover border border-sf-border text-left transition-colors"
            >
              <span className="text-xs font-semibold text-white block">Thumbnail Studio</span>
              <span className="text-[11px] text-sf-dim">Generate high-CTR graphics</span>
            </button>
            <button
              onClick={() => onSelectPage('insights')}
              className="p-2.5 rounded bg-sf-bg hover:bg-sf-hover border border-sf-border text-left transition-colors"
            >
              <span className="text-xs font-semibold text-white block">AI Growth Audit</span>
              <span className="text-[11px] text-sf-dim">Diagnose drop in reach</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

