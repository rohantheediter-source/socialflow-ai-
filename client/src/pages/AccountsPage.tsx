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
  CheckCircle2,
  Zap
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
          <h2 className="text-2xl font-black tracking-tight text-white">My Social Channels</h2>
          <p className="text-xs text-slate-300 font-medium mt-0.5">
            Connect your accounts once. When you click publish, SocialFlow broadcasts your video automatically.
          </p>
        </div>

        <button
          onClick={() => setShowConnectModal(true)}
          className="px-4 py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center gap-1.5 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Connect New Account</span>
        </button>
      </div>

      {/* Security Banner */}
      <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-4 shadow-[4px_4px_0px_#38BDF8] flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2.5 text-xs font-bold text-white">
          <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
          <span>Official OAuth 2.0 Direct Integration (Instagram, YouTube, LinkedIn, X, Facebook)</span>
        </div>
        <span className="text-[10px] font-black px-2.5 py-1 rounded bg-[#38BDF8] text-black border border-black shadow-[1px_1px_0px_#FFF]">
          BANK-LEVEL SECURITY
        </span>
      </div>

      {/* Connected Accounts Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-5 shadow-[4px_4px_0px_#00F59B] flex flex-col justify-between hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
          >
            <div>
              {/* Account Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={acc.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120'}
                    alt={acc.displayName}
                    className="w-11 h-11 rounded-xl object-cover border-2 border-black shadow-[2px_2px_0px_#FFF]"
                  />
                  <div>
                    <h4 className="text-sm font-black text-white leading-tight">{acc.displayName}</h4>
                    <span className="text-xs text-slate-400 font-mono font-semibold">{acc.handle}</span>
                  </div>
                </div>

                <PlatformBadge platform={acc.platform} />
              </div>

              {/* Account Stats */}
              <div className="grid grid-cols-3 gap-2 py-3 border-y-2 border-[#1E293B] my-3 text-center bg-[#141E34] rounded-xl">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Followers</span>
                  <span className="text-sm font-black text-white">{acc.followerCount.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">30d Reach</span>
                  <span className="text-sm font-black text-white">{(acc.reach30d / 1000).toFixed(0)}k</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Engagement</span>
                  <span className="text-sm font-black text-[#00F59B] font-mono">{acc.engagementRate}%</span>
                </div>
              </div>

              {/* Status */}
              <div className="text-xs text-slate-300 font-medium space-y-1.5 pt-1">
                <div className="flex items-center justify-between">
                  <span>Status:</span>
                  <span className="text-[#00F59B] flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Connected & Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 pt-3 border-t-2 border-[#1E293B] flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500">Channel ID: {acc.id.slice(0, 10)}</span>
              <button
                onClick={() => handleDisconnect(acc.id, acc.handle)}
                className="px-2 py-1 rounded bg-[#F43F5E]/20 text-[#F43F5E] hover:bg-[#F43F5E] hover:text-white border border-[#F43F5E] text-xs font-bold transition-all flex items-center gap-1"
                title="Disconnect Account"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Disconnect</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Connect Account Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0F172A] border-2 border-[#00F59B] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-[6px_6px_0px_#00F59B]">
            <div className="flex items-center justify-between border-b-2 border-[#1E293B] pb-3">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Connect Social Channel</h3>
              <button
                onClick={() => setShowConnectModal(false)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-white mb-2">1. Choose Platform</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['instagram', 'youtube', 'linkedin', 'x', 'facebook'] as SocialPlatform[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedPlatform(p)}
                      className={`p-2.5 rounded-xl border-2 text-left flex items-center gap-2 transition-all ${
                        selectedPlatform === p
                          ? 'bg-[#141E34] border-[#00F59B] text-white shadow-[2px_2px_0px_#00F59B] font-extrabold'
                          : 'border-[#1E293B] text-slate-400 hover:bg-[#1E293B]'
                      }`}
                    >
                      <PlatformBadge platform={p} showLabel={false} size="sm" />
                      <span className="capitalize text-xs">{p === 'x' ? 'X (Twitter)' : p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-white mb-1">2. Account Handle</label>
                <input
                  type="text"
                  required
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  placeholder="@yourbrand"
                  className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00F59B] font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-white mb-1">3. Display Name (Optional)</label>
                <input
                  type="text"
                  value={displayNameInput}
                  onChange={(e) => setDisplayNameInput(e.target.value)}
                  placeholder="e.g. My Awesome Channel"
                  className="w-full bg-[#0B1120] border-2 border-[#1E293B] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00F59B] font-semibold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t-2 border-[#1E293B]">
                <button
                  type="button"
                  onClick={() => setShowConnectModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#00F59B] text-black font-black rounded-xl text-xs border border-black shadow-[2px_2px_0px_#FFF] hover:translate-x-[-1px] active:translate-x-[1px] transition-all"
                >
                  Connect Channel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
