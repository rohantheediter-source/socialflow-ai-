import React, { useState } from 'react';
import { Bell, ChevronDown, LogOut, Zap, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageId } from './Sidebar';

interface HeaderProps {
  onSelectPage: (page: PageId) => void;
  onRunAutonomousCommand: (command: string) => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectPage,
  onRunAutonomousCommand,
  unreadCount = 0
}) => {
  const { user, logout } = useAuth();
  const [commandInput, setCommandInput] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commandInput.trim()) {
      onRunAutonomousCommand(commandInput.trim());
      setCommandInput('');
      onSelectPage('agents');
    }
  };

  return (
    <header className="h-16 bg-[#080D18] border-b border-[#1F2E47] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Central Command Bar - AI SaaS Style */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-2xl relative">
        <div className="relative flex items-center">
          <Zap className="w-4 h-4 text-[#26D9E8] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Ask AI: 'Generate 5 high-converting hooks', 'Schedule today's Reels', 'Post to LinkedIn'..."
            className="w-full bg-[#101827] border border-[#1F2E47] rounded-xl pl-10 pr-28 py-2 text-xs font-medium text-[#F5F7FF] placeholder-[#64748B] focus:outline-none focus:border-[#477BFF] focus:shadow-[0_0_15px_rgba(71,123,255,0.25)] transition-all"
          />
          <button
            type="submit"
            className="absolute right-1.5 px-3 py-1.5 bg-gradient-to-r from-[#477BFF] to-[#9B6DFF] text-white font-bold rounded-lg text-[11px] flex items-center gap-1.5 shadow-[0_2px_10px_rgba(71,123,255,0.3)] hover:brightness-110 active:scale-95 transition-all"
          >
            <Sparkles className="w-3 h-3 fill-current" />
            <span>Generate</span>
          </button>
        </div>
      </form>

      {/* Right Controls */}
      <div className="flex items-center gap-3 ml-4">
        {/* Notifications Icon */}
        <button
          onClick={() => onSelectPage('notifications')}
          className="relative p-2 text-[#94A3B8] hover:text-[#F5F7FF] rounded-xl bg-[#151F30] border border-[#1F2E47] hover:border-[#477BFF]/50 transition-all"
          title="Alerts"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#26D9E8] rounded-full shadow-[0_0_8px_#26D9E8]"></span>
          )}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-[#151F30] border border-[#1F2E47] hover:border-[#477BFF]/50 transition-all text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#477BFF] to-[#9B6DFF] p-[1.5px]">
              <img
                src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt="Avatar"
                className="w-full h-full rounded-[6px] object-cover"
              />
            </div>
            <div className="hidden sm:block text-xs">
              <span className="font-bold text-[#F5F7FF] block leading-none">{user?.fullName || 'Alex Vance'}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8]" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-52 bg-[#151F30] border border-[#1F2E47] rounded-xl shadow-glass-card py-1.5 text-xs z-50 backdrop-blur-md">
              <div className="px-3 py-2 border-b border-[#1F2E47] text-[#94A3B8]">
                <p className="font-bold text-[#F5F7FF] truncate">{user?.fullName}</p>
                <p className="text-[11px] text-[#64748B] truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('settings'); }}
                className="w-full text-left px-3 py-2 hover:bg-[#1F2E47]/70 text-[#F5F7FF] font-medium"
              >
                Workspace Settings
              </button>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('billing'); }}
                className="w-full text-left px-3 py-2 hover:bg-[#1F2E47]/70 text-[#F5F7FF] font-medium"
              >
                Plan & Quotas
              </button>
              <div className="border-t border-[#1F2E47] my-1"></div>
              <button
                onClick={() => { setShowUserMenu(false); logout(); }}
                className="w-full text-left px-3 py-2 hover:bg-[#EF4444]/20 text-[#EF4444] font-semibold flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
