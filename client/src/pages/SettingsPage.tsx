import React, { useState, useEffect } from 'react';
import {
  Settings,
  Shield,
  Key,
  Globe,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Save,
  Palette
} from 'lucide-react';
import { ApiClient } from '../api/client';
import { Workspace, ServiceStatus } from '../types';
import { useAuth } from '../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { workspace, refreshProfile } = useAuth();
  const [name, setName] = useState(workspace?.name || '');
  const [industry, setIndustry] = useState(workspace?.industry || '');
  const [brandVoice, setBrandVoice] = useState(workspace?.brandVoice || '');
  const [primaryColor, setPrimaryColor] = useState(workspace?.primaryColor || '#3B82F6');
  const [targetAudience, setTargetAudience] = useState(workspace?.targetAudience || '');
  const [hashtagsStr, setHashtagsStr] = useState(workspace?.defaultHashtags?.join(', ') || '');
  const [serviceStatus, setServiceStatus] = useState<Record<string, ServiceStatus>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, [workspace]);

  const loadSettings = async () => {
    try {
      const data = await ApiClient.getSettings();
      if (data.workspace) {
        setName(data.workspace.name);
        setIndustry(data.workspace.industry);
        setBrandVoice(data.workspace.brandVoice);
        setPrimaryColor(data.workspace.primaryColor || '#3B82F6');
        setTargetAudience(data.workspace.targetAudience);
        setHashtagsStr(data.workspace.defaultHashtags?.join(', ') || '');
      }
      setServiceStatus(data.serviceStatus || {});
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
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
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Workspace & Service Settings</h2>
        <p className="text-xs text-sf-muted mt-0.5">
          Configure your private tenant workspace, tune brand voice guidelines, and inspect external API integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Workspace Brand Profile Form */}
        <div className="lg:col-span-7 bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-sf-border pb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-blue-400" />
              <span>Workspace Profile & Brand Identity</span>
            </h3>
            <span className="text-[11px] font-mono text-sf-dim">Tenant ID: {workspace?.id}</span>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Workspace Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Industry / Niche</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Technology & AI Education"
                  className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Brand Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-8 h-8 rounded border border-sf-border bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-28 bg-sf-bg border border-sf-border rounded px-2.5 py-1.5 text-xs text-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Brand Voice & Persona</label>
              <textarea
                rows={2}
                value={brandVoice}
                onChange={(e) => setBrandVoice(e.target.value)}
                placeholder="e.g. Authoritative, cinematic, educational, sharp narrative hooks"
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Target Audience Profile</label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Software engineers, SaaS founders, Content creators"
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Default Hashtags (comma separated)</label>
              <input
                type="text"
                value={hashtagsStr}
                onChange={(e) => setHashtagsStr(e.target.value)}
                placeholder="#SocialFlowAI, #AITools, #Tech"
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="pt-2 border-t border-sf-border flex items-center justify-between">
              {saveSuccess ? (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Changes saved!
                </span>
              ) : <span></span>}

              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Integration Credentials Status Inspector */}
        <div className="lg:col-span-5 bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-sf-border pb-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-blue-400" />
              <span>Production Integration Status</span>
            </h3>
            <span className="text-[10px] text-sf-dim font-mono">Server Audit</span>
          </div>

          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {Object.entries(serviceStatus).map(([key, item]) => (
              <div
                key={key}
                className="p-3 rounded-md bg-sf-subtle border border-sf-border text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{item.service}</span>
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded font-mono font-semibold uppercase ${
                      item.configured
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {item.configured ? 'Configured' : 'Standby / Unconfigured'}
                  </span>
                </div>
                <p className="text-[11px] text-sf-dim">{item.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

