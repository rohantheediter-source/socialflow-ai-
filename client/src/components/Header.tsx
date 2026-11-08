import React, { useState } from 'react';
import { Bot, Bell, Search, Play, CheckCircle2, ChevronDown, LogOut, Zap, Sparkles } from 'lucide-react';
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
  const { user, workspace, logout } = useAuth();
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
    <header className="h-16 bg-[#0B1120] border-b-2 border-[#1E293B] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Central Command Bar - Super Clear for Non-Tech Users */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-2xl relative">
        <div className="relative flex items-center">
          <Zap className="w-4 h-4 text-[#00F59B] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Tell AI what to do: 'Make today's Instagram video', 'Write 3 hooks', 'Post to LinkedIn'..."
            className="w-full bg-[#0F172A] border-2 border-[#1E293B] rounded-lg pl-9 pr-24 py-2 text-xs font-semibold text-white placeholder-slate-400 focus:outline-none focus:border-[#00F59B] focus:shadow-[2px_2px_0px_#00F59B] transition-all"
          />
          <button
            type="submit"
            className="absolute right-1.5 px-3 py-1.5 bg-[#00F59B] text-black font-extrabold rounded-md text-[11px] flex items-center gap-1 border border-black shadow-[2px_2px_0px_#FFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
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
          className="relative p-2 text-slate-300 hover:text-white rounded-lg bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#00F59B] transition-all"
          title="Alerts"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#F43F5E] rounded-full border border-black"></span>
          )}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#0F172A] border-2 border-[#1E293B] hover:border-[#00F59B] transition-all text-left"
          >
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
              alt="Avatar"
              className="w-6 h-6 rounded-md object-cover border border-black"
            />
            <div className="hidden sm:block text-xs">
              <span className="font-extrabold text-white block leading-none">{user?.fullName || 'My Account'}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-52 bg-[#0F172A] border-2 border-[#00F59B] rounded-xl shadow-[4px_4px_0px_#00F59B] py-1.5 text-xs z-50">
              <div className="px-3 py-2 border-b-2 border-[#1E293B] text-slate-300">
                <p className="font-extrabold text-white truncate">{user?.fullName}</p>
                <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('settings'); }}
                className="w-full text-left px-3 py-2 hover:bg-[#1E293B] text-slate-200 font-semibold"
              >
                Workspace Settings
              </button>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('billing'); }}
                className="w-full text-left px-3 py-2 hover:bg-[#1E293B] text-slate-200 font-semibold"
              >
                Plan & Quotas
              </button>
              <div className="border-t-2 border-[#1E293B] my-1"></div>
              <button
                onClick={() => { setShowUserMenu(false); logout(); }}
                className="w-full text-left px-3 py-2 hover:bg-[#F43F5E]/20 text-[#F43F5E] font-bold flex items-center gap-2"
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
