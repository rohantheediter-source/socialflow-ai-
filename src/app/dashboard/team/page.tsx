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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              Brands & Team Members
            </h1>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-black uppercase tracking-wider bg-purple-500/20 text-purple-400 border border-purple-500/40">
              Agency Mode
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Manage multiple client brands, invite team members, and approve posts before they go live.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsNewWsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-black uppercase bg-[#1E293B] text-slate-200 hover:text-white border-2 border-white/20 shadow-[2px_2px_0px_#00F59B] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition"
          >
            <Building className="w-3.5 h-3.5 text-[#00F59B]" />
            <span>+ Add Brand</span>
          </button>

          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition"
          >
            <UserPlus className="w-4 h-4 stroke-[3]" />
            <span>Invite Co-worker</span>
          </button>
        </div>
      </div>

      {/* Brand Profile Overview & Settings */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-lg border-2 border-black shadow-[2px_2px_0px_#fff]">
              {workspace.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-base font-black text-white">{workspace.name}</h3>
              <p className="text-xs text-slate-400 font-medium">Industry: {workspace.industry}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-300 uppercase">Switch Active Brand:</span>
            <select
              value={workspace.id}
              onChange={(e) => switchWorkspace(e.target.value)}
              className="text-xs font-bold rounded-xl bg-slate-950 border-2 border-white/20 px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00F59B]"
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
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-1">
            <span className="text-slate-300 font-black uppercase block flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#00F59B]" />
              Brand Tone & Voice
            </span>
            <p className="text-slate-200 font-medium">{workspace.brandVoice}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-1">
            <span className="text-slate-300 font-black uppercase block flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-cyan-400" />
              Default Campaign Hashtags
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {workspace.defaultHashtags.map((tag) => (
                <span key={tag} className="text-cyan-400 font-mono font-bold bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Approval Queue */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F59E0B] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white uppercase">Waiting for Your Approval</h3>
          </div>
          <span className="text-xs text-amber-400 font-mono font-black uppercase px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30">
            {pendingApprovals.length} post{pendingApprovals.length !== 1 ? 's' : ''} to review
          </span>
        </div>

        {pendingApprovals.length === 0 ? (
          <div className="py-8 text-center text-xs font-bold text-slate-400 bg-slate-950/50 rounded-xl border border-white/10">
            ✅ All clean! No posts currently waiting for approval.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingApprovals.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded-xl bg-slate-950 border-2 border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white truncate">
                      Drafted by {post.author.name}
                    </span>
                    <span className="text-[10px] text-amber-400 font-black uppercase px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                      Needs Sign-off
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-medium">
                    {post.content}
                  </p>
                  <span className="text-[11px] text-slate-400 block font-mono">
                    Scheduled: {new Date(post.scheduledFor).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => rejectPost(post.id, 'Needs revision')}
                    className="px-3.5 py-2 rounded-xl text-xs font-black uppercase bg-slate-800 text-slate-300 hover:text-white border-2 border-white/10 active:translate-x-0.5 active:translate-y-0.5 transition"
                  >
                    Send Back
                  </button>
                  <button
                    onClick={() => approvePost(post.id)}
                    className="px-4 py-2 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition"
                  >
                    Approve & Schedule
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Team Members List */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users2 className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-black text-white uppercase">Who Has Access</h3>
          </div>
          <span className="text-xs font-bold text-slate-300">
            {members.length} team member{members.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="divide-y-2 divide-white/10">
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
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] p-6 space-y-4">
            <h4 className="text-base font-black text-white uppercase">Invite Team Member</h4>
            <p className="text-xs text-slate-300 font-medium">
              Give your co-worker access to create, review, or schedule social media posts.
            </p>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-300 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@agency.com"
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-300 uppercase mb-1">
                  Access Level (What can they do?)
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="w-full text-xs font-bold rounded-xl bg-slate-950 border-2 border-white/15 px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                >
                  <option value="editor">Editor — Can write posts & drafts</option>
                  <option value="reviewer">Reviewer — Can approve & publish posts</option>
                  <option value="admin">Admin — Full account settings access</option>
                  <option value="viewer">Viewer — Read-only reports & analytics</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5"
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
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#A855F7] p-6 space-y-4">
            <h4 className="text-base font-black text-white uppercase">Add Brand Workspace</h4>
            <p className="text-xs text-slate-300 font-medium">
              Keep calendars, scheduled posts, and stats cleanly separate for this new client.
            </p>

            <form onSubmit={handleCreateWs} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-300 uppercase mb-1">
                  Brand or Company Name
                </label>
                <input
                  type="text"
                  required
                  value={wsName}
                  onChange={(e) => setWsName(e.target.value)}
                  placeholder="e.g. Acme Coffee Roasters"
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-300 uppercase mb-1">
                  Category / Industry
                </label>
                <input
                  type="text"
                  value={wsIndustry}
                  onChange={(e) => setWsIndustry(e.target.value)}
                  placeholder="e.g. Food & Beverage, Fitness, Tech"
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewWsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5"
                >
                  Create Brand
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

