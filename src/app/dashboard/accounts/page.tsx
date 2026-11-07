'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { OAuthConnectModal } from '@/components/OAuthConnectModal';
import { PlatformBadge, platformMeta, getPlatformIcon } from '@/components/PlatformBadge';
import { Platform, SocialAccount } from '@/types';
import {
  Share2,
  Plus,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ExternalLink,
  ShieldCheck,
  Trash2,
  Sparkles,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AccountsPage() {
  const { accounts, disconnectAccount, refreshToken, workspace } = useSocialPilotStore();
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [targetPlatform, setTargetPlatform] = useState<Platform>('instagram');
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  const handleRefresh = (accId: string) => {
    setRefreshingId(accId);
    setTimeout(() => {
      refreshToken(accId);
      setRefreshingId(null);
      try {
        confetti({
          particleCount: 50,
          spread: 50,
          origin: { y: 0.7 },
          colors: ['#00F59B', '#10B981'],
        });
      } catch {
        // fallback
      }
    }, 1200);
  };

  const openConnectFor = (p: Platform) => {
    setTargetPlatform(p);
    setIsConnectModalOpen(true);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Connected Channels
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Official APIs
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Manage all connected accounts for <span className="text-white underline decoration-[#00F59B] decoration-2 font-bold">{workspace.name}</span> without sharing any passwords.
          </p>
        </div>

        <button
          onClick={() => {
            setTargetPlatform('instagram');
            setIsConnectModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Connect Another Channel</span>
        </button>
      </div>

      {/* Security Guarantee Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#00F59B] text-slate-950 flex items-center justify-center font-black shrink-0 border-2 border-black shadow-[2px_2px_0px_#fff]">
          <Lock className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div className="text-xs text-slate-200 space-y-1">
          <p className="font-black text-sm text-white">
            100% Safe & Password-Free Guarantee (Official OAuth 2.0 PKCE)
          </p>
          <p className="text-slate-300 leading-relaxed">
            You will <b className="text-white underline">never</b> be asked to type your password into SocialPilot AI. You sign in directly on Meta, Google, LinkedIn, TikTok, or X. We only receive secure encrypted tokens to post on your behalf.
          </p>
        </div>
      </div>

      {/* Connected Accounts Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((acc) => {
          const meta = platformMeta[acc.platform];
          const isRefreshing = refreshingId === acc.id;

          return (
            <div
              key={acc.id}
              className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] hover:shadow-[6px_6px_0px_#00F59B] hover:-translate-x-0.5 hover:-translate-y-0.5 transition flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Channel Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-white/10">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={acc.avatar}
                      alt={acc.displayName}
                      className="w-11 h-11 rounded-xl object-cover border-2 border-black shadow-[2px_2px_0px_#fff]"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-black text-white truncate max-w-[130px]">
                          {acc.displayName}
                        </h4>
                        <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                      </div>
                      <p className="text-xs text-[#00F59B] font-mono font-bold">{acc.handle}</p>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                      acc.status === 'connected'
                        ? 'bg-[#00F59B] text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
                        : acc.status === 'needs_refresh'
                        ? 'bg-amber-400 text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
                        : 'bg-rose-500 text-white border-black shadow-[1px_1px_0px_#fff]'
                    }`}
                  >
                    {acc.status === 'connected' ? 'Active & Ready' : acc.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-2 my-3 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-950 border-2 border-white/10">
                    <span className="text-slate-400 block text-[10px] font-black uppercase">Followers</span>
                    <span className="text-sm font-black text-white">
                      {acc.followerCount >= 1000
                        ? `${(acc.followerCount / 1000).toFixed(1)}k`
                        : acc.followerCount}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border-2 border-white/10">
                    <span className="text-slate-400 block text-[10px] font-black uppercase">Eng. Rate</span>
                    <span className="text-sm font-black text-[#00F59B]">{acc.engagementRate}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border-2 border-white/10">
                    <span className="text-slate-400 block text-[10px] font-black uppercase">Reach</span>
                    <span className="text-sm font-black text-white">
                      {(acc.reach30d / 1000).toFixed(0)}k
                    </span>
                  </div>
                </div>

                {/* Token status & sync time */}
                <div className="space-y-1.5 text-xs text-slate-300 py-1 font-medium">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Connection Health:</span>
                    <span className="text-[#00F59B] font-bold">● Healthy (Auto-Refreshing)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Last Synced:</span>
                    <span className="text-slate-200 font-mono text-[11px]">{acc.lastSyncedAt}</span>
                  </div>
                </div>

                {/* Supported API Capabilities */}
                <div className="pt-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                    What You Can Do With This Account:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {acc.capabilities.map((cap, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900 text-slate-200 border border-white/15"
                      >
                        ✓ {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Platform Restrictions Callout */}
                {acc.limitations && acc.limitations.length > 0 && (
                  <div className="mt-2.5 p-2.5 rounded-xl bg-amber-500/10 border-2 border-amber-500/20 text-[11px] text-amber-200 space-y-0.5">
                    <span className="font-black flex items-center gap-1 text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      Platform Rule Note:
                    </span>
                    <ul className="list-disc pl-4 text-slate-300 text-[10px]">
                      {acc.limitations.map((lim, i) => (
                        <li key={i}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t-2 border-white/10 flex items-center justify-between">
                <button
                  onClick={() => handleRefresh(acc.id)}
                  disabled={isRefreshing}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-slate-800 text-slate-200 hover:text-white border-2 border-white/20 hover:border-[#00F59B] transition cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#00F59B]' : ''}`} />
                  <span>{isRefreshing ? 'Syncing...' : 'Sync Data Now'}</span>
                </button>

                <button
                  onClick={() => disconnectAccount(acc.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition cursor-pointer"
                  title="Disconnect Channel"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Connect Placeholder Cards for any channels not yet added */}
        {(['instagram', 'linkedin', 'youtube', 'x', 'tiktok', 'facebook'] as Platform[])
          .filter((p) => !accounts.some((a) => a.platform === p))
          .map((p) => {
            const meta = platformMeta[p];
            return (
              <div
                key={p}
                onClick={() => openConnectFor(p)}
                className="p-6 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#00F59B] bg-slate-900/40 hover:bg-slate-900/80 shadow-[4px_4px_0px_#1e293b] hover:shadow-[4px_4px_0px_#00F59B] transition flex flex-col items-center justify-center text-center space-y-3 cursor-pointer group"
              >
                <div className={`p-4 rounded-2xl ${meta.bg} ${meta.color} border-2 border-black shadow-[2px_2px_0px_#fff] group-hover:scale-110 transition-transform`}>
                  {getPlatformIcon(p, 'w-8 h-8')}
                </div>
                <div>
                  <h4 className="text-sm font-black text-white capitalize">{p}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Click to connect with 1 tap</p>
                </div>
                <button
                  type="button"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] group-hover:-translate-x-0.5 transition"
                >
                  + Connect {p}
                </button>
              </div>
            );
          })}
      </div>

      {/* OAuth Connection Modal */}
      <OAuthConnectModal
        isOpen={isConnectModalOpen}
        onClose={() => setIsConnectModalOpen(false)}
        targetPlatform={targetPlatform}
      />
    </div>
  );
}

