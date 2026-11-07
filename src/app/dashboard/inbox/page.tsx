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
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Messages & Comments
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              1-Click Replies
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            All your social comments and messages in one simple inbox. Powered by safe AI reply drafts.
          </p>
        </div>

        {/* Safety Guardrail Notice */}
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950 border-2 border-white/20 shadow-[3px_3px_0px_#00F59B] text-xs font-bold text-white">
          <Lock className="w-4 h-4 text-[#00F59B] stroke-[2.5]" />
          <span>🛡️ No reply is ever sent without your 1-click confirmation</span>
        </div>
      </div>

      {/* Main Inbox View: 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
        {/* Left: Message List Column (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] flex flex-col overflow-hidden">
          {/* Search & Filter Bar */}
          <div className="p-4 border-b-2 border-white/10 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search messages by name or text..."
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/10 pl-9 pr-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {(['all', 'unread', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer border ${
                      filterStatus === st
                        ? 'bg-[#00F59B] text-slate-950 border-black shadow-[2px_2px_0px_#fff]'
                        : 'text-slate-300 hover:text-white bg-slate-900 border-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="text-xs font-bold rounded-lg bg-slate-950 border-2 border-white/15 px-3 py-1 text-slate-200"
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
          <div className="flex-1 overflow-y-auto divide-y-2 divide-white/10">
            {filteredMessages.length === 0 ? (
              <div className="py-16 text-center text-xs font-bold text-slate-400">
                No matching messages found.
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
                        ? 'bg-[#131D35] border-l-4 border-l-[#00F59B]'
                        : 'hover:bg-slate-900/80'
                    }`}
                  >
                    <img
                      src={msg.authorAvatar}
                      alt={msg.authorName}
                      className="w-10 h-10 rounded-xl object-cover border-2 border-black shadow-[1px_1px_0px_#fff] shrink-0 mt-0.5"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-white truncate">
                          {msg.authorName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">
                          {msg.createdAt}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <PlatformBadge platform={msg.platform} showLabel={false} size="sm" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase">
                          {msg.type === 'dm' ? 'Direct Message' : 'Public Comment'}
                        </span>
                        {msg.status === 'unread' && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-black uppercase bg-[#00F59B] text-slate-950 border border-black">
                            New
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed font-medium">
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
        <div className="lg:col-span-7 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] flex flex-col justify-between overflow-hidden p-6 space-y-5">
          {activeMessage ? (
            <>
              {/* Thread Header */}
              <div className="flex items-center justify-between pb-4 border-b-2 border-white/10">
                <div className="flex items-center gap-3">
                  <img
                    src={activeMessage.authorAvatar}
                    alt={activeMessage.authorName}
                    className="w-11 h-11 rounded-xl object-cover border-2 border-black shadow-[2px_2px_0px_#fff]"
                  />
                  <div>
                    <h3 className="text-sm font-black text-white">{activeMessage.authorName}</h3>
                    <p className="text-xs text-[#00F59B] font-mono font-bold">
                      {activeMessage.authorHandle} • via {activeMessage.platform.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                      activeMessage.status === 'resolved'
                        ? 'bg-[#00F59B] text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
                        : 'bg-amber-400 text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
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
                    className="px-3 py-1.5 rounded-xl text-xs font-black bg-slate-800 text-slate-200 hover:text-white border-2 border-white/20 hover:border-white/40 transition cursor-pointer"
                  >
                    {activeMessage.status === 'resolved' ? 'Mark Unread' : 'Mark Resolved'}
                  </button>
                </div>
              </div>

              {/* Original Post Context (if comment) */}
              {activeMessage.postTitle && (
                <div className="p-3 rounded-xl bg-slate-950 border-2 border-white/10 flex items-center gap-3">
                  {activeMessage.postThumbnail && (
                    <img
                      src={activeMessage.postThumbnail}
                      alt="Post Thumbnail"
                      className="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                      Under Your Post:
                    </span>
                    <p className="text-xs font-bold text-white truncate">
                      {activeMessage.postTitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Message Content & History */}
              <div className="flex-1 space-y-4 overflow-y-auto max-h-72 pr-2">
                {/* Incoming message bubble */}
                <div className="flex items-start gap-2.5 max-w-xl">
                  <div className="p-4 rounded-2xl rounded-tl-sm bg-slate-900 border-2 border-white/15 text-xs text-white leading-relaxed space-y-1 font-medium shadow-[2px_2px_0px_#1e293b]">
                    <p>{activeMessage.content}</p>
                    <span className="text-[10px] text-slate-400 font-mono block text-right">
                      {activeMessage.createdAt}
                    </span>
                  </div>
                </div>

                {/* Replies */}
                {activeMessage.replies.map((rep) => (
                  <div key={rep.id} className="flex items-start justify-end gap-2.5">
                    <div className="p-4 rounded-2xl rounded-tr-sm bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] text-xs leading-relaxed space-y-1 max-w-xl font-bold">
                      <p>{rep.content}</p>
                      <div className="flex items-center justify-between gap-3 text-[10px] text-slate-900 font-mono">
                        {rep.isAiGenerated && (
                          <span className="text-slate-950 flex items-center gap-1 font-black">
                            <Sparkles className="w-3 h-3 stroke-[3]" />
                            AI Reply (Approved by You)
                          </span>
                        )}
                        <span>{rep.createdAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI-Generated Reply Suggestions Bar */}
              <div className="space-y-2 pt-3 border-t-2 border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-black text-[#00F59B] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Click Any AI Reply Suggestion to Use:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {aiSuggestions.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleApplyAiSuggestion(sug.text)}
                      className="p-3 rounded-xl bg-slate-950 border-2 border-white/10 hover:border-[#00F59B] text-left transition space-y-1 group cursor-pointer"
                    >
                      <span className="text-[10px] font-black text-[#00F59B] uppercase tracking-wider block">
                        ⚡ {sug.tone}
                      </span>
                      <p className="text-[11px] text-slate-200 line-clamp-2 leading-relaxed font-medium">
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
                  placeholder="Review or edit your reply here... (Nothing is sent until you click the green button)"
                  className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 p-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                />

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    Posting officially as <b className="text-white underline decoration-[#00F59B]">{workspace.name}</b>
                  </span>

                  <button
                    onClick={handleSendReply}
                    disabled={!replyText.trim()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition disabled:opacity-40 cursor-pointer"
                  >
                    <Send className="w-4 h-4 stroke-[2.5]" />
                    <span>Approve & Send Reply Now</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-24 text-center text-xs font-bold text-slate-400">
              Select a message from the list to start replying.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

