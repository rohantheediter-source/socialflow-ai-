'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { PlatformBadge } from '@/components/PlatformBadge';
import { Platform, InboxMessage } from '@/types';
import {
  MessageSquare,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Send,
  Sparkles,
  ShieldAlert,
  User,
  ThumbsUp,
  MessageCircle,
  AlertCircle,
  Check,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function InboxPage() {
  const { messages, replyToMessage, updateMessageStatus, workspace, user } = useSocialPilotStore();

  const [selectedMessageId, setSelectedMessageId] = useState<string>(messages[0]?.id || '');
  const [filterStatus, setFilterStatus] = useState<'all' | 'unread' | 'resolved'>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [replyText, setReplyText] = useState<string>('');

  const activeMessage = messages.find((m) => m.id === selectedMessageId) || messages[0];

  const filteredMessages = messages.filter((m) => {
    if (filterStatus === 'unread' && m.status !== 'unread') return false;
    if (filterStatus === 'resolved' && m.status !== 'resolved') return false;
    if (platformFilter !== 'all' && m.platform !== platformFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        m.authorName.toLowerCase().includes(q) ||
        m.content.toLowerCase().includes(q) ||
        (m.postTitle && m.postTitle.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  // AI Suggestions for active message
  const aiSuggestions = [
    {
      tone: 'Supportive & Enthusiastic',
      text: `Thanks for the kind words, ${activeMessage?.authorName?.split(' ')[0]}! Really appreciate your support. More breakdowns coming next week!`,
    },
    {
      tone: 'B2B Professional',
      text: `Thank you for reaching out! In SocialPilot AI, multi-brand agency workspaces are completely isolated with dedicated client reporting. Would you like a 10-minute walkthrough?`,
    },
    {
      tone: 'Conversation Starter',
      text: `Great point! What do you think is the biggest hurdle for teams trying to execute this in 2026?`,
    },
  ];

  const handleApplyAiSuggestion = (suggestion: string) => {
    setReplyText(suggestion);
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !activeMessage) return;
    replyToMessage(activeMessage.id, replyText.trim(), true);
    setReplyText('');
    try {
      confetti({
        particleCount: 40,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#00F59B', '#10B981'],
      });
    } catch {
      // fallback
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Unified Social Inbox
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Safe AI Guardrails
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Centralized engagement hub. Review incoming comments, DMs, and approve AI suggested replies safely.
          </p>
        </div>

        {/* Safety Guardrail Notice */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/[0.08] text-xs text-slate-300">
          <Lock className="w-3.5 h-3.5 text-[#00F59B]" />
          <span>Explicit Human Authorization Required for All Dispatches</span>
        </div>
      </div>

      {/* Main Inbox View: 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
        {/* Left: Message List Column (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] flex flex-col overflow-hidden">
          {/* Search & Filter Bar */}
          <div className="p-4 border-b border-white/[0.08] space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search messages, users, or posts..."
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.08] pl-9 pr-3 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-1">
                {(['all', 'unread', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                      filterStatus === st
                        ? 'bg-[#00F59B] text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white bg-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="text-xs rounded-lg bg-slate-950 border border-white/[0.08] px-2.5 py-1 text-slate-300"
              >
                <option value="all">All Channels</option>
                <option value="linkedin">LinkedIn</option>
                <option value="x">X (Twitter)</option>
                <option value="instagram">Instagram</option>
                <option value="youtube">YouTube</option>
              </select>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
            {filteredMessages.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No matching conversations found.
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = msg.id === activeMessage?.id;
                return (
                  <div
                    key={msg.id}
                    onClick={() => setSelectedMessageId(msg.id)}
                    className={`p-4 transition cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#10192A] border-l-4 border-l-[#00F59B]'
                        : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <img
                      src={msg.authorAvatar}
                      alt={msg.authorName}
                      className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10 shrink-0 mt-0.5"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white truncate">
                          {msg.authorName}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono shrink-0">
                          {msg.createdAt}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <PlatformBadge platform={msg.platform} showLabel={false} size="sm" />
                        <span className="text-[10px] text-slate-400 font-mono">
                          {msg.type === 'dm' ? 'Direct Message' : 'Comment'}
                        </span>
                        {msg.status === 'unread' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00F59B]" />
                        )}
                      </div>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {msg.content}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Conversation Thread & AI Reply Assistant (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] flex flex-col justify-between overflow-hidden p-6 space-y-5">
          {activeMessage ? (
            <>
              {/* Thread Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <img
                    src={activeMessage.authorAvatar}
                    alt={activeMessage.authorName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white">{activeMessage.authorName}</h3>
                    <p className="text-[11px] text-slate-400">
                      {activeMessage.authorHandle} • via {activeMessage.platform.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      activeMessage.status === 'resolved'
                        ? 'bg-[#00F59B]/10 text-[#00F59B]'
                        : 'bg-amber-500/10 text-amber-400'
                    }`}
                  >
                    {activeMessage.status}
                  </span>

                  <button
                    onClick={() =>
                      updateMessageStatus(
                        activeMessage.id,
                        activeMessage.status === 'resolved' ? 'unread' : 'resolved'
                      )
                    }
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white transition"
                  >
                    {activeMessage.status === 'resolved' ? 'Mark Unread' : 'Mark Resolved'}
                  </button>
                </div>
              </div>

              {/* Original Post Context (if comment) */}
              {activeMessage.postTitle && (
                <div className="p-3 rounded-xl bg-slate-950/70 border border-white/[0.06] flex items-center gap-3">
                  {activeMessage.postThumbnail && (
                    <img
                      src={activeMessage.postThumbnail}
                      alt="Post Thumbnail"
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      In response to post:
                    </span>
                    <p className="text-xs font-medium text-slate-200 truncate">
                      {activeMessage.postTitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Message Content & History */}
              <div className="flex-1 space-y-4 overflow-y-auto max-h-72 pr-2">
                {/* Incoming message bubble */}
                <div className="flex items-start gap-2.5 max-w-xl">
                  <div className="p-3.5 rounded-2xl rounded-tl-sm bg-slate-900 border border-white/[0.06] text-xs text-slate-100 leading-relaxed space-y-1">
                    <p>{activeMessage.content}</p>
                    <span className="text-[10px] text-slate-500 font-mono block text-right">
                      {activeMessage.createdAt}
                    </span>
                  </div>
                </div>

                {/* Replies */}
                {activeMessage.replies.map((rep) => (
                  <div key={rep.id} className="flex items-start justify-end gap-2.5">
                    <div className="p-3.5 rounded-2xl rounded-tr-sm bg-[#00F59B]/15 border border-[#00F59B]/30 text-xs text-slate-100 leading-relaxed space-y-1 max-w-xl">
                      <p>{rep.content}</p>
                      <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400 font-mono">
                        {rep.isAiGenerated && (
                          <span className="text-[#00F59B] flex items-center gap-1 font-bold">
                            <Sparkles className="w-2.5 h-2.5" />
                            AI Assisted Reply
                          </span>
                        )}
                        <span>{rep.createdAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI-Generated Reply Suggestions Bar */}
              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#00F59B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Reply Suggestions (Click to insert & edit)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {aiSuggestions.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleApplyAiSuggestion(sug.text)}
                      className="p-2.5 rounded-xl bg-slate-950 border border-white/[0.06] hover:border-[#00F59B]/40 text-left transition space-y-1 group cursor-pointer"
                    >
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-[#00F59B]">
                        {sug.tone}
                      </span>
                      <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                        {sug.text}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Safe Reply Input Composer */}
              <div className="space-y-2">
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Review or write your reply... (Nothing is sent without clicking Send)"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                />

                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    Will be published as <b>{workspace.name}</b>
                  </span>

                  <button
                    onClick={handleSendReply}
                    disabled={!replyText.trim()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition disabled:opacity-40 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Verified Reply</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-24 text-center text-xs text-slate-500">
              Select a conversation from the left to start replying.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

