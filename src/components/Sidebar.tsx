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
      group: 'Quick Start',
      items: [
        { href: '/dashboard', label: 'Dashboard Home', icon: LayoutDashboard },
        { href: '/dashboard/accounts', label: 'Connected Accounts', icon: Share2 },
      ],
    },
    {
      group: 'AI Growth Engine',
      items: [
        {
          href: '/dashboard/growth-analyzer',
          label: 'Why Am I Not Growing?',
          icon: TrendingUp,
          badge: 'Fix Views',
          isAccent: true,
        },
        { href: '/dashboard/growth-coach', label: '7-Day Growth Plan', icon: Compass },
        { href: '/dashboard/competitors', label: 'Spy on Competitors', icon: Users },
      ],
    },
    {
      group: 'Create & Schedule',
      items: [
        { href: '/dashboard/studio', label: 'AI Post Writer', icon: Sparkles, isAccent: true },
        { href: '/dashboard/media-studio', label: 'Video Scripts & Reels', icon: Video },
        { href: '/dashboard/calendar', label: 'Content Calendar', icon: Calendar },
        {
          href: '/dashboard/inbox',
          label: 'Messages & Comments',
          icon: MessageSquare,
          count: unreadInboxCount,
        },
      ],
    },
    {
      group: 'Workspace & Setup',
      items: [
        { href: '/dashboard/analytics', label: 'Reports & Stats', icon: BarChart3 },
        { href: '/dashboard/team', label: 'Team Members', icon: Users2 },
        { href: '/dashboard/billing', label: 'Plans & Billing', icon: CreditCard },
        { href: '/dashboard/settings', label: 'App Settings', icon: Settings },
        { href: '/dashboard/admin', label: 'Admin Panel', icon: Shield },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#080D1A] border-r-2 border-white/15 text-slate-200 w-64 select-none">
      {/* Brand Logo Header */}
      <div className="p-4 border-b-2 border-white/10 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#00F59B] flex items-center justify-center text-slate-950 font-black text-xl border-2 border-black shadow-[3px_3px_0px_#ffffff] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            ⚡
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-white text-base tracking-tight">SocialPilot</span>
              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#fff]">
                AI
              </span>
            </div>
            <p className="text-[11px] text-[#00F59B] font-bold tracking-tight truncate max-w-[130px]">
              {workspace.name}
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1.5">
            <div className="px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">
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
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all group ${
                    isActive
                      ? item.isAccent
                        ? 'bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff]'
                        : 'bg-slate-800 text-white border-2 border-white/30 shadow-[3px_3px_0px_#00F59B]'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive
                          ? item.isAccent
                            ? 'text-slate-950 stroke-[2.5]'
                            : 'text-[#00F59B] stroke-[2.5]'
                          : 'text-slate-400 group-hover:text-white'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border ${
                          isActive && item.isAccent
                            ? 'bg-black text-white border-black'
                            : 'bg-[#00F59B] text-slate-950 border-black shadow-[1px_1px_0px_#000]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-purple-500 text-white border border-black shadow-[1px_1px_0px_#fff]">
                        {item.count}
                      </span>
                    )}
                    {isActive && !item.badge && !item.count && (
                      <ChevronRight className={`w-3.5 h-3.5 ${item.isAccent ? 'text-slate-950' : 'text-[#00F59B]'}`} />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Plan Usage Meter Footer */}
      <div className="p-3 border-t-2 border-white/10 bg-slate-950/80">
        <Link
          href="/dashboard/billing"
          className="block p-3 rounded-xl bg-[#0F172A] border-2 border-white/20 shadow-[3px_3px_0px_#00F59B] hover:shadow-[4px_4px_0px_#00F59B] transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-xs font-black text-white">
              <Zap className="w-3.5 h-3.5 text-[#00F59B]" />
              <span className="capitalize">{subscription.planName} Plan</span>
            </div>
            <span className="text-[10px] text-slate-950 font-black px-1.5 py-0.5 rounded bg-[#00F59B] border border-black">
              Upgrade
            </span>
          </div>

          <div className="space-y-1.5 text-[11px] text-slate-300">
            <div className="flex justify-between font-bold">
              <span>Connected Channels</span>
              <span className="text-[#00F59B] font-black">
                {subscription.usage.accountsConnected} / {subscription.usage.accountsLimit}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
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
