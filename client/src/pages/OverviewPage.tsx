import React, { useState, useEffect } from 'react';
import {
  Eye,
  Users,
  Flame,
  TrendingUp,
  Sparkles,
  Play,
  ArrowRight,
  Clock,
  CheckCircle2,
  Calendar,
  Zap,
  Film,
  PlusCircle,
  Share2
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
      {/* Neo-Brutalist Hero Banner - Super Easy for Non-Tech Users */}
      <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-6 shadow-[5px_5px_0px_#00F59B] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#00F59B] text-black font-extrabold text-[11px] border border-black shadow-[1px_1px_0px_#FFF]">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>AUTONOMOUS SOCIAL MANAGER</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Grow your audience without the grind.
          </h2>
          <p className="text-xs text-slate-300 font-medium max-w-xl">
            One tap and AI handles everything: trending ideas, animation, voiceover, and automatic posting to your channels.
          </p>
        </div>

        {/* 1-Click Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onRunAutonomousCommand("Create and publish today's Instagram animation")}
            className="px-4 py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center gap-2 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          >
            <Sparkles className="w-4 h-4 fill-current" />
            <span>Make Today's Video</span>
          </button>

          <button
            onClick={() => onSelectPage('calendar')}
            className="px-4 py-2.5 bg-[#1E293B] hover:bg-[#283548] text-white font-extrabold rounded-xl text-xs flex items-center gap-2 border-2 border-white/20 shadow-[3px_3px_0px_#38BDF8] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <Calendar className="w-4 h-4 text-[#38BDF8]" />
            <span>Open Calendar</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Brutalist Cards) */}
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

      {/* Quick Launchpad Tiles for Non-Tech Guy */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onSelectPage('animation')}
          className="p-4 rounded-xl bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#00F59B] shadow-[3px_3px_0px_#1E293B] hover:shadow-[3px_3px_0px_#00F59B] text-left transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-[#00F59B]/20 text-[#00F59B] flex items-center justify-center font-bold mb-2.5 border border-[#00F59B]/40">
            <Film className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white group-hover:text-[#00F59B] transition-colors">
            Video Maker
          </h4>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
            Create 2D animated videos in 30 seconds.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('story')}
          className="p-4 rounded-xl bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#38BDF8] shadow-[3px_3px_0px_#1E293B] hover:shadow-[3px_3px_0px_#38BDF8] text-left transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center font-bold mb-2.5 border border-[#38BDF8]/40">
            <Sparkles className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white group-hover:text-[#38BDF8] transition-colors">
            Script Writer
          </h4>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
            Write viral hooks and storytelling scenes.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('thumbnail')}
          className="p-4 rounded-xl bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#F59E0B] shadow-[3px_3px_0px_#1E293B] hover:shadow-[3px_3px_0px_#F59E0B] text-left transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center font-bold mb-2.5 border border-[#F59E0B]/40">
            <PlusCircle className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white group-hover:text-[#F59E0B] transition-colors">
            Thumbnail Designer
          </h4>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
            High-click YouTube & social covers.
          </p>
        </button>

        <button
          onClick={() => onSelectPage('insights')}
          className="p-4 rounded-xl bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#A855F7] shadow-[3px_3px_0px_#1E293B] hover:shadow-[3px_3px_0px_#A855F7] text-left transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-[#A855F7]/20 text-[#A855F7] flex items-center justify-center font-bold mb-2.5 border border-[#A855F7]/40">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-extrabold text-white group-hover:text-[#A855F7] transition-colors">
            Growth Secrets
          </h4>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
            See why views change and what to fix.
          </p>
        </button>
      </div>

      {/* Connected Channels & Upcoming Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connected Channels */}
        <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-5 shadow-[4px_4px_0px_#1E293B] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b-2 border-[#1E293B] pb-3">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">My Social Channels</h3>
              <button
                onClick={() => onSelectPage('accounts')}
                className="text-xs font-bold text-[#00F59B] hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-3 rounded-xl bg-[#141E34] border-2 border-[#1E293B] flex items-center justify-between text-xs hover:border-[#00F59B] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                    <div>
                      <span className="font-extrabold text-white block leading-tight">{acc.handle}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{acc.followerCount.toLocaleString()} followers</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-black text-[#00F59B] font-mono">{acc.engagementRate}%</span>
                    <span className="text-[9px] text-slate-400 block font-semibold">Engagement</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t-2 border-[#1E293B] flex items-center justify-between text-xs text-slate-400">
            <span>OAuth 2.0 Security</span>
            <span className="text-[#00F59B] font-bold">● Active & Synced</span>
          </div>
        </div>

        {/* Upcoming Posts Pipeline */}
        <div className="lg:col-span-2 bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-5 shadow-[4px_4px_0px_#1E293B]">
          <div className="flex items-center justify-between mb-4 border-b-2 border-[#1E293B] pb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Upcoming Posts Ready to Go</h3>
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#F59E0B] text-black border border-black shadow-[1px_1px_0px_#FFF]">
                {scheduledPosts.length} QUEUED
              </span>
            </div>
            <button
              onClick={() => onSelectPage('scheduled')}
              className="text-xs font-bold text-[#00F59B] hover:underline"
            >
              View Full Queue
            </button>
          </div>

          <div className="space-y-3">
            {scheduledPosts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="p-3.5 rounded-xl bg-[#141E34] border-2 border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:border-[#38BDF8] transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {post.platforms.map((p) => (
                      <PlatformBadge key={p} platform={p} size="sm" />
                    ))}
                    <span className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                      {new Date(post.scheduledFor || post.createdAt).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="font-extrabold text-white truncate max-w-md">{post.title || post.content}</p>
                </div>

                <div className="flex items-center gap-2">
                  {post.status === 'pending_approval' ? (
                    <button
                      onClick={() => onSelectPage('scheduled')}
                      className="px-3 py-1.5 bg-[#F59E0B] text-black font-extrabold rounded-lg text-xs border border-black shadow-[2px_2px_0px_#FFF] hover:translate-x-[-1px] active:translate-x-[1px] transition-all"
                    >
                      Approve Post
                    </button>
                  ) : (
                    <span className="text-xs text-[#00F59B] flex items-center gap-1 font-bold">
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
