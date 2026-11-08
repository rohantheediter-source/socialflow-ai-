import React from 'react';
import {
  LayoutDashboard,
  Share2,
  BarChart3,
  Lightbulb,
  Search,
  BookOpen,
  Film,
  Scissors,
  Image,
  Calendar,
  Clock,
  CheckCircle2,
  Bot,
  Bell,
  Settings,
  CreditCard,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export type PageId =
  | 'overview'
  | 'accounts'
  | 'analytics'
  | 'insights'
  | 'research'
  | 'story'
  | 'animation'
  | 'editor'
  | 'thumbnail'
  | 'calendar'
  | 'scheduled'
  | 'published'
  | 'agents'
  | 'notifications'
  | 'settings'
  | 'billing';

interface SidebarProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
  unreadCount?: number;
  pendingApprovals?: number;
}

interface NavItem {
  id: PageId;
  label: string;
  icon: any;
  badge?: string;
  highlight?: boolean;
  count?: number;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onSelectPage,
  unreadCount = 0,
  pendingApprovals = 1
}) => {
  const { workspace } = useAuth();

  const navigationGroups: NavGroup[] = [
    {
      group: 'Core Platform',
      items: [
        { id: 'overview' as PageId, label: 'Overview', icon: LayoutDashboard },
        { id: 'agents' as PageId, label: 'AI Agents', icon: Bot, badge: '10 Core', highlight: true },
        { id: 'accounts' as PageId, label: 'Connected Accounts', icon: Share2 }
      ]
    },
    {
      group: 'Content & Animation',
      items: [
        { id: 'research' as PageId, label: 'Content Research', icon: Search },
        { id: 'story' as PageId, label: 'AI Story Generator', icon: BookOpen },
        { id: 'animation' as PageId, label: 'Animation Studio', icon: Film, badge: 'Remotion' },
        { id: 'editor' as PageId, label: 'Video Editor', icon: Scissors, badge: 'FFmpeg' },
        { id: 'thumbnail' as PageId, label: 'Thumbnail Studio', icon: Image }
      ]
    },
    {
      group: 'Publishing & Calendar',
      items: [
        { id: 'calendar' as PageId, label: 'Content Calendar', icon: Calendar },
        { id: 'scheduled' as PageId, label: 'Scheduled Posts', icon: Clock, count: pendingApprovals },
        { id: 'published' as PageId, label: 'Published Posts', icon: CheckCircle2 }
      ]
    },
    {
      group: 'Analytics & Insights',
      items: [
        { id: 'analytics' as PageId, label: 'Analytics', icon: BarChart3 },
        { id: 'insights' as PageId, label: 'AI Insights', icon: Lightbulb, badge: 'Audit' }
      ]
    },
    {
      group: 'Management',
      items: [
        { id: 'notifications' as PageId, label: 'Notifications', icon: Bell, count: unreadCount },
        { id: 'settings' as PageId, label: 'Settings', icon: Settings },
        { id: 'billing' as PageId, label: 'Billing', icon: CreditCard }
      ]
    }
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-sf-surface border-r border-sf-border flex flex-col h-screen select-none">
      {/* Brand Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-sf-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center font-bold text-white text-sm shadow-sm">
            SF
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-white flex items-center gap-1.5">
              SocialFlow AI
              <span className="text-[10px] font-mono px-1 py-0.2 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">
                PRO
              </span>
            </span>
            <span className="text-[11px] text-sf-muted truncate max-w-[130px]">
              {workspace?.name || 'Autonomous Studio'}
            </span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-5">
        {navigationGroups.map((grp) => (
          <div key={grp.group} className="space-y-0.5">
            <div className="px-2 text-[10px] font-semibold text-sf-dim uppercase tracking-wider mb-1">
              {grp.group}
            </div>
            {grp.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectPage(item.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-sf-subtle text-white font-semibold border border-sf-border'
                      : 'text-sf-muted hover:text-white hover:bg-sf-hover/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-blue-400' : 'text-sf-dim'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                        item.highlight ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30' : 'bg-sf-bg text-sf-dim border border-sf-border'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {item.count !== undefined && item.count > 0 && (
                      <span className="text-[10px] px-1.5 py-0.2 bg-rose-500/20 text-rose-400 rounded-full font-semibold">
                        {item.count}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Quick Status Footer */}
      <div className="p-3 border-t border-sf-border bg-sf-bg/50">
        <div className="flex items-center justify-between text-[11px] text-sf-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-subtle"></span>
            <span>Swarm Autonomous</span>
          </div>
          <span className="font-mono text-sf-dim">v1.0</span>
        </div>
      </div>
    </aside>
  );
};
