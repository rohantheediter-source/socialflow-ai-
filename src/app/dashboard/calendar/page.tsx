'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { PostComposerModal } from '@/components/PostComposerModal';
import { PlatformBadge, StatusBadge } from '@/components/PlatformBadge';
import { Post, Platform, PostStatus } from '@/types';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Send,
  AlertCircle,
  CheckCircle2,
  Filter,
  UserCheck,
  Trash2,
  Sparkles,
  RefreshCw,
  ExternalLink,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CalendarPage() {
  const { posts, publishPostNow, retryPost, approvePost, rejectPost, deletePost, workspace } =
    useSocialPilotStore();

  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 10, 1)); // Nov 2026
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [selectedPostDetail, setSelectedPostDetail] = useState<Post | null>(null);

  // Filter posts
  const filteredPosts = posts.filter((p) => {
    if (platformFilter !== 'all' && !p.platforms.includes(platformFilter as Platform)) return false;
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return true;
  });

  const daysInMonth = 30; // November has 30 days

  const handlePrevMonth = () => {
    const prev = new Date(currentDate);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentDate(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(currentDate);
    next.setMonth(next.getMonth() + 1);
    setCurrentDate(next);
  };

  const getPostsForDay = (day: number) => {
    return filteredPosts.filter((p) => {
      const pDate = new Date(p.scheduledFor);
      return pDate.getDate() === day;
    });
  };

  const handlePublish = (postId: string) => {
    publishPostNow(postId);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00F59B', '#10B981', '#38BDF8'],
      });
    } catch {
      // fallback
    }
  };

  const weekDays = [
    { name: 'Sun', date: 1 },
    { name: 'Mon', date: 2 },
    { name: 'Tue', date: 3 },
    { name: 'Wed', date: 4 },
    { name: 'Thu', date: 5 },
    { name: 'Fri', date: 6 },
    { name: 'Sat', date: 7 },
  ];

  const timeSlots = [
    { label: '09:00 AM', hour: 9 },
    { label: '12:00 PM', hour: 12 },
    { label: '03:30 PM', hour: 15 },
    { label: '06:00 PM', hour: 18 },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Content Calendar
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Cross-Platform
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Visual planning, drag & drop scheduling, and approval workflows across 6 connected networks.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsComposerOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Calendar Navigation & Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08]">
        {/* Month & Month Arrows */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 border border-white/[0.08] rounded-xl p-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-bold text-white min-w-[130px] text-center">
              November 2026
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/[0.08]">
            {(['month', 'week', 'day'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition cursor-pointer ${
                  viewMode === mode
                    ? 'bg-[#00F59B] text-slate-950 font-bold shadow-[0_0_8px_rgba(0,245,155,0.3)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Platform Filter */}
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00F59B]"
          >
            <option value="all">All Channels</option>
            <option value="linkedin">LinkedIn</option>
            <option value="instagram">Instagram</option>
            <option value="x">X (Twitter)</option>
            <option value="tiktok">TikTok</option>
            <option value="youtube">YouTube</option>
            <option value="facebook">Facebook</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00F59B]"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="pending_approval">Pending Approval</option>
            <option value="published">Published</option>
            <option value="failed">Failed</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {/* VIEW 1: MONTH CALENDAR GRID */}
      {viewMode === 'month' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] overflow-hidden shadow-2xl">
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 border-b border-white/[0.08] bg-slate-950 text-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Calendar Days Matrix */}
          <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-white/[0.06] bg-slate-900/40 min-h-[560px]">
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const dayPosts = getPostsForDay(dayNum);
              const isToday = dayNum === 7;

              return (
                <div
                  key={dayNum}
                  className={`p-2 min-h-[110px] flex flex-col justify-between transition-colors ${
                    isToday ? 'bg-[#00F59B]/5' : 'hover:bg-slate-850/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isToday
                          ? 'bg-[#00F59B] text-slate-950 shadow-[0_0_8px_#00F59B]'
                          : 'text-slate-400'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {dayPosts.length > 0 && (
                      <span className="text-[10px] font-mono text-slate-500">
                        {dayPosts.length} post{dayPosts.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  {/* Posts Cards inside cell */}
                  <div className="space-y-1.5 flex-1">
                    {dayPosts.map((post) => (
                      <div
                        key={post.id}
                        onClick={() => setSelectedPostDetail(post)}
                        className={`p-2 rounded-lg border text-left cursor-pointer transition group ${
                          post.status === 'failed'
                            ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                            : post.status === 'published'
                            ? 'bg-slate-950/80 border-[#00F59B]/20 text-slate-300'
                            : post.status === 'pending_approval'
                            ? 'bg-amber-950/30 border-amber-500/30 text-amber-200'
                            : 'bg-slate-950/90 border-white/[0.08] hover:border-[#00F59B]/40 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="flex gap-1">
                            {post.platforms.map((p) => (
                              <PlatformBadge key={p} platform={p} showLabel={false} size="sm" />
                            ))}
                          </div>
                          <StatusBadge status={post.status} />
                        </div>
                        <p className="text-[11px] line-clamp-1 font-medium">{post.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: WEEK TIMELINE GRID (WITH TIME SLOTS) */}
      {viewMode === 'week' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] overflow-hidden shadow-2xl">
          {/* Week Days Header */}
          <div className="grid grid-cols-8 border-b border-white/[0.08] bg-slate-950 text-center py-3 text-xs font-bold text-slate-300">
            <div className="text-slate-500 uppercase text-[10px] tracking-wider">Slot</div>
            {weekDays.map((d) => (
              <div key={d.name} className={d.date === 7 ? 'text-[#00F59B]' : ''}>
                <span className="block text-[10px] text-slate-500 uppercase font-mono">{d.name}</span>
                <span className="text-sm font-bold">{d.date} Nov</span>
              </div>
            ))}
          </div>

          {/* Time Rows */}
          <div className="divide-y divide-white/[0.06] bg-slate-900/40">
            {timeSlots.map((slot) => (
              <div key={slot.label} className="grid grid-cols-8 divide-x divide-white/[0.06] min-h-[100px]">
                {/* Time Label Column */}
                <div className="p-3 bg-slate-950/60 flex items-center justify-center font-mono text-[11px] text-slate-400">
                  {slot.label}
                </div>

                {/* 7 Days Columns */}
                {weekDays.map((d) => {
                  const dayPosts = getPostsForDay(d.date);
                  return (
                    <div
                      key={d.date}
                      className="p-2 space-y-1.5 hover:bg-slate-800/20 transition flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        {dayPosts.map((post) => (
                          <div
                            key={post.id}
                            onClick={() => setSelectedPostDetail(post)}
                            className="p-2 rounded-lg bg-slate-950 border border-white/[0.08] text-xs cursor-pointer hover:border-[#00F59B]/40 transition"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <PlatformBadge platform={post.platforms[0] || 'linkedin'} showLabel={false} size="sm" />
                              <StatusBadge status={post.status} />
                            </div>
                            <p className="text-[11px] text-slate-200 line-clamp-2">{post.content}</p>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => setIsComposerOpen(true)}
                        className="opacity-0 hover:opacity-100 focus:opacity-100 py-1 text-[10px] text-[#00F59B] text-center w-full transition"
                      >
                        + Add Post
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: DAY AGENDA VIEW */}
      {viewMode === 'day' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
            <div>
              <h3 className="text-base font-bold text-white">Daily Publishing Agenda • Saturday, Nov 7, 2026</h3>
              <p className="text-xs text-slate-400">Chronological schedule of dispatches for today.</p>
            </div>
            <button
              onClick={() => setIsComposerOpen(true)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950"
            >
              + Add to Agenda
            </button>
          </div>

          <div className="space-y-4">
            {getPostsForDay(7).length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No posts scheduled for this day. Click "+ Add to Agenda" to schedule one.
              </div>
            ) : (
              getPostsForDay(7).map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPostDetail(post)}
                  className="p-5 rounded-2xl bg-slate-950 border border-white/[0.08] hover:border-[#00F59B]/40 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      {post.platforms.map((p) => (
                        <PlatformBadge key={p} platform={p} />
                      ))}
                      <StatusBadge status={post.status} />
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{post.content}</p>
                    <span className="text-[11px] text-cyan-400 font-mono">
                      Scheduled for {new Date(post.scheduledFor).toLocaleTimeString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePublish(post.id);
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90"
                    >
                      Publish Now
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Post Detail Drawer / Modal */}
      {selectedPostDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <StatusBadge status={selectedPostDetail.status} />
                <span className="text-xs text-slate-400">Post Details</span>
              </div>
              <button
                onClick={() => setSelectedPostDetail(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Target Channels:</span>
                <div className="flex gap-1">
                  {selectedPostDetail.platforms.map((p) => (
                    <PlatformBadge key={p} platform={p} />
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                {selectedPostDetail.content}
              </div>

              {selectedPostDetail.failureReason && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-rose-400">
                    <AlertCircle className="w-4 h-4" />
                    <span>Publishing Failure Diagnostics</span>
                  </div>
                  <p>{selectedPostDetail.failureReason}</p>
                </div>
              )}

              <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
                <span>Scheduled for: {new Date(selectedPostDetail.scheduledFor).toLocaleString()}</span>
                <span>By {selectedPostDetail.author.name}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
              <button
                onClick={() => {
                  deletePost(selectedPostDetail.id);
                  setSelectedPostDetail(null);
                }}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2">
                {selectedPostDetail.status === 'failed' && (
                  <button
                    onClick={() => {
                      retryPost(selectedPostDetail.id);
                      setSelectedPostDetail(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500 text-white hover:bg-rose-600 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry Publishing</span>
                  </button>
                )}

                {selectedPostDetail.status === 'pending_approval' && (
                  <>
                    <button
                      onClick={() => {
                        rejectPost(selectedPostDetail.id, 'Needs revision');
                        setSelectedPostDetail(null);
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white"
                    >
                      Request Revisions
                    </button>
                    <button
                      onClick={() => {
                        approvePost(selectedPostDetail.id);
                        setSelectedPostDetail(null);
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90"
                    >
                      Approve Post
                    </button>
                  </>
                )}

                {selectedPostDetail.status === 'scheduled' && (
                  <button
                    onClick={() => {
                      handlePublish(selectedPostDetail.id);
                      setSelectedPostDetail(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publish Immediately</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post Composer Modal */}
      <PostComposerModal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
      />
    </div>
  );
}
