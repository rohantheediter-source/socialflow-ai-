import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  AlertTriangle,
  Lock,
  Info,
  Check,
  AlertCircle
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { SocialAccount, SocialPlatform, ServiceStatus } from '../types';

interface PlatformOAuthConfig {
  platform: SocialPlatform;
  name: string;
  configured: boolean;
  requiredEnvVars: string[];
  documentationUrl: string;
  scopes: string[];
  authUrl: string | null;
}

export const AccountsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [platformConfigs, setPlatformConfigs] = useState<Record<string, PlatformOAuthConfig>>({});
  const [, setServiceStatus] = useState<Record<string, ServiceStatus>>({});
  const [loading, setLoading] = useState(true);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('instagram');
  const [connectTab, setConnectTab] = useState<'oauth' | 'manual'>('oauth');
  const [handleInput, setHandleInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [actionNotice, setActionNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [reconnectingId, setReconnectingId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  useEffect(() => {
    loadAccounts();
    // Check URL params for OAuth return status
    const params = new URLSearchParams(window.location.search);
    if (params.get('connected')) {
      setActionNotice({ type: 'success', text: `Successfully connected ${params.get('connected')?.toUpperCase()} account!` });
      window.history.replaceState({}, '', window.location.pathname);
    } else if (params.get('error')) {
      setActionNotice({ type: 'error', text: `OAuth Error: ${params.get('error')}` });
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      const data = await ApiClient.getAccounts();
      setAccounts(data.accounts || []);
      setPlatformConfigs(data.platforms || {});
      setServiceStatus(data.serviceIntegrations || {});
    } catch (err) {
      console.error('Failed to load accounts:', err);
    } finally {
      setLoading(false);
    }
  };

  const openConnectModal = (platform: SocialPlatform = 'instagram') => {
    setSelectedPlatform(platform);
    setConnectTab('manual'); // Default to sandbox tab for easy channel connection
    setHandleInput('');
    setDisplayNameInput('');
    setModalError(null);
    setIsConnecting(false);
    setShowConnectModal(true);
  };

  const handleManualConnect = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    const cleanHandle = handleInput.trim();
    if (!cleanHandle) {
      setModalError('Please enter an account handle (e.g. @channel_handle).');
      return;
    }

    const formattedHandle = cleanHandle.startsWith('@') ? cleanHandle : `@${cleanHandle}`;
    const cleanDisplayName = displayNameInput.trim() || formattedHandle.replace(/^@/, '');

    try {
      setIsConnecting(true);
      setModalError(null);

      await ApiClient.connectAccount({
        platform: selectedPlatform,
        handle: formattedHandle,
        displayName: cleanDisplayName,
        isDeveloperSandbox: true
      });

      setHandleInput('');
      setDisplayNameInput('');
      setModalError(null);
      setShowConnectModal(false);

      setActionNotice({
        type: 'success',
        text: `Connected ${selectedPlatform.toUpperCase()} sandbox channel (${formattedHandle}) successfully.`
      });
      setTimeout(() => setActionNotice(null), 4000);

      await loadAccounts();
    } catch (err: any) {
      console.error('Error connecting sandbox account:', err);
      const errMsg = err?.message || 'Failed to connect sandbox channel. Please try again.';
      setModalError(errMsg);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleReconnect = async (id: string, handle: string) => {
    try {
      setReconnectingId(id);
      await ApiClient.reconnectAccount(id);
      setActionNotice({ type: 'success', text: `Reconnected & synced ${handle} successfully.` });
      setTimeout(() => setActionNotice(null), 3000);
      loadAccounts();
    } catch (err: any) {
      setActionNotice({ type: 'error', text: err.message || 'Error reconnecting account' });
    } finally {
      setReconnectingId(null);
    }
  };

  const handleDisconnect = async (id: string, handle: string) => {
    if (!confirm(`Are you sure you want to disconnect ${handle}? Stored credentials will be wiped immediately.`)) return;
    try {
      await ApiClient.disconnectAccount(id);
      setActionNotice({ type: 'success', text: `Disconnected ${handle}.` });
      setTimeout(() => setActionNotice(null), 3000);
      loadAccounts();
    } catch (err: any) {
      setActionNotice({ type: 'error', text: err.message || 'Error disconnecting account' });
    }
  };

  const currentPlatformConfig = platformConfigs[selectedPlatform];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FF]">Social Media Connections</h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Connect Instagram, Facebook, YouTube, and LinkedIn via official OAuth APIs with AES-256 token encryption.
          </p>
        </div>

        <button
          onClick={() => openConnectModal('instagram')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 active:scale-95 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-[0_2px_12px_rgba(71,123,255,0.3)] transition-all self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Connect Social Channel</span>
        </button>
      </div>

      {/* Action Notification Toast */}
      {actionNotice && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${
            actionNotice.type === 'success'
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {actionNotice.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
            <span>{actionNotice.text}</span>
          </div>
          <button onClick={() => setActionNotice(null)} className="text-[#94A3B8] hover:text-[#F5F7FF]">✕</button>
        </div>
      )}

      {/* Security & Token Vault Banner */}
      <div className="glass-card rounded-2xl p-4 border border-[#1F2E47] flex items-center justify-between flex-wrap gap-3 bg-gradient-to-r from-[#477BFF]/10 via-[#151F30] to-[#9B6DFF]/10">
        <div className="flex items-center gap-3 text-xs font-semibold text-[#F5F7FF]">
          <div className="w-8 h-8 rounded-lg bg-[#477BFF]/20 flex items-center justify-center border border-[#477BFF]/30 text-[#26D9E8]">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <span>Official OAuth 2.0 Integrations with AES-256-GCM Vault</span>
            <p className="text-[11px] text-[#94A3B8] font-normal">
              Access tokens are encrypted at rest on the backend and are never exposed to browser client code.
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-[#26D9E8]/15 text-[#26D9E8] border border-[#26D9E8]/30">
          ENTERPRISE AES-256
        </span>
      </div>

      {/* Supported Platforms Status Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(['instagram', 'facebook', 'youtube', 'linkedin'] as SocialPlatform[]).map((p) => {
          const cfg = platformConfigs[p];
          const connectedCount = accounts.filter((a) => a.platform === p).length;
          return (
            <div
              key={p}
              className="p-4 rounded-xl bg-[#151F30]/80 border border-[#1F2E47] flex flex-col justify-between space-y-2 hover:border-[#477BFF]/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <PlatformBadge platform={p} size="sm" />
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold uppercase ${
                    connectedCount > 0
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : cfg?.configured
                      ? 'bg-[#26D9E8]/15 text-[#26D9E8] border border-[#26D9E8]/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {connectedCount > 0 ? `${connectedCount} Connected` : cfg?.configured ? 'OAuth Ready' : 'Credentials Req'}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#F5F7FF] block capitalize">
                  {p === 'x' ? 'X (Twitter)' : p}
                </span>
                <span className="text-[10px] text-[#94A3B8] block">
                  {cfg?.configured ? 'Live Developer App' : 'Config required in .env'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Connected Accounts Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-[#F5F7FF] uppercase tracking-wider">
            Connected Accounts ({accounts.length})
          </h3>
          <span className="text-[11px] text-[#94A3B8]">Tenant Workspace Data Isolation Active</span>
        </div>

        {accounts.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 border border-[#1F2E47] text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1B283F] flex items-center justify-center mx-auto text-[#26D9E8]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#F5F7FF]">No Social Accounts Connected Yet</h4>
            <p className="text-xs text-[#94A3B8] max-w-md mx-auto">
              Connect your Instagram, Facebook, YouTube, or LinkedIn accounts using official OAuth to enable autonomous multi-agent scheduling and real-time telemetry.
            </p>
            <button
              onClick={() => openConnectModal('instagram')}
              className="px-4 py-2 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 text-white font-bold rounded-xl text-xs inline-flex items-center gap-2 mt-2"
            >
              <Plus className="w-4 h-4" />
              <span>Connect First Channel</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {accounts.map((acc) => (
              <div
                key={acc.id}
                className="glass-card rounded-2xl p-5 border border-[#1F2E47] hover:border-[#477BFF]/50 hover:shadow-[0_4px_20px_rgba(71,123,255,0.15)] transition-all flex flex-col justify-between group bg-[#151F30]/90"
              >
                <div>
                  {/* Account Top Row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={acc.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120'}
                          alt={acc.displayName}
                          className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#477BFF]/40"
                        />
                        <div
                          className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#151F30] ${
                            acc.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#F5F7FF] leading-tight">{acc.displayName}</h4>
                        <span className="text-xs text-[#94A3B8] font-mono">{acc.handle}</span>
                      </div>
                    </div>

                    <PlatformBadge platform={acc.platform} />
                  </div>

                  {/* Account Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#1F2E47] my-3 text-center bg-[#101827]/70 rounded-xl">
                    <div>
                      <span className="text-[10px] text-[#94A3B8] block font-medium uppercase tracking-wider">Followers</span>
                      <span className="text-sm font-bold text-[#F5F7FF]">{acc.followerCount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#94A3B8] block font-medium uppercase tracking-wider">30d Reach</span>
                      <span className="text-sm font-bold text-[#F5F7FF]">{(acc.reach30d / 1000).toFixed(0)}k</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#94A3B8] block font-medium uppercase tracking-wider">Engagement</span>
                      <span className="text-sm font-bold text-[#26D9E8] font-mono">{acc.engagementRate}%</span>
                    </div>
                  </div>

                  {/* Status row */}
                  <div className="text-xs text-[#94A3B8] font-medium space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span>OAuth Status:</span>
                      {acc.status === 'connected' ? (
                        <span className="text-emerald-400 flex items-center gap-1.5 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Connected & Synced
                        </span>
                      ) : (
                        <span className="text-amber-400 flex items-center gap-1.5 font-semibold text-[11px]">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Needs Reconnect
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions Row */}
                <div className="mt-4 pt-3 border-t border-[#1F2E47] flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleReconnect(acc.id, acc.handle)}
                    disabled={reconnectingId === acc.id}
                    className="px-2.5 py-1.5 rounded-lg bg-[#1B283F] hover:bg-[#1F2E47] text-[#26D9E8] border border-[#26D9E8]/30 text-xs font-semibold transition-all flex items-center gap-1.5"
                    title="Reconnect & Refresh Sync"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${reconnectingId === acc.id ? 'animate-spin' : ''}`} />
                    <span>Reconnect</span>
                  </button>

                  <button
                    onClick={() => handleDisconnect(acc.id, acc.handle)}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white border border-rose-500/20 text-xs font-semibold transition-all flex items-center gap-1.5"
                    title="Disconnect Channel"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Disconnect</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Connect Account Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-card border border-[#477BFF]/40 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl bg-[#101827]">
            <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[#F5F7FF] tracking-wide">Connect Social Channel</h3>
                <p className="text-[11px] text-[#94A3B8]">Select a platform and choose sandbox or OAuth connection.</p>
              </div>
              <button
                onClick={() => {
                  setShowConnectModal(false);
                  setModalError(null);
                }}
                className="text-[#94A3B8] hover:text-[#F5F7FF] font-bold text-sm w-7 h-7 rounded-lg hover:bg-[#151F30] flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Platform Selector Grid */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FF] mb-2">1. Select Target Platform</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['instagram', 'facebook', 'youtube', 'linkedin'] as SocialPlatform[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setSelectedPlatform(p);
                      setModalError(null);
                    }}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                      selectedPlatform === p
                        ? 'bg-gradient-to-r from-[#477BFF]/25 to-[#9B6DFF]/25 border-[#477BFF] text-[#F5F7FF] shadow-sm font-bold'
                        : 'border-[#1F2E47] bg-[#151F30]/60 text-[#94A3B8] hover:text-[#F5F7FF]'
                    }`}
                  >
                    <PlatformBadge platform={p} showLabel={false} size="sm" />
                    <span className="capitalize text-xs font-semibold">{p}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Connection Mode Tabs */}
            <div className="flex border-b border-[#1F2E47]">
              <button
                type="button"
                onClick={() => {
                  setConnectTab('manual');
                  setModalError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold border-b-2 transition-all ${
                  connectTab === 'manual'
                    ? 'border-[#477BFF] text-[#26D9E8]'
                    : 'border-transparent text-[#94A3B8] hover:text-[#F5F7FF]'
                }`}
              >
                Developer Test / Sandbox
              </button>
              <button
                type="button"
                onClick={() => {
                  setConnectTab('oauth');
                  setModalError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold border-b-2 transition-all ${
                  connectTab === 'oauth'
                    ? 'border-[#477BFF] text-[#26D9E8]'
                    : 'border-transparent text-[#94A3B8] hover:text-[#F5F7FF]'
                }`}
              >
                Official OAuth 2.0 Direct
              </button>
            </div>

            {/* Tab: OAuth Direct */}
            {connectTab === 'oauth' && (
              <div className="space-y-4 py-2">
                {currentPlatformConfig?.configured && currentPlatformConfig.authUrl ? (
                  <div className="space-y-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Developer Credentials Configured for {currentPlatformConfig.name}</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8]">
                      Clicking below will initiate the official OAuth authorization flow with requested scopes:
                    </p>
                    <div className="flex flex-wrap gap-1 font-mono text-[10px] text-[#26D9E8]">
                      {currentPlatformConfig.scopes.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded bg-[#101827] border border-[#1F2E47]">
                          {s.split('/').pop()}
                        </span>
                      ))}
                    </div>

                    <a
                      href={currentPlatformConfig.authUrl}
                      className="w-full py-2.5 px-4 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-[0_2px_12px_rgba(71,123,255,0.3)] mt-3 transition-all"
                    >
                      <span>Authorize with {selectedPlatform.toUpperCase()}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="space-y-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span>Developer App Approval / API Credentials Required</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                      To enable live browser OAuth redirection, configure your developer app keys in your backend <code className="text-[#26D9E8] font-mono">.env</code> file:
                    </p>
                    <div className="p-2.5 rounded-lg bg-[#080D18] border border-[#1F2E47] font-mono text-[11px] text-[#26D9E8] space-y-1">
                      {currentPlatformConfig?.requiredEnvVars.map((v) => (
                        <div key={v}>• {v}=&lt;your_{selectedPlatform}_credential&gt;</div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <a
                        href={currentPlatformConfig?.documentationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-bold text-[#26D9E8] hover:underline flex items-center gap-1"
                      >
                        <span>Official {selectedPlatform.toUpperCase()} Dev Console</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setConnectTab('manual');
                          setModalError(null);
                        }}
                        className="text-[11px] font-bold text-[#9B6DFF] hover:underline"
                      >
                        Use Sandbox Test Instead →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Developer Sandbox / Test Credential */}
            {connectTab === 'manual' && (
              <form onSubmit={handleManualConnect} className="space-y-4 py-2">
                <div className="p-3 rounded-xl bg-[#151F30] border border-[#1F2E47] text-[11px] text-[#94A3B8] flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#26D9E8] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Developer Sandbox Mode:</strong> Allows testing UI flows, channel switching, and scheduling telemetry without waiting for production platform app approval. Tokens are securely encrypted with AES-256.
                  </span>
                </div>

                {/* In-Modal Error Alert Banner */}
                {modalError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span className="flex-1 font-medium">{modalError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">
                    Account Handle <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isConnecting}
                    value={handleInput}
                    onChange={(e) => {
                      setHandleInput(e.target.value);
                      if (modalError) setModalError(null);
                    }}
                    placeholder={`e.g. @${selectedPlatform}_studio`}
                    className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] font-mono focus:outline-none focus:border-[#477BFF] disabled:opacity-50"
                  />
                  <p className="text-[10px] text-[#94A3B8] mt-1">
                    Prepend with @ or enter handle directly (e.g. @{selectedPlatform}_creator).
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">
                    Channel Display Name <span className="text-[#94A3B8] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    disabled={isConnecting}
                    value={displayNameInput}
                    onChange={(e) => setDisplayNameInput(e.target.value)}
                    placeholder={`e.g. My ${selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1)} Channel`}
                    className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF] disabled:opacity-50"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-2 border-t border-[#1F2E47]">
                  <button
                    type="button"
                    disabled={isConnecting}
                    onClick={() => {
                      setShowConnectModal(false);
                      setModalError(null);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FF] transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isConnecting}
                    onClick={handleManualConnect}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 active:scale-95 text-white font-bold rounded-xl text-xs shadow-[0_2px_12px_rgba(71,123,255,0.3)] flex items-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isConnecting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Connecting Channel...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Connect Channel</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
