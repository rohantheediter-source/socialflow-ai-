import React, { useState, useEffect } from 'react';
import {
  Sliders,
  Key,
  CheckCircle2,
  Save,
  User as UserIcon,
  Lock,
  LogOut,
  ShieldCheck,
  Building2,
  AlertCircle
} from 'lucide-react';
import { ApiClient } from '../api/client';
import { ServiceStatus } from '../types';
import { useAuth } from '../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user, workspace, refreshProfile, logout, updateUserProfile } = useAuth();

  // Profile Form States
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Workspace Form States
  const [name, setName] = useState(workspace?.name || '');
  const [industry, setIndustry] = useState(workspace?.industry || '');
  const [brandVoice, setBrandVoice] = useState(workspace?.brandVoice || '');
  const [primaryColor, setPrimaryColor] = useState(workspace?.primaryColor || '#477BFF');
  const [targetAudience, setTargetAudience] = useState(workspace?.targetAudience || '');
  const [hashtagsStr, setHashtagsStr] = useState(workspace?.defaultHashtags?.join(', ') || '');
  const [serviceStatus, setServiceStatus] = useState<Record<string, ServiceStatus>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setAvatarUrl(user.avatarUrl || '');
    }
    loadSettings();
  }, [workspace, user]);

  const loadSettings = async () => {
    try {
      const data = await ApiClient.getSettings();
      if (data.workspace) {
        setName(data.workspace.name);
        setIndustry(data.workspace.industry);
        setBrandVoice(data.workspace.brandVoice);
        setPrimaryColor(data.workspace.primaryColor || '#477BFF');
        setTargetAudience(data.workspace.targetAudience);
        setHashtagsStr(data.workspace.defaultHashtags?.join(', ') || '');
      }
      setServiceStatus(data.serviceStatus || {});
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileSuccess(null);
    setPasswordError(null);

    try {
      await updateUserProfile(fullName, avatarUrl);

      // If user provided password change
      if (currentPassword && newPassword) {
        await ApiClient.changePassword({ currentPassword, newPassword });
        setCurrentPassword('');
        setNewPassword('');
      }

      setProfileSuccess('Profile & security updated successfully!');
      setTimeout(() => setProfileSuccess(null), 3000);
    } catch (err: any) {
      setPasswordError(err.message || 'Profile update failed.');
    } finally {
      setProfileSaving(false);
    }
  };

  const handleSaveWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      const tags = hashtagsStr.split(',').map((t) => t.trim()).filter(Boolean);
      await ApiClient.updateSettings({
        name,
        industry,
        brandVoice,
        primaryColor,
        targetAudience,
        defaultHashtags: tags
      });
      await refreshProfile();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err: any) {
      alert(err.message || 'Settings update failed');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F7FF]">Account & Workspace Settings</h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Manage your personal profile, credentials, brand parameters, and inspect external integrations.
          </p>
        </div>

        <button
          onClick={logout}
          className="px-3.5 py-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white border border-rose-500/20 text-xs font-bold transition-all flex items-center gap-2 self-start"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* User Profile & Account Settings Form */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-glass-card space-y-5 bg-[#151F30]/90">
            <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
              <h3 className="text-sm font-bold text-[#F5F7FF] flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-[#26D9E8]" />
                <span>Personal Profile & Security</span>
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#477BFF]/15 text-[#26D9E8] border border-[#477BFF]/30">
                ROLE: {user?.role?.toUpperCase() || 'OWNER'}
              </span>
            </div>

            {profileSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{profileSuccess}</span>
              </div>
            )}

            {passwordError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <span>{passwordError}</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Avatar Preview */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <img
                  src={avatarUrl || user?.avatarUrl || 'https://api.dicebear.com/7.x/shapes/svg?seed=Alex'}
                  alt="Avatar"
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#477BFF]/40"
                />
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#F5F7FF] block">{user?.fullName}</span>
                  <span className="text-[11px] font-mono text-[#94A3B8]">{user?.email}</span>
                  <div className="flex items-center gap-1.5 mt-1 text-[10px] text-emerald-400 font-medium">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Supabase Auth Session Active</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full bg-[#101827]/60 border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#64748B] font-mono cursor-not-allowed"
                />
              </div>

              {/* Password Change Sub-section */}
              <div className="pt-2 border-t border-[#1F2E47] space-y-3">
                <h4 className="text-xs font-bold text-[#F5F7FF] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#26D9E8]" />
                  <span>Update Password (Optional)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#94A3B8] mb-1">Current Password</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3 py-2 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#94A3B8] mb-1">New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3 py-2 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#1F2E47] flex justify-end">
                <button
                  type="submit"
                  disabled={profileSaving}
                  className="px-4 py-2 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-[0_2px_10px_rgba(71,123,255,0.3)]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{profileSaving ? 'Updating...' : 'Save Profile Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Workspace Brand Profile Form */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-glass-card space-y-4 bg-[#151F30]/90">
            <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
              <h3 className="text-sm font-bold text-[#F5F7FF] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#26D9E8]" />
                <span>Workspace Profile & Brand Identity</span>
              </h3>
              <span className="text-[10px] font-mono text-[#64748B]">TENANT: {workspace?.id?.slice(0, 10)}</span>
            </div>

            <form onSubmit={handleSaveWorkspace} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Workspace Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Industry / Niche</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g. Technology & AI"
                    className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] focus:outline-none focus:border-[#477BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Brand Accent Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-10 h-10 rounded-xl border border-[#1F2E47] bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-28 bg-[#101827] border border-[#1F2E47] rounded-xl px-3 py-2.5 text-xs text-[#F5F7FF] font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Brand Voice Guidelines</label>
                <textarea
                  rows={2}
                  value={brandVoice}
                  onChange={(e) => setBrandVoice(e.target.value)}
                  placeholder="e.g. Authoritative, educational, sharp narrative hooks"
                  className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] resize-none focus:outline-none focus:border-[#477BFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FF] mb-1.5">Default Brand Hashtags</label>
                <input
                  type="text"
                  value={hashtagsStr}
                  onChange={(e) => setHashtagsStr(e.target.value)}
                  placeholder="#SocialFlowAI, #AITools, #Tech"
                  className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7FF] font-mono focus:outline-none focus:border-[#477BFF]"
                />
              </div>

              <div className="pt-2 border-t border-[#1F2E47] flex items-center justify-between">
                {saveSuccess ? (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Workspace updated!
                  </span>
                ) : <span />}

                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-4 py-2 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] hover:brightness-110 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-[0_2px_10px_rgba(71,123,255,0.3)]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSaving ? 'Saving...' : 'Save Workspace'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Integration Credentials Status Inspector */}
        <div className="lg:col-span-12 glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-glass-card space-y-4 bg-[#151F30]/90">
          <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
            <h3 className="text-xs font-bold text-[#F5F7FF] uppercase tracking-wider flex items-center gap-2">
              <Key className="w-4 h-4 text-[#26D9E8]" />
              <span>Service Integrations & API Credentials Telemetry</span>
            </h3>
            <span className="text-[10px] text-[#64748B] font-mono">Backend Secure Vault</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(serviceStatus).map(([key, item]) => (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-[#101827] border border-[#1F2E47] text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#F5F7FF]">{item.service}</span>
                  <span
                    className={`text-[9px] px-2.5 py-0.5 rounded-full font-mono font-semibold uppercase ${
                      item.configured
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.configured ? 'Configured' : 'Credentials Required'}
                  </span>
                </div>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">{item.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
