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
        <div className="flex items-center gap-1 bg-sf-surface border border-sf-border p-1 rounded-md self-start">
          <button
            onClick={() => setActiveTab('reach')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              activeTab === 'reach' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            Reach & Views
          </button>
          <button
            onClick={() => setActiveTab('engagement')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              activeTab === 'engagement' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            Engagement Rate
          </button>
          <button
            onClick={() => setActiveTab('growth')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              activeTab === 'growth' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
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
          icon={<Eye className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Organic Reach"
          value={metrics ? metrics.totalReach.toLocaleString() : '1,208,000'}
          change={12.1}
          icon={<Users className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Video Views"
          value={metrics ? metrics.totalViews.toLocaleString() : '875,880'}
          change={21.6}
          icon={<Film className="w-4 h-4" />}
        />
        <MetricCard
          label="Avg Engagement Rate"
          value={metrics ? `${metrics.avgEngagementRate}%` : '4.82%'}
          change={-2.4}
          icon={<Heart className="w-4 h-4" />}
        />
      </div>

      {/* Secondary Micro KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-sf-surface border border-sf-border rounded-lg p-3 text-xs">
          <span className="text-sf-dim flex items-center gap-1.5 mb-1">
            <Heart className="w-3.5 h-3.5 text-pink-400" />
            Total Likes (30d)
          </span>
          <span className="text-base font-semibold text-white">
            {metrics ? metrics.totalLikes.toLocaleString() : '48,200'}
          </span>
        </div>
        <div className="bg-sf-surface border border-sf-border rounded-lg p-3 text-xs">
          <span className="text-sf-dim flex items-center gap-1.5 mb-1">
            <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
            Total Comments
          </span>
          <span className="text-base font-semibold text-white">
            {metrics ? metrics.totalComments.toLocaleString() : '6,140'}
          </span>
        </div>
        <div className="bg-sf-surface border border-sf-border rounded-lg p-3 text-xs">
          <span className="text-sf-dim flex items-center gap-1.5 mb-1">
            <Share2 className="w-3.5 h-3.5 text-emerald-400" />
            Total Shares
          </span>
          <span className="text-base font-semibold text-white">
            {metrics ? metrics.totalShares.toLocaleString() : '12,480'}
          </span>
        </div>
        <div className="bg-sf-surface border border-sf-border rounded-lg p-3 text-xs">
          <span className="text-sf-dim flex items-center gap-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            Watch Time (Hours)
          </span>
          <span className="text-base font-semibold text-white">
            {metrics ? (metrics.videoWatchTimeMinutes / 60).toFixed(0) : '808'} hrs
          </span>
        </div>
      </div>

      {/* Main Time-Series Visualization */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">
              {activeTab === 'reach' && '30-Day Impressions & Organic Reach Trajectory'}
              {activeTab === 'engagement' && '30-Day Engagement Rate & Video Retention'}
              {activeTab === 'growth' && 'Daily Net Follower Growth Velocity'}
            </h3>
            <p className="text-[11px] text-sf-dim">Aggregated data across all connected channels</p>
          </div>
          <span className="text-xs font-mono text-sf-dim">Last 30 Days</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'reach' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorImp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1D24" vertical={false} />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111318', borderColor: '#232832', borderRadius: '8px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="impressions" stroke="#3B82F6" fillOpacity={1} fill="url(#colorImp)" name="Impressions" />
                <Area type="monotone" dataKey="reach" stroke="#10B981" fillOpacity={1} fill="url(#colorReach)" name="Reach" />
              </AreaChart>
            ) : activeTab === 'engagement' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1D24" vertical={false} />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111318', borderColor: '#232832', borderRadius: '8px', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="engagementRate" stroke="#F59E0B" strokeWidth={2} dot={false} name="Engagement Rate %" />
                <Line type="monotone" dataKey="retention" stroke="#8B5CF6" strokeWidth={2} dot={false} name="Retention %" />
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1D24" vertical={false} />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111318', borderColor: '#232832', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="followersGrowth" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Net New Followers" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Breakdown Table */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5">
        <h3 className="text-sm font-semibold text-white mb-3">Performance Breakdown by Platform</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-sf-dim border-b border-sf-border font-medium">
              <tr>
                <th className="pb-2.5">Platform</th>
                <th className="pb-2.5">Account Handle</th>
                <th className="pb-2.5">Total Followers</th>
                <th className="pb-2.5">30d Impressions</th>
                <th className="pb-2.5">30d Reach</th>
                <th className="pb-2.5 text-right">Engagement Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sf-border/60">
              {platformBreakdown.map((row) => (
                <tr key={row.handle} className="hover:bg-sf-hover/30">
                  <td className="py-3">
                    <PlatformBadge platform={row.platform} />
                  </td>
                  <td className="py-3 font-mono font-medium text-white">{row.handle}</td>
                  <td className="py-3 text-sf-muted">{row.followers.toLocaleString()}</td>
                  <td className="py-3 text-sf-muted">{row.impressions.toLocaleString()}</td>
                  <td className="py-3 text-sf-muted">{row.reach.toLocaleString()}</td>
                  <td className="py-3 text-right font-mono font-semibold text-emerald-400">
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

