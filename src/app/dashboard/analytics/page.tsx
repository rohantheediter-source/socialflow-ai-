'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { PlatformBadge } from '@/components/PlatformBadge';
import { MetricCard } from '@/components/MetricCard';
import { Platform } from '@/types';
import {
  BarChart3,
  Download,
  Calendar,
  Printer,
  Sparkles,
  TrendingUp,
  Eye,
  Heart,
  Share2,
  Bookmark,
  Filter,
  FileSpreadsheet
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

const platformBreakdownData = [
  { platform: 'YouTube', impressions: 1420000, reach: 840000, engagement: 6.12 },
  { platform: 'TikTok', impressions: 1780000, reach: 920000, engagement: 5.20 },
  { platform: 'LinkedIn', impressions: 412000, reach: 194000, engagement: 4.81 },
  { platform: 'Instagram', impressions: 648200, reach: 312500, engagement: 3.42 },
  { platform: 'X', impressions: 590000, reach: 280000, engagement: 2.15 },
  { platform: 'Facebook', impressions: 145000, reach: 78000, engagement: 1.65 },
];

const postFormatData = [
  { format: 'PDF Document Carousels', avgSaves: 340, avgComments: 84, engScore: 88 },
  { format: 'Short-Form Reels (0-30s)', avgSaves: 210, avgComments: 112, engScore: 92 },
  { format: 'In-Depth Case Study Threads', avgSaves: 180, avgComments: 64, engScore: 74 },
  { format: 'Static Infographics', avgSaves: 95, avgComments: 32, engScore: 58 },
  { format: 'Company Announcements', avgSaves: 12, avgComments: 8, engScore: 22 },
];

export default function AnalyticsPage() {
  const { accounts, workspace } = useSocialPilotStore();
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [selectedChannel, setSelectedChannel] = useState<string>('all');

  const handlePrintPdf = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Platform,Impressions,Reach,EngagementRate\n' +
      platformBreakdownData.map((e) => `${e.platform},${e.impressions},${e.reach},${e.engagement}%`).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SocialPilot_${workspace.slug}_Analytics.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Reports & Deep Analytics
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Verified Data
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Aggregated telemetry, audience retention curves, and content format ROI across all connected channels.
          </p>
        </div>

        {/* Action Buttons: PDF Export & CSV */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white border border-white/[0.08] transition"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export PDF Report</span>
          </button>
        </div>
      </div>

      {/* Date Range & Channel Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08]">
        {/* Channel Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedChannel('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              selectedChannel === 'all'
                ? 'bg-[#00F59B] text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            All Channels
          </button>
          {accounts.map((acc) => (
            <button
              key={acc.id}
              onClick={() => setSelectedChannel(acc.platform)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                selectedChannel === acc.platform
                  ? 'bg-slate-800 text-white border border-[#00F59B]/40'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
              <span>{acc.platform}</span>
            </button>
          ))}
        </div>

        {/* Date Filter */}
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/[0.08] self-start sm:self-auto">
          {(['7d', '30d', '90d', '1y'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setDateRange(r)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase transition ${
                dateRange === r
                  ? 'bg-[#00F59B] text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Cross-Network Impressions"
          value="4,995,200"
          change={18.4}
          changePeriod="vs previous 30d"
          icon={<Eye className="w-4 h-4 text-cyan-400" />}
          isAccent
        />
        <MetricCard
          title="Total Organic Reach"
          value="2,618,500"
          change={14.9}
          changePeriod="Unique Viewers"
          icon={<TrendingUp className="w-4 h-4 text-[#00F59B]" />}
        />
        <MetricCard
          title="Total Saves & Bookmarks"
          value="18,420"
          change={32.1}
          changePeriod="High Retention Metric"
          icon={<Bookmark className="w-4 h-4 text-purple-400" />}
        />
        <MetricCard
          title="Total Direct Shares"
          value="9,840"
          change={21.6}
          changePeriod="Virality Coefficient 1.4"
          icon={<Share2 className="w-4 h-4 text-rose-400" />}
        />
      </div>

      {/* CHART 1: Channel Distribution Breakdown */}
      <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Impressions & Reach by Social Channel</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Comparative volume between top-of-funnel discovery channels.
            </p>
          </div>
        </div>

        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={platformBreakdownData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="platform" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748B"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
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
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="impressions" name="Total Impressions" fill="#00F59B" radius={[6, 6, 0, 0]} />
              <Bar dataKey="reach" name="Unique Reach" fill="#38BDF8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CHART 2: Content Format ROI Matrix */}
      <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-white">Content Format Performance & Save Velocity</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Document Carousels and Short-form videos yield 3.8x higher save-to-impression ratios than static graphics.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-white/[0.08] text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/60">
              <tr>
                <th className="py-3 px-4">Content Format</th>
                <th className="py-3 px-4">Average Saves / Post</th>
                <th className="py-3 px-4">Average Comments</th>
                <th className="py-3 px-4">Algorithmic Score</th>
                <th className="py-3 px-4 text-right">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {postFormatData.map((item, i) => (
                <tr key={i} className="hover:bg-slate-900/40 transition">
                  <td className="py-3.5 px-4 font-semibold text-white">{item.format}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-400 font-bold">{item.avgSaves}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-200">{item.avgComments}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-[#00F59B] rounded-full"
                          style={{ width: `${item.engScore}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-slate-300">{item.engScore}/100</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.engScore >= 80
                          ? 'bg-[#00F59B]/10 text-[#00F59B]'
                          : item.engScore >= 60
                          ? 'bg-cyan-500/10 text-cyan-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.engScore >= 80 ? 'Double Down' : item.engScore >= 60 ? 'Maintain' : 'Phase Out'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

