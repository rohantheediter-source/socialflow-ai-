'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { StatusBadge } from '@/components/PlatformBadge';
import { UserRole } from '@/types';
import {
  Users2,
  Building,
  UserPlus,
  Shield,
  CheckCircle2,
  Clock,
  Trash2,
  Sliders,
  Sparkles,
  UserCheck,
  Palette,
  Hash
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TeamPage() {
  const {
    workspace,
    workspaces,
    switchWorkspace,
    createWorkspace,
    members,
    inviteMember,
    removeMember,
    posts,
    approvePost,
    rejectPost,
  } = useSocialPilotStore();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('editor');

  const [isNewWsModalOpen, setIsNewWsModalOpen] = useState(false);
  const [wsName, setWsName] = useState('');
  const [wsIndustry, setWsIndustry] = useState('');

  const pendingApprovals = posts.filter((p) => p.status === 'pending_approval');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteEmail.trim()) {
      inviteMember(inviteEmail.trim(), inviteRole);
      setInviteEmail('');
      setIsInviteModalOpen(false);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#00F59B', '#10B981'],
        });
      } catch {
        // fallback
      }
    }
  };

  const handleCreateWs = (e: React.FormEvent) => {
    e.preventDefault();
    if (wsName.trim()) {
      createWorkspace(wsName.trim(), wsIndustry.trim() || 'General SaaS');
      setWsName('');
      setWsIndustry('');
      setIsNewWsModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Multi-Brand & Team Workspaces
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Agency Scale
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage multiple client brands, assign role-based permissions (RBAC), and review content approvals.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsNewWsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white border border-white/[0.08] transition"
          >
            <Building className="w-3.5 h-3.5 text-[#00F59B]" />
            <span>+ Add Brand Workspace</span>
          </button>

          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
          >
            <UserPlus className="w-4 h-4 stroke-[3]" />
            <span>Invite Team Member</span>
          </button>
        </div>
      </div>

      {/* Brand Profile Overview & Settings */}
      <div className="p-6 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-bold text-base">
              {workspace.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{workspace.name}</h3>
              <p className="text-xs text-slate-400">Industry: {workspace.industry}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Switch Workspace:</span>
            <select
              value={workspace.id}
              onChange={(e) => switchWorkspace(e.target.value)}
              className="text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-1.5 text-slate-200 focus:outline-none focus:border-[#00F59B]"
            >
              {workspaces.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand voice & hashtags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/[0.04] space-y-1">
            <span className="text-slate-400 font-semibold block flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#00F59B]" />
              Brand Tone Guidelines
            </span>
            <p className="text-slate-200">{workspace.brandVoice}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/[0.04] space-y-1">
            <span className="text-slate-400 font-semibold block flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-cyan-400" />
              Default Campaign Hashtags
            </span>
            <div className="flex flex-wrap gap-1">
              {workspace.defaultHashtags.map((tag) => (
                <span key={tag} className="text-cyan-400 font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Approval Queue */}
      <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Content Approval Queue</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {pendingApprovals.length} item{pendingApprovals.length !== 1 ? 's' : ''} awaiting review
          </span>
        </div>

        {pendingApprovals.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No posts currently awaiting editorial approval.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingApprovals.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white truncate">
                      Submitted by {post.author.name}
                    </span>
                    <span className="text-[10px] text-amber-400 font-bold uppercase px-2 py-0.5 rounded bg-amber-500/10">
                      Review Needed
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {post.content}
                  </p>
                  <span className="text-[11px] text-slate-500 block">
                    Scheduled for {new Date(post.scheduledFor).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => rejectPost(post.id, 'Needs revision')}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white transition"
                  >
                    Request Revision
                  </button>
                  <button
                    onClick={() => approvePost(post.id)}
                    className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)] transition"
                  >
                    Approve Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Team Members List */}
      <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users2 className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-bold text-white">Team Members & Access Roles</h3>
          </div>
          <span className="text-xs text-slate-400">
            {members.length} active seat{members.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {members.map((mem) => (
            <div
              key={mem.id}
              className="py-3.5 flex items-center justify-between gap-3 hover:bg-slate-900/30 px-2 rounded-xl transition"
            >
              <div className="flex items-center gap-3">
                <img
                  src={mem.avatar}
                  alt={mem.name}
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{mem.name}</h4>
                  <p className="text-xs text-slate-400">{mem.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-slate-800 text-[#00F59B] border border-white/[0.06]">
                  {mem.role}
                </span>

                {mem.role !== 'owner' && (
                  <button
                    onClick={() => removeMember(mem.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition"
                    title="Remove member"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl space-y-4">
            <h4 className="text-base font-bold text-white">Invite Team Collaborator</h4>
            <p className="text-xs text-slate-400">
              Grant role-based permissions to create, review, or publish social assets.
            </p>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@agency.com"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Access Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                >
                  <option value="editor">Editor (Draft & Create)</option>
                  <option value="reviewer">Reviewer (Approve & Publish)</option>
                  <option value="admin">Admin (Manage Accounts & Workspaces)</option>
                  <option value="viewer">Viewer (Read-Only Analytics)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)]"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Workspace Modal */}
      {isNewWsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl space-y-4">
            <h4 className="text-base font-bold text-white">Create Brand Workspace</h4>
            <p className="text-xs text-slate-400">
              Isolate content calendars, analytics, and permissions for a new client.
            </p>

            <form onSubmit={handleCreateWs} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={wsName}
                  onChange={(e) => setWsName(e.target.value)}
                  placeholder="e.g. Apex Media Group"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Industry / Category
                </label>
                <input
                  type="text"
                  value={wsIndustry}
                  onChange={(e) => setWsIndustry(e.target.value)}
                  placeholder="e.g. Creator Economy, E-Commerce"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewWsModalOpen(false)}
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
    </div>
  );
}

