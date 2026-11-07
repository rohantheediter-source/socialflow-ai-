'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { Platform } from '@/types';
import { platformMeta, getPlatformIcon } from './PlatformBadge';
import {
  X,
  ShieldCheck,
  Lock,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles
} from 'lucide-react';

interface OAuthConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPlatform?: Platform;
}

const platformOAuthConfig: Record<
  Platform,
  {
    title: string;
    authProvider: string;
    scopes: string[];
    supportedFeatures: string[];
    unsupportedFeatures: string[];
    setupGuide: string;
    defaultHandle: string;
  }
> = {
  instagram: {
    title: 'Instagram Professional / Creator Account',
    authProvider: 'Meta OAuth 2.0 (Facebook Login for Business)',
    scopes: [
      'instagram_basic',
      'instagram_content_publish',
      'instagram_manage_comments',
      'instagram_manage_insights',
      'pages_show_list',
      'pages_read_engagement',
    ],
    supportedFeatures: [
      'Auto-publishing Single Images, Reels & Carousels',
      'Unified Comments Sync & Moderation',
      'Story & Post Retention Analytics',
      'Profile Growth & Follower Metrics',
    ],
    unsupportedFeatures: [
      'Personal Instagram profiles cannot be automated (Meta API requirement)',
      'Instagram Story Swipe-up Links (Requires verified Meta partner status)',
      'Direct Automated Direct Message blasts (Meta anti-spam rate limits apply)',
    ],
    setupGuide: 'Make sure your Instagram account is converted to a Business or Creator account and connected to a Facebook Page.',
    defaultHandle: '@brand.official',
  },
  linkedin: {
    title: 'LinkedIn Company Page & Personal Profile',
    authProvider: 'LinkedIn OAuth 2.0 (Community Management API)',
    scopes: [
      'r_liteprofile',
      'r_emailaddress',
      'w_member_social',
      'w_organization_social',
      'r_organization_social',
    ],
    supportedFeatures: [
      'Company Page & Personal Profile Publishing',
      'PDF Document Carousels Auto-Upload',
      'Comments Sync & AI Response Assistant',
      'Impression & Dwell-Time Growth Analytics',
    ],
    unsupportedFeatures: [
      'Native LinkedIn Polls cannot be created via public API',
      'Character limit strictly capped at 3,000 characters per post',
      'Direct Message automation prohibited by LinkedIn Developer Terms',
    ],
    setupGuide: 'Grant read/write permissions for your organization page. Personal profiles must approve individual member sharing.',
    defaultHandle: 'company/growth-brand',
  },
  youtube: {
    title: 'YouTube Channel (Google Cloud OAuth)',
    authProvider: 'Google Identity OAuth 2.0 (YouTube Data API v3)',
    scopes: [
      'https://www.googleapis.com/auth/youtube.upload',
      'https://www.googleapis.com/auth/youtube.readonly',
      'https://www.googleapis.com/auth/youtube.force-ssl',
    ],
    supportedFeatures: [
      'Direct Video & Shorts Video Publishing',
      'Custom Thumbnail Attachment',
      'Audience Retention Curve Synchronization',
      'Comment Reading & Safe Reply Dispatch',
    ],
    unsupportedFeatures: [
      'YouTube Daily API Quota strictly limits batch uploads (1,600 units per video)',
      'Community Tab Posts cannot be published via v3 API',
      'End-screen elements require manual studio configuration',
    ],
    setupGuide: 'Select the Google Account managing your YouTube Brand Channel. Quota usage is monitored under Google Cloud Console.',
    defaultHandle: '@BrandYouTube',
  },
  x: {
    title: 'X (formerly Twitter) Account',
    authProvider: 'X OAuth 2.0 with PKCE (Twitter API v2)',
    scopes: [
      'tweet.read',
      'tweet.write',
      'users.read',
      'follows.read',
      'offline.access',
    ],
    supportedFeatures: [
      'Single Tweets & Multi-Tweet Auto-Threading',
      'Media Attachment (Images & Video up to 512MB)',
      'Reply Depth Tracking & Engagement Scoring',
      'Account Follower Growth Trajectory',
    ],
    unsupportedFeatures: [
      'X Free tier restricts write endpoints (Basic or Pro tier recommended)',
      'Long-form Articles limited to X Premium subscriptions',
      'Direct message auto-responders strictly monitored for spam triggers',
    ],
    setupGuide: 'Authorize SocialPilot AI via official X OAuth 2.0 with PKCE token refresh rotation.',
    defaultHandle: '@BrandHQ',
  },
  tiktok: {
    title: 'TikTok for Business / Creator Account',
    authProvider: 'TikTok Login Kit (Content Posting API v2)',
    scopes: [
      'user.info.basic',
      'user.info.stats',
      'video.list',
      'video.upload',
    ],
    supportedFeatures: [
      'Direct Video Post Publishing',
      'Creator Analytics & 3-Second Retention Tracking',
      'Commercial Music & Sound Attribution',
      'Hashtag Challenge Analytics',
    ],
    unsupportedFeatures: [
      'Photo Carousel posting API is restricted to approved regional partners',
      'Duet & Stitch permissions must be explicitly enabled per upload',
      'Videos must meet strict vertical 9:16 aspect ratio specifications',
    ],
    setupGuide: 'Log in with your official TikTok credentials on the secured TikTok OAuth page to grant token access.',
    defaultHandle: '@brand_tiktok',
  },
  facebook: {
    title: 'Facebook Business Page',
    authProvider: 'Meta Graph API (Facebook Pages API)',
    scopes: [
      'pages_manage_posts',
      'pages_read_engagement',
      'pages_read_user_content',
      'read_insights',
    ],
    supportedFeatures: [
      'Direct Page Updates & Scheduled Reels',
      'Photo Albums & Link Previews',
      'Page Demographic & Geo Insights',
      'Page Comment Moderation',
    ],
    unsupportedFeatures: [
      'Personal Profile publishing was completely sunset by Meta in 2018',
      'Facebook Group publishing requires custom Group App installation',
      'Stories require separate Page Story permissions',
    ],
    setupGuide: 'Ensure you have Admin or Editor privileges on the Facebook Page you are connecting.',
    defaultHandle: 'BrandOfficialGlobal',
  },
};

