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
          bg: 'bg-[#E1306C]/15 text-[#FF7A90] border border-[#E1306C]/40',
          icon: '📸'
        };
      case 'youtube':
        return {
          label: 'YouTube',
          bg: 'bg-[#FF0000]/15 text-[#FF5C5C] border border-[#FF0000]/40',
          icon: '▶️'
        };
      case 'linkedin':
        return {
          label: 'LinkedIn',
          bg: 'bg-[#0077B5]/15 text-[#26D9E8] border border-[#0077B5]/40',
          icon: '💼'
        };
      case 'x':
      case 'twitter':
        return {
          label: 'X (Twitter)',
          bg: 'bg-white/10 text-white border border-white/20',
          icon: '𝕏'
        };
      case 'facebook':
        return {
          label: 'Facebook',
          bg: 'bg-[#1877F2]/15 text-[#5B9DFF] border border-[#1877F2]/40',
          icon: '👥'
        };
      default:
        return {
          label: platform,
          bg: 'bg-[#151F30] text-[#94A3B8] border border-[#1F2E47]',
          icon: '🌐'
        };
    }
  };

  const details = getDetails();

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold rounded-lg ${details.bg} ${
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : size === 'lg' ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <span>{details.icon}</span>
      {showLabel && <span>{details.label}</span>}
    </span>
  );
};
