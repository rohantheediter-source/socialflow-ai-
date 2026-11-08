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
        { id: 'agents', label: 'One-Click AI Magic', icon: Zap, badge: 'AUTO', highlight: true },
        { id: 'animation', label: 'Video Maker', icon: Film, badge: '2D Video' },
        { id: 'story', label: 'Story & Script Writer', icon: BookOpen },
        { id: 'thumbnail', label: 'Thumbnail Designer', icon: Image },
        { id: 'editor', label: 'Easy Video Editor', icon: Scissors },
        { id: 'research', label: 'Trending Ideas', icon: Search }
      ]
    },
    {
      group: 'Publish & Schedule',
      items: [
        { id: 'calendar', label: 'Post Calendar', icon: Calendar },
        { id: 'scheduled', label: 'Upcoming Posts', icon: Clock, count: pendingApprovals },
        { id: 'published', label: 'Published Posts', icon: CheckCircle2 },
        { id: 'accounts', label: 'My Channels', icon: Share2 }
      ]
    },
    {
      group: 'Results & Growth',
      items: [
        { id: 'analytics', label: 'Views & Growth', icon: BarChart3 },
        { id: 'insights', label: 'AI Growth Tips', icon: Lightbulb, badge: 'TIPS' },
        { id: 'notifications', label: 'Alerts', icon: Bell, count: unreadCount },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'billing', label: 'Plan & Billing', icon: CreditCard }
      ]
    }
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-[#0B1120] border-r-2 border-[#1E293B] flex flex-col h-screen select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b-2 border-[#1E293B]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#00F59B] border-2 border-black flex items-center justify-center font-black text-black text-sm shadow-[2px_2px_0px_#FFFFFF]">
            SF
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
              SocialFlow
              <span className="text-[10px] font-black px-1.5 py-0.2 bg-[#00F59B] text-black rounded border border-black shadow-[1px_1px_0px_#FFF]">
                AI
              </span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium truncate max-w-[130px]">
              {workspace?.name || 'My Studio'}
            </span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
        {navigationGroups.map((grp) => (
          <div key={grp.group} className="space-y-1">
            <div className="px-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
              {grp.group}
            </div>
            {grp.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectPage(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#0F172A] text-white border-2 border-[#00F59B] shadow-[3px_3px_0px_#00F59B] translate-x-[-1px]'
                      : 'text-slate-300 hover:text-white hover:bg-[#1E293B]/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#00F59B]' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border ${
                        item.highlight
                          ? 'bg-[#00F59B] text-black border-black shadow-[1px_1px_0px_#FFF]'
                          : 'bg-[#1E293B] text-slate-300 border-slate-600'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {item.count !== undefined && item.count > 0 && (
                      <span className="text-[10px] font-black px-1.5 py-0.2 bg-[#F43F5E] text-white rounded border border-black shadow-[1px_1px_0px_#000]">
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

      {/* Simple Status Footer */}
      <div className="p-3 border-t-2 border-[#1E293B] bg-[#090D16]">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F59B] border border-black"></span>
            <span>AI Ready • Connected</span>
          </div>
          <span className="text-[10px] font-mono text-[#00F59B] font-bold">LIVE</span>
        </div>
      </div>
    </aside>
  );
};
