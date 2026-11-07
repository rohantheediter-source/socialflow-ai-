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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Connected Social Channels
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              OAuth 2.0 PKCE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Active integrations for <span className="text-white font-medium">{workspace.name}</span>. Powered by official platform developer APIs.
          </p>
        </div>

        <button
          onClick={() => {
            setTargetPlatform('instagram');
            setIsConnectModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Connect New Channel</span>
        </button>
      </div>

      {/* Security & Password-Free Protocol Notice */}
      <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] flex items-start gap-3">
        <Lock className="w-5 h-5 text-[#00F59B] shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p className="font-semibold text-white">
            Official OAuth 2.0 Security Guarantee — Never Enter Your Passwords Directly
          </p>
          <p className="text-slate-400">
            SocialPilot AI communicates exclusively with official provider APIs (Meta Graph API, Google Identity OAuth, LinkedIn Community Management API, X API v2, TikTok Login Kit). Your login credentials remain strictly between you and the respective social platform.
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
              className="p-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] hover:border-white/[0.15] transition flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Channel Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={acc.avatar}
                      alt={acc.displayName}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-white truncate max-w-[130px]">
                          {acc.displayName}
                        </h4>
                        <PlatformBadge platform={acc.platform} showLabel={false} size="sm" />
                      </div>
                      <p className="text-xs text-slate-400 font-mono">{acc.handle}</p>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      acc.status === 'connected'
                        ? 'bg-[#00F59B]/10 text-[#00F59B] border border-[#00F59B]/20'
                        : acc.status === 'needs_refresh'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {acc.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-2 my-3 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-white/[0.04]">
                    <span className="text-slate-500 block text-[10px] uppercase">Followers</span>
                    <span className="text-sm font-bold text-white">
                      {acc.followerCount >= 1000
                        ? `${(acc.followerCount / 1000).toFixed(1)}k`
                        : acc.followerCount}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-white/[0.04]">
                    <span className="text-slate-500 block text-[10px] uppercase">Eng. Rate</span>
                    <span className="text-sm font-bold text-[#00F59B]">{acc.engagementRate}%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-white/[0.04]">
                    <span className="text-slate-500 block text-[10px] uppercase">Reach (30d)</span>
                    <span className="text-sm font-bold text-white">
                      {(acc.reach30d / 1000).toFixed(0)}k
                    </span>
                  </div>
                </div>

                {/* Token status & sync time */}
                <div className="space-y-1 text-[11px] text-slate-400 py-1">
                  <div className="flex justify-between">
                    <span>Token Expiration:</span>
                    <span className="text-slate-200 font-mono">{acc.tokenExpiresAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Telemetry Sync:</span>
                    <span className="text-slate-200 font-mono">{acc.lastSyncedAt}</span>
                  </div>
                </div>

                {/* Supported API Capabilities */}
                <div className="pt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    API Supported Features
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {acc.capabilities.map((cap, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Platform Restrictions Callout */}
                {acc.limitations && acc.limitations.length > 0 && (
                  <div className="mt-2 p-2 rounded-lg bg-amber-500/5 border border-amber-500/15 text-[10px] text-amber-300 space-y-0.5">
                    <span className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Platform API Constraints:
                    </span>
                    <ul className="list-disc pl-3 text-slate-400">
                      {acc.limitations.map((lim, i) => (
                        <li key={i}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <button
                  onClick={() => handleRefresh(acc.id)}
                  disabled={isRefreshing}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white border border-white/[0.08] transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#00F59B]' : ''}`} />
                  <span>{isRefreshing ? 'Refreshing Token...' : 'Refresh Token'}</span>
                </button>

                <button
                  onClick={() => disconnectAccount(acc.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition"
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
                className="p-6 rounded-2xl border border-dashed border-white/[0.12] hover:border-[#00F59B]/50 bg-slate-900/30 hover:bg-slate-900/60 transition flex flex-col items-center justify-center text-center space-y-3 cursor-pointer group"
              >
                <div className={`p-4 rounded-2xl ${meta.bg} ${meta.color} group-hover:scale-110 transition-transform`}>
                  {getPlatformIcon(p, 'w-8 h-8')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white capitalize">{p}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Not connected to this workspace</p>
                </div>
                <button
                  type="button"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 group-hover:bg-[#00F59B]/90 transition"
                >
                  + Authorize via OAuth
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

