'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { PostComposerModal } from './PostComposerModal';
import {
  Menu,
  Plus,
  Bell,
  CheckCircle2,
  ChevronDown,
  Building,
  User as UserIcon,
  LogOut,
  Settings,
  Sparkles,
  ExternalLink,
  Layers,
  Search,
  Check
} from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const {
    user,
    workspace,
    workspaces,
    switchWorkspace,
    createWorkspace,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    isDemoMode,
    toggleDemoMode,
  } = useSocialPilotStore();

  const [isPostComposerOpen, setIsPostComposerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNewWorkspaceModalOpen, setIsNewWorkspaceModalOpen] = useState(false);
  const [newWsName, setNewWsName] = useState('');
  const [newWsIndustry, setNewWsIndustry] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWsName.trim()) {
      createWorkspace(newWsName.trim(), newWsIndustry.trim() || 'General SaaS');
      setNewWsName('');
      setNewWsIndustry('');
      setIsNewWorkspaceModalOpen(false);
      setIsWorkspaceMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-20 h-16 bg-[#080D1A]/95 backdrop-blur-md border-b-2 border-white/15 px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Mobile Menu Toggle & Workspace Switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 lg:hidden transition border-2 border-white/20"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Workspace Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsWorkspaceMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border-2 border-white/20 bg-[#0F172A] hover:border-[#00F59B] shadow-[3px_3px_0px_#00F59B] text-xs font-black text-white transition cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#00F59B] border border-black" />
              <span className="truncate max-w-[130px] sm:max-w-[200px]">{workspace.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#00F59B]" />
            </button>

            {isWorkspaceMenuOpen && (
              <div className="absolute left-0 mt-2 w-64 rounded-xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Switch Brand Workspace
                </div>
                <div className="space-y-1">
                  {workspaces.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => {
                        switchWorkspace(w.id);
                        setIsWorkspaceMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-bold transition text-left ${
                        w.id === workspace.id
                          ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[2px_2px_0px_#fff]'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Building className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{w.name}</span>
                      </div>
                      {w.id === workspace.id && <Check className="w-3.5 h-3.5 text-slate-950 font-black" />}
                    </button>
                  ))}
                </div>

                <div className="border-t-2 border-white/10 mt-2 pt-2">
                  <button
                    onClick={() => {
                      setIsNewWorkspaceModalOpen(true);
                      setIsWorkspaceMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-black text-[#00F59B] hover:bg-[#00F59B]/10 transition"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>+ Add New Brand Workspace</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Demo Mode Toggle Badge */}
          <button
            onClick={toggleDemoMode}
            title="Toggle between realistic preview demo data and clean state"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border-2 transition cursor-pointer ${
              isDemoMode
                ? 'bg-[#00F59B] text-slate-950 border-black shadow-[2px_2px_0px_#ffffff]'
                : 'bg-slate-800 text-slate-300 border-white/20'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isDemoMode ? 'bg-slate-950' : 'bg-slate-500'
              }`}
            />
            <span>{isDemoMode ? 'Demo Preview' : 'Live Data'}</span>
          </button>

          {/* Quick Create Post CTA */}
          <button
            onClick={() => setIsPostComposerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span className="hidden sm:inline">Create Post</span>
            <span className="sm:hidden">Post</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen((prev) => !prev)}
              className="relative p-2 rounded-xl text-slate-200 hover:text-white bg-slate-900 border-2 border-white/20 hover:border-[#00F59B] transition"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#00F59B] border border-black" />
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-3 border-b-2 border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase text-white">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#00F59B] text-slate-950 border border-black">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="text-xs font-bold text-slate-400 hover:text-[#00F59B] transition"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="mt-2 divide-y divide-white/[0.04] max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`py-3 px-2 rounded-lg transition cursor-pointer flex items-start gap-2.5 ${
                        n.read ? 'opacity-70 hover:opacity-100' : 'bg-slate-900/60'
                      }`}
                    >
                      <div className="w-2 h-2 rounded-full bg-[#00F59B] shrink-0 mt-1.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-semibold text-white truncate">{n.title}</h5>
                          <span className="text-[10px] text-slate-500 font-mono shrink-0">
                            {n.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                        {n.link && (
                          <Link
                            href={n.link}
                            onClick={() => setIsNotificationsOpen(false)}
                            className="inline-flex items-center gap-1 text-[11px] text-[#00F59B] hover:underline mt-1.5 font-medium"
                          >
                            <span>View details</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 p-1 pl-2 rounded-xl border border-white/[0.08] bg-slate-900/60 hover:bg-slate-800 transition cursor-pointer"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-6 h-6 rounded-lg object-cover ring-1 ring-white/10"
              />
              <span className="text-xs font-medium text-slate-200 hidden md:inline truncate max-w-[100px]">
                {user.name.split(' ')[0]}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#0F172A] border border-white/[0.12] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-2 border-b border-white/[0.08]">
                  <p className="text-xs font-bold text-white">{user.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-[#00F59B] uppercase font-bold">
                    {user.role}
                  </span>
                </div>

                <div className="py-1">
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  >
                    <UserIcon className="w-3.5 h-3.5" />
                    <span>Profile & Settings</span>
                  </Link>
                  <Link
                    href="/dashboard/team"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Workspaces & Team</span>
                  </Link>
                  <Link
                    href="/dashboard/billing"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Subscription Plan</span>
                  </Link>
                </div>

                <div className="border-t border-white/[0.08] pt-1">
                  <Link
                    href="/auth/login"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Post Composer Modal */}
      <PostComposerModal
        isOpen={isPostComposerOpen}
        onClose={() => setIsPostComposerOpen(false)}
      />

      {/* New Workspace Creation Modal */}
      {isNewWorkspaceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl">
            <h4 className="text-base font-bold text-white mb-1">Create Brand Workspace</h4>
            <p className="text-xs text-slate-400 mb-4">
              Manage client social accounts, team calendars, and brand tone in dedicated isolation.
            </p>

            <form onSubmit={handleCreateWorkspace} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Brand or Client Name
                </label>
                <input
                  type="text"
                  required
                  value={newWsName}
                  onChange={(e) => setNewWsName(e.target.value)}
                  placeholder="e.g. Apex Studio"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Industry / Category
                </label>
                <input
                  type="text"
                  value={newWsIndustry}
                  onChange={(e) => setNewWsIndustry(e.target.value)}
                  placeholder="e.g. Creator Economy, E-Commerce, Fintech"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewWorkspaceModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)]"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

