'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSocialPilotStore } from '@/lib/store';
import {
  LayoutDashboard,
  Share2,
  Sparkles,
  Video,
  Calendar,
  MessageSquare,
  TrendingUp,
  Compass,
  Users,
  BarChart3,
  Users2,
  CreditCard,
  Shield,
  Settings,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  isAccent?: boolean;
  count?: number;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

export function Sidebar({ isOpenMobile, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const { workspace, subscription, messages } = useSocialPilotStore();

  const unreadInboxCount = messages.filter((m) => m.status === 'unread').length;

  const navGroups: NavGroup[] = [
    {
      group: 'Overview',
      items: [
        { href: '/dashboard', label: 'Main Dashboard', icon: LayoutDashboard },
        { href: '/dashboard/accounts', label: 'Connected Channels', icon: Share2 },
      ],
    },
    {
      group: 'AI Growth Engine',
      items: [
        {
          href: '/dashboard/growth-analyzer',
          label: 'AI Growth Analyzer',
          icon: TrendingUp,
          badge: 'Flagship',
          isAccent: true,
        },
        { href: '/dashboard/growth-coach', label: 'AI Growth Coach', icon: Compass },
        { href: '/dashboard/competitors', label: 'Competitor Radar', icon: Users },
      ],
    },
    {
      group: 'Content & Publishing',
      items: [
        { href: '/dashboard/studio', label: 'AI Content Studio', icon: Sparkles },
        { href: '/dashboard/media-studio', label: 'Image & Video Studio', icon: Video },
        { href: '/dashboard/calendar', label: 'Content Calendar', icon: Calendar },
        {
          href: '/dashboard/inbox',
          label: 'Unified Inbox',
          icon: MessageSquare,
          count: unreadInboxCount,
        },
      ],
    },
    {
      group: 'Intelligence & Management',
      items: [
        { href: '/dashboard/analytics', label: 'Reports & Analytics', icon: BarChart3 },
        { href: '/dashboard/team', label: 'Team & Workspaces', icon: Users2 },
        { href: '/dashboard/billing', label: 'Subscription', icon: CreditCard },
        { href: '/dashboard/admin', label: 'Admin Oversight', icon: Shield },
        { href: '/dashboard/settings', label: 'Settings & APIs', icon: Settings },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B0F17] border-r border-white/[0.08] text-slate-300 w-64 select-none">
      {/* Brand Logo Header */}
      <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-lg shadow-[0_0_15px_rgba(0,245,155,0.4)] group-hover:scale-105 transition-transform">
            S
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-base tracking-tight">SocialPilot</span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-tight truncate max-w-[140px]">
              {workspace.name}
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {group.group}
            </div>
            {group.items.map((item) => {
              const isActive =
                item.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname?.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                    isActive
                      ? item.isAccent
                        ? 'bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30 shadow-[0_0_15px_rgba(0,245,155,0.15)] font-semibold'
                        : 'bg-slate-800/90 text-white border border-white/[0.1] font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive
                          ? item.isAccent
                            ? 'text-[#00F59B]'
                            : 'text-white'
                          : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-[#00F59B] text-slate-950">
                        {item.badge}
                      </span>
                    )}
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        {item.count}
                      </span>
                    )}
                    {isActive && !item.badge && !item.count && (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 opacity-60" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Plan Usage Meter Footer */}
      <div className="p-3 border-t border-white/[0.08] bg-slate-950/50">
        <Link
          href="/dashboard/billing"
          className="block p-3 rounded-xl bg-slate-900/90 border border-white/[0.06] hover:border-[#00F59B]/30 transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Zap className="w-3.5 h-3.5 text-[#00F59B]" />
              <span className="capitalize">{subscription.planName}</span>
            </div>
            <span className="text-[10px] text-[#00F59B] font-bold group-hover:underline">
              Manage
            </span>
          </div>

          <div className="space-y-1.5 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>Connected Channels</span>
              <span className="text-slate-200 font-mono">
                {subscription.usage.accountsConnected} / {subscription.usage.accountsLimit}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#00F59B] rounded-full transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    (subscription.usage.accountsConnected / subscription.usage.accountsLimit) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block h-screen sticky top-0 shrink-0 z-30">
        {sidebarContent}
      </aside>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
