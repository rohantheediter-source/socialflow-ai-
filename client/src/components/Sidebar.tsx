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
  Bell,
  Settings,
  CreditCard,
  Zap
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
      group: 'Home',
      items: [
        { id: 'overview', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'Create with AI',
      items: [
        { id: 'agents', label: 'One-Click AI Studio', icon: Zap, badge: 'PRO', highlight: true },
        { id: 'animation', label: 'Video Generator', icon: Film, badge: 'GPU' },
        { id: 'story', label: 'Story & Script Writer', icon: BookOpen },
        { id: 'thumbnail', label: 'Thumbnail Designer', icon: Image },
        { id: 'editor', label: 'Video Timeline Editor', icon: Scissors },
        { id: 'research', label: 'Viral Research Engine', icon: Search }
      ]
    },
    {
      group: 'Publish & Schedule',
      items: [
        { id: 'calendar', label: 'Smart Calendar', icon: Calendar },
        { id: 'scheduled', label: 'Upcoming Approvals', icon: Clock, count: pendingApprovals },
        { id: 'published', label: 'Published Content', icon: CheckCircle2 },
        { id: 'accounts', label: 'Connected Channels', icon: Share2 }
      ]
    },
    {
      group: 'Analytics & Growth',
      items: [
        { id: 'analytics', label: 'Analytics & Metrics', icon: BarChart3 },
        { id: 'insights', label: 'AI Growth Insights', icon: Lightbulb, badge: 'TIPS' },
        { id: 'notifications', label: 'Notifications', icon: Bell, count: unreadCount },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'billing', label: 'Subscription Plan', icon: CreditCard }
      ]
    }
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-[#080D18] border-r border-[#1F2E47] flex flex-col h-screen select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#1F2E47]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#477BFF] to-[#9B6DFF] flex items-center justify-center font-extrabold text-white text-sm shadow-[0_0_15px_rgba(71,123,255,0.4)]">
            SF
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-tight text-[#F5F7FF] flex items-center gap-1.5">
              SocialFlow
              <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gradient-to-r from-[#26D9E8] to-[#477BFF] text-black rounded-md">
                AI
              </span>
            </span>
            <span className="text-[11px] text-[#94A3B8] font-medium truncate max-w-[130px]">
              {workspace?.name || 'CyberPulse Studio'}
            </span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {navigationGroups.map((grp) => (
          <div key={grp.group} className="space-y-1">
            <div className="px-2 text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-1.5">
              {grp.group}
            </div>
            {grp.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectPage(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#477BFF]/20 to-[#9B6DFF]/15 text-[#F5F7FF] border border-[#477BFF]/40 shadow-[0_2px_12px_rgba(71,123,255,0.15)]'
                      : 'text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-[#151F30]/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#26D9E8]' : 'text-[#94A3B8]'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                        item.highlight
                          ? 'bg-gradient-to-r from-[#26D9E8] to-[#477BFF] text-black border-transparent font-black'
                          : 'bg-[#151F30] text-[#26D9E8] border-[#1F2E47]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {item.count !== undefined && item.count > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#EF4444] text-white rounded-full">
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

      {/* High-Tech Status Footer */}
      <div className="p-3 border-t border-[#1F2E47] bg-[#101827]">
        <div className="flex items-center justify-between text-[11px] font-medium text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#26D9E8] shadow-[0_0_8px_#26D9E8]"></span>
            <span>AI Engine • Connected</span>
          </div>
          <span className="text-[10px] font-mono text-[#26D9E8] font-bold">ONLINE</span>
        </div>
      </div>
    </aside>
  );
};
