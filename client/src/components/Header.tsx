import React, { useState } from 'react';
import { Bot, Bell, Search, Play, CheckCircle2, ChevronDown, LogOut } from 'lucide-react';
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
    <header className="h-14 bg-sf-surface/80 backdrop-blur-sm border-b border-sf-border px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Central Command Bar */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-2xl relative">
        <div className="relative flex items-center">
          <Bot className="w-4 h-4 text-blue-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Command AI Swarm: e.g. 'Create and publish today\'s Instagram animation'..."
            className="w-full bg-sf-bg border border-sf-border rounded-md pl-9 pr-24 py-1.5 text-xs text-sf-text placeholder-sf-dim focus:outline-none focus:border-blue-500/60 transition-colors"
          />
          <button
            type="submit"
            className="absolute right-1 px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Run</span>
          </button>
        </div>
      </form>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notifications Icon */}
        <button
          onClick={() => onSelectPage('notifications')}
          className="relative p-1.5 text-sf-muted hover:text-white rounded-md hover:bg-sf-subtle transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-sf-surface"></span>
          )}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-md hover:bg-sf-subtle transition-colors text-left"
          >
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
              alt="Avatar"
              className="w-6 h-6 rounded-full object-cover border border-sf-border"
            />
            <div className="hidden sm:block text-xs">
              <span className="font-medium text-sf-text block leading-none">{user?.fullName || 'Alex Vance'}</span>
            </div>
            <ChevronDown className="w-3 h-3 text-sf-dim" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-sf-surface border border-sf-border rounded-md shadow-xl py-1 text-xs z-50">
              <div className="px-3 py-2 border-b border-sf-border text-sf-muted">
                <p className="font-semibold text-white truncate">{user?.fullName}</p>
                <p className="text-[11px] text-sf-dim truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('settings'); }}
                className="w-full text-left px-3 py-1.5 hover:bg-sf-subtle text-sf-muted hover:text-white"
              >
                Workspace Settings
              </button>
              <button
                onClick={() => { setShowUserMenu(false); onSelectPage('billing'); }}
                className="w-full text-left px-3 py-1.5 hover:bg-sf-subtle text-sf-muted hover:text-white"
              >
                Subscription & Usage
              </button>
              <div className="border-t border-sf-border my-1"></div>
              <button
                onClick={() => { setShowUserMenu(false); logout(); }}
                className="w-full text-left px-3 py-1.5 hover:bg-rose-500/10 text-rose-400 flex items-center gap-2"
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

