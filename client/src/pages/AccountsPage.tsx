import React, { useState, useEffect } from 'react';
import {
  Share2,
  Plus,
  Trash2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Users,
  Eye,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { SocialAccount, SocialPlatform, ServiceStatus } from '../types';

export const AccountsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [serviceStatus, setServiceStatus] = useState<Record<string, ServiceStatus>>({});
  const [loading, setLoading] = useState(true);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('instagram');
  const [handleInput, setHandleInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      const data = await ApiClient.getAccounts();
      setAccounts(data.accounts || []);
      setServiceStatus(data.serviceIntegrations || {});
    } catch (err) {
      console.error('Failed to load accounts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleInput) return;
    try {
      await ApiClient.connectAccount({
        platform: selectedPlatform,
        handle: handleInput,
        displayName: displayNameInput || handleInput
      });
      setHandleInput('');
      setDisplayNameInput('');
      setShowConnectModal(false);
      loadAccounts();
    } catch (err: any) {
      alert(err.message || 'Error connecting account');
    }
  };

  const handleDisconnect = async (id: string, handle: string) => {
    if (!confirm(`Are you sure you want to disconnect ${handle}?`)) return;
    try {
      await ApiClient.disconnectAccount(id);
      loadAccounts();
    } catch (err: any) {
      alert(err.message || 'Error disconnecting account');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Connected Social Accounts</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Manage your official OAuth 2.0 social integrations and platform credentials across channels.
          </p>
        </div>

        <button
          onClick={() => setShowConnectModal(true)}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Connect Social Channel</span>
        </button>
      </div>

      {/* Official Credentials Status Inspector Banner */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-white">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>OAuth 2.0 & API Key Gateway Configuration</span>
        </div>
        <p className="text-[11px] text-sf-dim mb-3">
          SocialFlow AI communicates with official platform APIs. Configure API keys in Settings or .env for live production dispatch.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {['meta', 'youtube', 'linkedin', 'twitter'].map((srv) => {
            const status = serviceStatus[srv];
            const isConfigured = status?.configured;

            return (
              <div
                key={srv}
                className="p-2.5 rounded bg-sf-subtle border border-sf-border text-xs flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white capitalize">{srv === 'twitter' ? 'X (Twitter)' : srv}</span>
                  <span className={`w-2 h-2 rounded-full ${isConfigured ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                </div>
                <span className="text-[10px] text-sf-dim mt-2 truncate">
                  {isConfigured ? 'API Credentials Verified' : 'Dev Sandbox / Unconfigured'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Connected Accounts Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="bg-sf-surface border border-sf-border rounded-lg p-5 flex flex-col justify-between hover:border-sf-border/80 transition-colors"
          >
            <div>
              {/* Account Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={acc.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120'}
                    alt={acc.displayName}
                    className="w-10 h-10 rounded-full object-cover border border-sf-border"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-white leading-tight">{acc.displayName}</h4>
                    <span className="text-xs text-sf-muted font-mono">{acc.handle}</span>
                  </div>
                </div>

                <PlatformBadge platform={acc.platform} />
              </div>

              {/* Account Stats */}
              <div className="grid grid-cols-3 gap-2 py-3 border-y border-sf-border my-3 text-center">
                <div>
                  <span className="text-xs text-sf-dim block">Followers</span>
                  <span className="text-sm font-bold text-white">{acc.followerCount.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-xs text-sf-dim block">30d Reach</span>
                  <span className="text-sm font-bold text-white">{(acc.reach30d / 1000).toFixed(0)}k</span>
                </div>
                <div>
                  <span className="text-xs text-sf-dim block">Engagement</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">{acc.engagementRate}%</span>
                </div>
              </div>

              {/* Scopes & Status */}
              <div className="text-[11px] text-sf-dim space-y-1">
                <div className="flex items-center justify-between">
                  <span>Connection:</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Official OAuth 2.0
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Last Synced:</span>
                  <span>{new Date(acc.lastSyncedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 pt-3 border-t border-sf-border flex items-center justify-between">
              <span className="text-[10px] font-mono text-sf-dim">ID: {acc.id}</span>
              <button
                onClick={() => handleDisconnect(acc.id, acc.handle)}
                className="p-1.5 rounded hover:bg-rose-500/10 text-sf-dim hover:text-rose-400 transition-colors"
                title="Disconnect Account"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Connect Account Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-sf-surface border border-sf-border rounded-lg max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-sf-border pb-3">
              <h3 className="text-sm font-semibold text-white">Connect New Social Channel</h3>
              <button
                onClick={() => setShowConnectModal(false)}
                className="text-sf-dim hover:text-white text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1.5">Social Platform</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['instagram', 'youtube', 'linkedin', 'x', 'facebook'] as SocialPlatform[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedPlatform(p)}
                      className={`p-2 rounded text-xs border text-left flex items-center gap-1.5 ${
                        selectedPlatform === p
                          ? 'bg-sf-subtle border-blue-500 text-white font-semibold'
                          : 'border-sf-border text-sf-muted hover:bg-sf-hover'
                      }`}
                    >
                      <PlatformBadge platform={p} showLabel={false} size="sm" />
                      <span className="capitalize">{p === 'x' ? 'X (Twitter)' : p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Account Handle</label>
                <input
                  type="text"
                  required
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  placeholder="@yourchannel or company/brand"
                  className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Display Name (Optional)</label>
                <input
                  type="text"
                  value={displayNameInput}
                  onChange={(e) => setDisplayNameInput(e.target.value)}
                  placeholder="e.g. SocialFlow HQ"
                  className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-sf-border">
                <button
                  type="button"
                  onClick={() => setShowConnectModal(false)}
                  className="px-3 py-1.5 rounded text-xs text-sf-muted hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold"
                >
                  Authorize & Connect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

