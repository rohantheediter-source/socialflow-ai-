import React from 'react';
import { SocialPlatform } from '../types';

interface PlatformBadgeProps {
  platform: SocialPlatform | string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const PlatformBadge: React.FC<PlatformBadgeProps> = ({ platform, showLabel = true, size = 'md' }) => {
  const p = platform.toLowerCase();

  const getDetails = () => {
    switch (p) {
      case 'instagram':
        return {
          label: 'Instagram',
          bg: 'bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-amber-500/10 text-pink-400 border-pink-500/20',
          dot: 'bg-pink-400',
          icon: '📸'
        };
      case 'youtube':
        return {
          label: 'YouTube',
          bg: 'bg-red-500/10 text-red-400 border-red-500/20',
          dot: 'bg-red-400',
          icon: '▶️'
        };
      case 'linkedin':
        return {
          label: 'LinkedIn',
          bg: 'bg-blue-600/10 text-blue-400 border-blue-600/20',
          dot: 'bg-blue-400',
          icon: '💼'
        };
      case 'x':
      case 'twitter':
        return {
          label: 'X (Twitter)',
          bg: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
          dot: 'bg-slate-300',
          icon: '𝕏'
        };
      case 'facebook':
        return {
          label: 'Facebook',
          bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-400',
          icon: '👥'
        };
      default:
        return {
          label: platform,
          bg: 'bg-sf-subtle text-sf-muted border-sf-border',
          dot: 'bg-sf-muted',
          icon: '🌐'
        };
    }
  };

  const details = getDetails();

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded border ${details.bg} ${
        size === 'sm' ? 'px-1.5 py-0.5 text-xs' : size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-xs'
      }`}
    >
      <span className="text-[11px]">{details.icon}</span>
      {showLabel && <span>{details.label}</span>}
    </span>
  );
};

