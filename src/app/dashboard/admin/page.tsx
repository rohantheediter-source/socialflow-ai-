'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { systemHealthMetrics } from '@/lib/mockData';
import { MetricCard } from '@/components/MetricCard';
import { SupportTicket } from '@/types';
import {
  Shield,
  Activity,
  Users,
  DollarSign,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  Check,
  RefreshCw,
  Server
} from 'lucide-react';

export default function AdminPage() {
  const { tickets, updateTicketStatus } = useSocialPilotStore();
  const [userSearch, setUserSearch] = useState('');
  const [ticketFilter, setTicketFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [isRefreshingHealth, setIsRefreshingHealth] = useState(false);

  const mockUsers = [
    { id: 'usr_01', name: 'Alex Rivera', email: 'alex.rivera@socialpilot.ai', plan: 'Agency Scale', role: 'Owner', status: 'Active', postsPublished: 428 },
    { id: 'usr_02', name: 'Sarah Jenkins', email: 'sarah.j@acmemarketing.com', plan: 'Growth Pro', role: 'Admin', status: 'Active', postsPublished: 194 },
    { id: 'usr_03', name: 'Michael Thorne', email: 'm.thorne@creatorlab.io', plan: 'Starter Free', role: 'Editor', status: 'Active', postsPublished: 14 },
    { id: 'usr_04', name: 'Elena Rostova', email: 'elena.r@techvanguard.ai', plan: 'Agency Scale', role: 'Editor', status: 'Active', postsPublished: 86 },
  ];

  const filteredTickets = tickets.filter((t) => {
    if (ticketFilter === 'open' && t.status === 'resolved') return false;
    if (ticketFilter === 'resolved' && t.status !== 'resolved') return false;
    return true;
  });

  const handleRefreshHealth = () => {
    setIsRefreshingHealth(true);
    setTimeout(() => {
      setIsRefreshingHealth(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              Admin & System Status
            </h1>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-black uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/40">
              Admin Mode
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            System status, official API connections, customer list, and help tickets.
          </p>
        </div>

        <button
          onClick={handleRefreshHealth}
          disabled={isRefreshingHealth}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase bg-[#1E293B] text-slate-200 hover:text-white border-2 border-white/20 shadow-[2px_2px_0px_#00F59B] active:translate-x-0.5 active:translate-y-0.5 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingHealth ? 'animate-spin text-[#00F59B]' : ''}`} />
          <span>Check System Status</span>
        </button>
      </div>

      {/* Global SaaS Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Monthly Recurring Revenue (MRR)"
          value="$382,450"
          change={14.8}
          changePeriod="vs last month"
          icon={<DollarSign className="w-4 h-4 text-[#00F59B]" />}
          isAccent
        />
        <MetricCard
          title="Total Active Tenants"
          value="1,420"
          change={12.1}
          changePeriod="SaaS & Agency Workspaces"
          icon={<Users className="w-4 h-4 text-cyan-400" />}
        />
        <MetricCard
          title="Posts Dispatched Today"
          value="3,890"
          change={24.5}
          changePeriod="via Official APIs"
          icon={<Share2 className="w-4 h-4 text-purple-400" />}
        />
        <MetricCard
          title="API System Availability"
          value="99.98%"
          change={0.0}
          changePeriod="Zero critical incidents"
          icon={<Server className="w-4 h-4 text-emerald-400" />}
        />
      </div>

      {/* System Health Monitoring Grid */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-black text-white uppercase">Official Social Network Connection Health</h3>
          </div>
          <span className="text-xs text-slate-300 font-bold">6 official services monitored</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {systemHealthMetrics.map((svc, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 flex flex-col justify-between space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white truncate max-w-[200px]">
                  {svc.service}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-[#00F59B] bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" />
                  {svc.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Speed: <b className="text-slate-200">{svc.latencyMs}ms</b></span>
                <span>{svc.lastCheck}</span>
              </div>

              {svc.quotaRemaining && (
                <div className="text-[10px] text-cyan-400 bg-slate-900 border border-white/5 p-1.5 rounded font-mono truncate">
                  {svc.quotaRemaining}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* User & Subscription Management Table */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base font-black text-white uppercase">Users & Subscription Plans</h3>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search user or email..."
              className="text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-8 pr-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border-2 border-white/10">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b-2 border-white/10 text-[10px] font-black uppercase tracking-wider text-slate-300 bg-slate-950">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Subscription Plan</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Posts Published</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-white/5 bg-slate-950/60">
              {mockUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/60 transition">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-white block">{u.name}</span>
                    <span className="text-[11px] text-slate-400 font-mono">{u.email}</span>
                  </td>
                  <td className="py-3.5 px-4 font-black text-[#00F59B]">{u.plan}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-300 uppercase">{u.role}</td>
                  <td className="py-3.5 px-4 font-mono font-bold">{u.postsPublished}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Support Queue */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F43F5E] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-white uppercase">Customer Support Help Requests</h3>
            <span className="text-xs font-black text-rose-400 bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 rounded-md font-mono">
              ({filteredTickets.length})
            </span>
          </div>

          <div className="flex gap-1.5 text-xs">
            {(['all', 'open', 'resolved'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setTicketFilter(st)}
                className={`px-3 py-1.5 rounded-xl capitalize font-black transition cursor-pointer ${
                  ticketFilter === st
                    ? 'bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]'
                    : 'text-slate-300 hover:text-white bg-slate-900 border-2 border-white/10'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTickets.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-white">{t.subject}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      t.priority === 'urgent'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300 border border-white/10'
                    }`}
                  >
                    {t.priority}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      t.status === 'resolved'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">{t.message}</p>
                <span className="text-[11px] text-slate-400 font-mono">
                  From: {t.userName} ({t.userEmail}) • {t.createdAt}
                </span>
              </div>

              <button
                onClick={() =>
                  updateTicketStatus(t.id, t.status === 'resolved' ? 'open' : 'resolved')
                }
                className="shrink-0 px-3.5 py-2 rounded-xl text-xs font-black uppercase bg-slate-800 text-slate-200 hover:text-white border-2 border-white/20 active:translate-x-0.5 active:translate-y-0.5 transition cursor-pointer"
              >
                {t.status === 'resolved' ? 'Reopen Ticket' : 'Mark Resolved'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

