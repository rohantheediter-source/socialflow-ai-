import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { MetricCard } from '../components/MetricCard';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { AnalyticsSnapshot } from '../types';
import { Eye, Users, Heart, MessageSquare, Share2, TrendingUp, Film, Clock } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [snapshots, setSnapshots] = useState<AnalyticsSnapshot[]>([]);
  const [platformBreakdown, setPlatformBreakdown] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'reach' | 'engagement' | 'growth'>('reach');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await ApiClient.getAnalytics();
      setMetrics(data.kpis);
      setSnapshots(data.snapshots || []);
      setPlatformBreakdown(data.platformBreakdown || []);
    } catch (err) {
      console.error('Failed to load analytics:', err);
    }
  };

  const chartData = snapshots.map((s) => ({
    date: s.date.slice(5),
    impressions: s.impressions,
    reach: s.reach,
    views: s.views,
    engagementRate: s.engagementRate,
    retention: s.retentionPercent,
    followersGrowth: s.followersGrowth
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Social Media Analytics</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Cross-platform organic reach, impression velocity, video retention curves, and engagement breakdown.
          </p>
        </div>

        {/* Chart View Switcher */}
        <div className="flex items-center gap-1 bg-[#101827]/80 backdrop-blur-md border border-[#1F2E47] p-1 rounded-xl self-start">
          <button
            onClick={() => setActiveTab('reach')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'reach'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold shadow-md shadow-primary-blue/25'
                : 'text-secondary-slate hover:text-white hover:bg-[#151F30]'
            }`}
          >
            Reach & Views
          </button>
          <button
            onClick={() => setActiveTab('engagement')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'engagement'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold shadow-md shadow-primary-blue/25'
                : 'text-secondary-slate hover:text-white hover:bg-[#151F30]'
            }`}
          >
            Engagement Rate
          </button>
          <button
            onClick={() => setActiveTab('growth')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'growth'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold shadow-md shadow-primary-blue/25'
                : 'text-secondary-slate hover:text-white hover:bg-[#151F30]'
            }`}
          >
            Follower Velocity
          </button>
        </div>
      </div>

      {/* Primary KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          label="Total Impressions"
          value={metrics ? metrics.totalImpressions.toLocaleString() : '1,946,400'}
          change={14.8}
          icon={<Eye className="w-4 h-4 text-highlight-cyan" />}
        />
        <MetricCard
          label="Total Organic Reach"
          value={metrics ? metrics.totalReach.toLocaleString() : '1,208,000'}
          change={12.1}
          icon={<Users className="w-4 h-4 text-primary-blue" />}
        />
        <MetricCard
          label="Total Video Views"
          value={metrics ? metrics.totalViews.toLocaleString() : '875,880'}
          change={21.6}
          icon={<Film className="w-4 h-4 text-accent-purple" />}
        />
        <MetricCard
          label="Avg Engagement Rate"
          value={metrics ? `${metrics.avgEngagementRate}%` : '4.82%'}
          change={-2.4}
          icon={<Heart className="w-4 h-4 text-pink-400" />}
        />
      </div>

      {/* Secondary Micro KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-3.5 text-xs">
          <span className="text-secondary-slate flex items-center gap-1.5 mb-1.5 font-medium">
            <Heart className="w-3.5 h-3.5 text-pink-400" />
            Total Likes (30d)
          </span>
          <span className="text-lg font-bold text-white tracking-tight">
            {metrics ? metrics.totalLikes.toLocaleString() : '48,200'}
          </span>
        </div>
        <div className="glass-card rounded-xl p-3.5 text-xs">
          <span className="text-secondary-slate flex items-center gap-1.5 mb-1.5 font-medium">
            <MessageSquare className="w-3.5 h-3.5 text-primary-blue" />
            Total Comments
          </span>
          <span className="text-lg font-bold text-white tracking-tight">
            {metrics ? metrics.totalComments.toLocaleString() : '6,140'}
          </span>
        </div>
        <div className="glass-card rounded-xl p-3.5 text-xs">
          <span className="text-secondary-slate flex items-center gap-1.5 mb-1.5 font-medium">
            <Share2 className="w-3.5 h-3.5 text-highlight-cyan" />
            Total Shares
          </span>
          <span className="text-lg font-bold text-white tracking-tight">
            {metrics ? metrics.totalShares.toLocaleString() : '12,480'}
          </span>
        </div>
        <div className="glass-card rounded-xl p-3.5 text-xs">
          <span className="text-secondary-slate flex items-center gap-1.5 mb-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-accent-purple" />
            Watch Time (Hours)
          </span>
          <span className="text-lg font-bold text-white tracking-tight">
            {metrics ? (metrics.videoWatchTimeMinutes / 60).toFixed(0) : '808'} hrs
          </span>
        </div>
      </div>

      {/* Main Time-Series Visualization */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-white tracking-tight">
              {activeTab === 'reach' && '30-Day Impressions & Organic Reach Trajectory'}
              {activeTab === 'engagement' && '30-Day Engagement Rate & Video Retention'}
              {activeTab === 'growth' && 'Daily Net Follower Growth Velocity'}
            </h3>
            <p className="text-xs text-secondary-slate mt-0.5">Aggregated data across all connected channels</p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#101827] text-highlight-cyan border border-[#1F2E47]">Last 30 Days</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'reach' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorImp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#477BFF" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#477BFF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#26D9E8" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#26D9E8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2E47" vertical={false} opacity={0.6} />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#151F30', borderColor: '#1F2E47', borderRadius: '12px', fontSize: '12px', color: '#F5F7FF', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                />
                <Area type="monotone" dataKey="impressions" stroke="#477BFF" strokeWidth={2} fillOpacity={1} fill="url(#colorImp)" name="Impressions" />
                <Area type="monotone" dataKey="reach" stroke="#26D9E8" strokeWidth={2} fillOpacity={1} fill="url(#colorReach)" name="Reach" />
              </AreaChart>
            ) : activeTab === 'engagement' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2E47" vertical={false} opacity={0.6} />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#151F30', borderColor: '#1F2E47', borderRadius: '12px', fontSize: '12px', color: '#F5F7FF', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                />
                <Line type="monotone" dataKey="engagementRate" stroke="#477BFF" strokeWidth={2.5} dot={false} name="Engagement Rate %" />
                <Line type="monotone" dataKey="retention" stroke="#9B6DFF" strokeWidth={2.5} dot={false} name="Retention %" />
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2E47" vertical={false} opacity={0.6} />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#151F30', borderColor: '#1F2E47', borderRadius: '12px', fontSize: '12px', color: '#F5F7FF', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                />
                <Bar dataKey="followersGrowth" fill="url(#colorImp)" stroke="#477BFF" radius={[6, 6, 0, 0]} name="Net New Followers" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Breakdown Table */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-base font-semibold text-white tracking-tight mb-4">Performance Breakdown by Platform</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-secondary-slate border-b border-[#1F2E47] font-medium">
              <tr>
                <th className="pb-3">Platform</th>
                <th className="pb-3">Account Handle</th>
                <th className="pb-3">Total Followers</th>
                <th className="pb-3">30d Impressions</th>
                <th className="pb-3">30d Reach</th>
                <th className="pb-3 text-right">Engagement Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2E47]/60">
              {platformBreakdown.map((row) => (
                <tr key={row.handle} className="hover:bg-[#101827]/40 transition-colors">
                  <td className="py-3.5">
                    <PlatformBadge platform={row.platform} />
                  </td>
                  <td className="py-3.5 font-mono font-medium text-white">{row.handle}</td>
                  <td className="py-3.5 text-secondary-slate">{row.followers.toLocaleString()}</td>
                  <td className="py-3.5 text-secondary-slate">{row.impressions.toLocaleString()}</td>
                  <td className="py-3.5 text-secondary-slate">{row.reach.toLocaleString()}</td>
                  <td className="py-3.5 text-right font-mono font-semibold text-highlight-cyan">
                    {row.engagementRate}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

