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
          bg: 'bg-[#E1306C]/20 text-[#FF5D8F] border-2 border-[#E1306C] shadow-[2px_2px_0px_#E1306C]',
          icon: '📸'
        };
      case 'youtube':
        return {
          label: 'YouTube',
          bg: 'bg-[#FF0000]/20 text-[#FF4D4D] border-2 border-[#FF0000] shadow-[2px_2px_0px_#FF0000]',
          icon: '▶️'
        };
      case 'linkedin':
        return {
          label: 'LinkedIn',
          bg: 'bg-[#0077B5]/20 text-[#38BDF8] border-2 border-[#0077B5] shadow-[2px_2px_0px_#0077B5]',
          icon: '💼'
        };
      case 'x':
      case 'twitter':
        return {
          label: 'X (Twitter)',
          bg: 'bg-white/10 text-white border-2 border-white shadow-[2px_2px_0px_#FFF]',
          icon: '𝕏'
        };
      case 'facebook':
        return {
          label: 'Facebook',
          bg: 'bg-[#1877F2]/20 text-[#60A5FA] border-2 border-[#1877F2] shadow-[2px_2px_0px_#1877F2]',
          icon: '👥'
        };
      default:
        return {
          label: platform,
          bg: 'bg-slate-800 text-slate-300 border-2 border-slate-600 shadow-[2px_2px_0px_#000]',
          icon: '🌐'
        };
    }
  };

  const details = getDetails();

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-extrabold rounded-md ${details.bg} ${
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : size === 'lg' ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <span className="text-xs">{details.icon}</span>
      {showLabel && <span>{details.label}</span>}
    </span>
  );
};