export function OAuthConnectModal({
  isOpen,
  onClose,
  targetPlatform = 'instagram',
}: OAuthConnectModalProps) {
  const { connectAccount, workspace } = useSocialPilotStore();
  const [platform, setPlatform] = useState<Platform>(targetPlatform);
  const [handle, setHandle] = useState<string>(platformOAuthConfig[targetPlatform]?.defaultHandle || '@myhandle');
  const [isAuthorizing, setIsAuthorizing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentConfig = platformOAuthConfig[platform];

  const handleOAuthConnect = () => {
    setIsAuthorizing(true);

    // Simulate official OAuth round-trip handshake
    setTimeout(() => {
      connectAccount(platform, handle, `${platform.toUpperCase()} (${workspace.name})`);
      setIsAuthorizing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1200);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0F172A] border border-white/[0.12] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-slate-900/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-semibold text-white">Official Platform Integration</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Platform Tab Switcher */}
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Select Social Network
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {(['instagram', 'linkedin', 'youtube', 'x', 'tiktok', 'facebook'] as Platform[]).map(
                (p) => {
                  const isCurrent = platform === p;
                  const meta = platformMeta[p];
                  return (
                    <button
                      key={p}
                      onClick={() => {
                        setPlatform(p);
                        setHandle(platformOAuthConfig[p].defaultHandle);
                      }}
                      className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border text-xs transition cursor-pointer ${
                        isCurrent
                          ? `${meta.bg} ${meta.border} ${meta.color} font-bold ring-1 ring-[#00F59B]/40`
                          : 'bg-slate-800/40 border-white/[0.06] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {getPlatformIcon(p, 'w-5 h-5 mb-1')}
                      <span className="capitalize">{p}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Security Notice - Never asking for passwords */}
          <div className="p-3.5 rounded-xl bg-[#00F59B]/10 border border-[#00F59B]/20 flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#00F59B] shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-white block mb-0.5">
                Official OAuth Protocol & Password-Free Security
              </span>
              SocialPilot AI never accesses or requests your social media passwords. Authorization happens directly on the verified platform servers via secure tokens with granular permission scopes.
            </div>
          </div>

          {/* Account Handle Field */}
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Account Handle or Page ID
            </label>
            <div className="flex items-center rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-sm text-slate-200">
              <span className="text-slate-500 mr-1.5">{platform === 'x' || platform === 'instagram' || platform === 'tiktok' ? '@' : ''}</span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="e.g. brand.official"
                className="w-full bg-transparent focus:outline-none text-slate-100"
              />
            </div>
          </div>

          {/* Requested Scopes */}
          <div>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-2">
              Requested API Permission Scopes ({currentConfig.authProvider})
            </span>
            <div className="flex flex-wrap gap-1.5">
              {currentConfig.scopes.map((scope) => (
                <span
                  key={scope}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 border border-slate-700 text-slate-300"
                >
                  {scope}
                </span>
              ))}
            </div>
          </div>

          {/* Supported vs Unsupported grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Supported Capabilities</span>
              </div>
              <ul className="space-y-1 text-[11px] text-slate-300">
                {currentConfig.supportedFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Platform Restrictions</span>
              </div>
              <ul className="space-y-1 text-[11px] text-slate-300">
                {currentConfig.unsupportedFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-slate-900/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleOAuthConnect}
            disabled={isAuthorizing || isSuccess}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition disabled:opacity-50 cursor-pointer"
          >
            {isAuthorizing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Authorizing with {currentConfig.title}...</span>
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Connected Successfully!</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Authorize & Connect Account</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

