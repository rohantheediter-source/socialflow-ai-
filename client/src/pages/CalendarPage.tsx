import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Plus,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post, SocialPlatform } from '../types';

export const CalendarPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  // New post modal state
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(['instagram']);
  const [scheduledDate, setScheduledDate] = useState(new Date(Date.now() + 86400000).toISOString().slice(0, 16));
  const [requireApproval, setRequireApproval] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await ApiClient.getPosts();
      setPosts(data.posts || []);
    } catch (err) {
      console.error('Failed to load posts for calendar:', err);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent) return;

    try {
      await ApiClient.createPost({
        title: newTitle,
        content: newContent,
        platforms: selectedPlatforms,
        scheduledFor: new Date(scheduledDate).toISOString(),
        approvalRequired: requireApproval
      });
      setShowNewPostModal(false);
      setNewTitle('');
      setNewContent('');
      loadPosts();
    } catch (err: any) {
      alert(err.message || 'Post creation failed');
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await ApiClient.approvePost(id);
      loadPosts();
    } catch (err: any) {
      alert(err.message || 'Approval failed');
    }
  };

  // Generate 7 days for current week view
  const getDaysOfWeek = () => {
    const today = new Date();
    today.setDate(today.getDate() + currentWeekOffset * 7);
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const days = getDaysOfWeek();

  const getPostsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return posts.filter((p) => {
      const pDate = (p.scheduledFor || p.createdAt).split('T')[0];
      return pDate === dateStr;
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Content Publishing Calendar</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Algorithmic schedule planner. Visualizes recommended posting windows and pending operator approvals.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Navigation */}
          <div className="flex items-center bg-sf-surface border border-sf-border rounded-md p-1">
            <button
              onClick={() => setCurrentWeekOffset((prev) => prev - 1)}
              className="p-1 hover:bg-sf-subtle rounded text-sf-dim hover:text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-semibold text-white">
              {days[0].toLocaleDateString([], { month: 'short', day: 'numeric' })} – {days[6].toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </span>
            <button
              onClick={() => setCurrentWeekOffset((prev) => prev + 1)}
              className="p-1 hover:bg-sf-subtle rounded text-sf-dim hover:text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setShowNewPostModal(true)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Algorithmic Timing Notice */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-3.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sf-muted">
            <strong className="text-white">AI Algorithmic Best Slot:</strong> Peak transatlantic engagement window occurs daily at <strong className="text-blue-400">15:30 UTC (11:30 AM EST / 8:30 AM PST)</strong>.
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Optimal Cadence: 1.4 posts/day
        </span>
      </div>

      {/* 7-Day Grid Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {days.map((day, idx) => {
          const isToday = new Date().toDateString() === day.toDateString();
          const dayPosts = getPostsForDay(day);

          return (
            <div
              key={idx}
              className={`min-h-[420px] rounded-lg border p-3 flex flex-col justify-between ${
                isToday
                  ? 'bg-sf-surface/90 border-blue-500/50 shadow-md ring-1 ring-blue-500/20'
                  : 'bg-sf-surface border-sf-border'
              }`}
            >
              <div>
                {/* Day Header */}
                <div className="flex items-center justify-between border-b border-sf-border pb-2 mb-2.5">
                  <span className="text-xs font-semibold text-sf-dim uppercase">
                    {day.toLocaleDateString([], { weekday: 'short' })}
                  </span>
                  <span
                    className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                      isToday ? 'bg-blue-600 text-white' : 'text-sf-text'
                    }`}
                  >
                    {day.getDate()}
                  </span>
                </div>

                {/* Day Posts List */}
                <div className="space-y-2">
                  {dayPosts.map((p) => (
                    <div
                      key={p.id}
                      className={`p-2.5 rounded-md border text-xs space-y-1.5 transition-all ${
                        p.status === 'published'
                          ? 'bg-sf-subtle/80 border-sf-border text-sf-muted'
                          : p.status === 'pending_approval'
                          ? 'bg-amber-500/10 border-amber-500/30 text-white'
                          : 'bg-blue-500/10 border-blue-500/30 text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {p.platforms.map((plat) => (
                            <PlatformBadge key={plat} platform={plat} showLabel={false} size="sm" />
                          ))}
                        </div>
                        <span className="text-[10px] text-sf-dim font-mono">
                          {new Date(p.scheduledFor || p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <p className="font-semibold text-white line-clamp-2 leading-tight">
                        {p.title || p.content}
                      </p>

                      <div className="pt-1 flex items-center justify-between text-[10px]">
                        <span className={`capitalize font-mono ${
                          p.status === 'published' ? 'text-emerald-400' : p.status === 'pending_approval' ? 'text-amber-400 font-bold' : 'text-blue-400'
                        }`}>
                          {p.status.replace('_', ' ')}
                        </span>

                        {p.status === 'pending_approval' && (
                          <button
                            onClick={() => handleApprove(p.id)}
                            className="px-1.5 py-0.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {dayPosts.length === 0 && (
                    <div className="h-28 flex flex-col items-center justify-center text-center text-sf-dim border border-dashed border-sf-border rounded-md p-2">
                      <span className="text-[10px]">No posts scheduled</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Slot Indicator */}
              <div className="pt-2 border-t border-sf-border/60 text-[10px] text-sf-dim text-center">
                Recommended: 15:30 UTC
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-sf-surface border border-sf-border rounded-lg max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-sf-border pb-3">
              <h3 className="text-sm font-semibold text-white">Schedule New Social Media Post</h3>
              <button onClick={() => setShowNewPostModal(false)} className="text-sf-dim hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Target Platforms</label>
                <div className="flex flex-wrap gap-2">
                  {(['instagram', 'youtube', 'linkedin', 'x', 'facebook'] as SocialPlatform[]).map((p) => {
                    const isSelected = selectedPlatforms.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            if (selectedPlatforms.length > 1) {
                              setSelectedPlatforms(selectedPlatforms.filter((item) => item !== p));
                            }
                          } else {
                            setSelectedPlatforms([...selectedPlatforms, p]);
                          }
                        }}
                        className={`px-2.5 py-1 rounded text-xs border capitalize ${
                          isSelected ? 'bg-sf-subtle border-blue-500 text-white font-semibold' : 'border-sf-border text-sf-dim'
                        }`}
                      >
                        {p === 'x' ? 'X (Twitter)' : p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Title / Internal Reference</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Autonomous Agents Explained"
                  className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-sf-muted mb-1">Post Caption & Content</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Write caption, hashtags, and links..."
                  className="w-full bg-sf-bg border border-sf-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-sf-muted mb-1">Scheduled Date & Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full bg-sf-bg border border-sf-border rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="reqAppr"
                    checked={requireApproval}
                    onChange={(e) => setRequireApproval(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 accent-blue-600"
                  />
                  <label htmlFor="reqAppr" className="text-xs text-sf-text select-none">
                    Require approval before broadcast
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-sf-border">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="px-3 py-1.5 rounded text-xs text-sf-muted hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold"
                >
                  Schedule Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

