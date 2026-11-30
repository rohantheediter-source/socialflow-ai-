import React, { useState, useEffect } from 'react';
import {
  Plus,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
  Wand2,
  Hash,
  RefreshCw,
  CheckCircle2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post, SocialPlatform } from '../types';

export const CalendarPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [showCalendarPlanModal, setShowCalendarPlanModal] = useState(false);

  // New post modal state
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(['instagram']);
  const [scheduledDate, setScheduledDate] = useState(new Date(Date.now() + 86400000).toISOString().slice(0, 16));
  const [requireApproval, setRequireApproval] = useState(true);

  // Gemini AI Loading States & Feedback
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [isGeneratingHashtags, setIsGeneratingHashtags] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [calendarPlan, setCalendarPlan] = useState<any[]>([]);
  const [planNotes, setPlanNotes] = useState('');
  const [aiNotice, setAiNotice] = useState<string | null>(null);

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

  // 1. Gemini AI Caption Generation
  const handleAiGenerateCaption = async () => {
    const topic = newTitle.trim() || 'Autonomous AI Workflows & Social Media Growth';
    try {
      setIsGeneratingCaption(true);
      setAiNotice(null);
      const res = await ApiClient.generateAiCaption({
        topic,
        platform: selectedPlatforms[0] || 'instagram'
      });
      if (res && res.caption) {
        setNewContent(res.caption);
        if (!newTitle) setNewTitle(res.hook || topic);
        setAiNotice(res.isLiveGemini ? '✨ Generated via live Google Gemini API!' : '⚡ Generated via AI Template');
      }
    } catch (err: any) {
      alert(err.message || 'AI Caption generation failed');
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  // 2. Gemini AI Hashtag Generation
  const handleAiGenerateHashtags = async () => {
    const topic = newTitle.trim() || newContent.slice(0, 30) || 'AI Technology';
    try {
      setIsGeneratingHashtags(true);
      const res = await ApiClient.generateAiHashtags({
        topic,
        platform: selectedPlatforms[0] || 'instagram',
        count: 8
      });
      if (res && res.hashtags && res.hashtags.length > 0) {
        const tagsString = res.hashtags.join(' ');
        setNewContent((prev) => prev ? `${prev}\n\n${tagsString}` : tagsString);
      }
    } catch (err: any) {
      alert(err.message || 'AI Hashtags generation failed');
    } finally {
      setIsGeneratingHashtags(false);
    }
  };

  // 3. Gemini Content Rewriting
  const handleAiRewrite = async (goal: 'viral_hook' | 'shorter' | 'professional') => {
    if (!newContent.trim()) {
      alert('Please enter or generate caption text first before rewriting.');
      return;
    }
    try {
      setIsRewriting(true);
      const res = await ApiClient.rewriteAiContent({
        content: newContent,
        goal,
        platform: selectedPlatforms[0]
      });
      if (res && res.rewritten) {
        setNewContent(res.rewritten);
        setAiNotice(`✨ Rewritten for ${goal.replace('_', ' ')} (${res.changesSummary})`);
      }
    } catch (err: any) {
      alert(err.message || 'AI Rewriting failed');
    } finally {
      setIsRewriting(false);
    }
  };

  // 4. Gemini Strategic Calendar Plan Generation
  const handleGenerateAiCalendarPlan = async () => {
    try {
      setIsGeneratingPlan(true);
      setShowCalendarPlanModal(true);
      const res = await ApiClient.generateAiCalendarSuggestions({
        niche: 'AI Tools & SaaS Growth',
        platforms: ['instagram', 'youtube', 'x', 'linkedin'],
        daysCount: 7
      });
      if (res && res.schedule) {
        setCalendarPlan(res.schedule);
        setPlanNotes(res.cadenceNotes || '');
      }
    } catch (err: any) {
      alert(err.message || 'Failed to generate calendar plan');
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Apply an AI suggested slot to schedule form
  const handleApplySuggestion = (item: any) => {
    setNewTitle(item.title);
    setNewContent(item.captionDraft);
    setSelectedPlatforms([item.platform as SocialPlatform]);
    setShowCalendarPlanModal(false);
    setShowNewPostModal(true);
  };

  // Generate 7 days for current week view
  const getDaysOfWeek = () => {
    const today = new Date();
    today.setDate(today.getDate() + currentWeekOffset * 7);
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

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
          <h2 className="text-2xl font-bold tracking-tight text-white">Content Publishing Calendar</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Algorithmic schedule planner powered by Google Gemini AI. Visualizes recommended posting windows and pending approvals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Week Navigation */}
          <div className="flex items-center bg-[#101827] border border-[#1F2E47] rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setCurrentWeekOffset((prev) => prev - 1)}
              className="p-1.5 hover:bg-[#151F30] rounded-lg text-secondary-slate hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-semibold text-white tracking-wide">
              {days[0].toLocaleDateString([], { month: 'short', day: 'numeric' })} – {days[6].toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </span>
            <button
              onClick={() => setCurrentWeekOffset((prev) => prev + 1)}
              className="p-1.5 hover:bg-[#151F30] rounded-lg text-secondary-slate hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleGenerateAiCalendarPlan}
            className="px-3.5 py-2 bg-[#101827] hover:bg-[#151F30] text-highlight-cyan border border-highlight-cyan/40 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Gemini Week Plan</span>
          </button>

          <button
            onClick={() => setShowNewPostModal(true)}
            className="btn-primary text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Algorithmic Timing Notice */}
      <div className="glass-card rounded-2xl p-4 border border-[#1F2E47] flex items-center justify-between text-xs bg-gradient-to-r from-primary-blue/10 via-[#151F30] to-accent-purple/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-blue/20 flex items-center justify-center border border-primary-blue/30 text-highlight-cyan">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-secondary-slate font-medium">
            <strong className="text-white">AI Algorithmic Best Slot:</strong> Peak engagement window occurs daily at{' '}
            <strong className="text-highlight-cyan">15:30 UTC (11:30 AM EST / 8:30 AM PST)</strong>.
          </span>
        </div>
        <span className="text-[10px] font-mono text-highlight-cyan bg-highlight-cyan/10 px-3 py-1 rounded-full border border-highlight-cyan/30 font-semibold">
          Optimal: 1.4 posts/day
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
              className={`min-h-[440px] rounded-2xl border p-3.5 flex flex-col justify-between transition-all ${
                isToday
                  ? 'glass-card border-primary-blue/60 shadow-glow-blue ring-1 ring-primary-blue/40 bg-gradient-to-b from-[#151F30] to-[#101827]'
                  : 'glass-card border-[#1F2E47]'
              }`}
            >
              <div>
                {/* Day Header */}
                <div className="flex items-center justify-between border-b border-[#1F2E47] pb-2.5 mb-3">
                  <span className="text-xs font-bold text-secondary-slate uppercase tracking-wider">
                    {day.toLocaleDateString([], { weekday: 'short' })}
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
                      isToday
                        ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                        : 'text-primary-text bg-[#101827]'
                    }`}
                  >
                    {day.getDate()}
                  </span>
                </div>

                {/* Day Posts List */}
                <div className="space-y-2.5">
                  {dayPosts.map((p) => (
                    <div
                      key={p.id}
                      className={`p-3 rounded-xl border text-xs space-y-2 transition-all ${
                        p.status === 'published'
                          ? 'bg-[#101827]/70 border-[#1F2E47] text-secondary-slate'
                          : p.status === 'pending_approval'
                          ? 'bg-amber-500/10 border-amber-500/30 text-white'
                          : 'bg-primary-blue/10 border-primary-blue/30 text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {p.platforms.map((plat) => (
                            <PlatformBadge key={plat} platform={plat} showLabel={false} size="sm" />
                          ))}
                        </div>
                        <span className="text-[10px] text-secondary-slate font-mono flex items-center gap-1">
                          <Clock className="w-3 h-3 text-secondary-slate" />
                          {new Date(p.scheduledFor || p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <p className="font-semibold text-white line-clamp-2 leading-tight">
                        {p.title || p.content}
                      </p>

                      <div className="pt-1.5 flex items-center justify-between text-[10px]">
                        <span className={`capitalize font-mono font-medium ${
                          p.status === 'published' ? 'text-emerald-400' : p.status === 'pending_approval' ? 'text-amber-400' : 'text-highlight-cyan'
                        }`}>
                          {p.status.replace('_', ' ')}
                        </span>

                        {p.status === 'pending_approval' && (
                          <button
                            onClick={() => handleApprove(p.id)}
                            className="px-2 py-0.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold rounded-lg shadow-sm hover:brightness-110 transition-all"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {dayPosts.length === 0 && (
                    <div className="h-32 flex flex-col items-center justify-center text-center text-secondary-slate/60 border border-dashed border-[#1F2E47] rounded-xl p-3">
                      <span className="text-[11px]">No posts scheduled</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Slot Indicator */}
              <div className="pt-2.5 border-t border-[#1F2E47]/60 text-[10px] text-secondary-slate text-center font-mono">
                Optimal: 15:30 UTC
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Post Modal with Gemini AI Integration */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-card border border-primary-blue/40 rounded-2xl max-w-lg w-full p-6 space-y-4 bg-[#101827] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
              <h3 className="text-sm font-bold text-white tracking-wide">Schedule New Post with Gemini AI</h3>
              <button onClick={() => setShowNewPostModal(false)} className="text-secondary-slate hover:text-white w-7 h-7 rounded-lg hover:bg-[#151F30] flex items-center justify-center">✕</button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white mb-1.5">Target Platforms</label>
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
                        className={`px-3 py-1.5 rounded-xl text-xs border capitalize transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-semibold shadow-sm'
                            : 'border-[#1F2E47] bg-[#151F30]/60 text-secondary-slate hover:text-white'
                        }`}
                      >
                        {p === 'x' ? 'X (Twitter)' : p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-white">Title / Internal Concept</label>
                  <button
                    type="button"
                    onClick={handleAiGenerateCaption}
                    disabled={isGeneratingCaption}
                    className="text-[11px] text-highlight-cyan hover:underline font-semibold flex items-center gap-1"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>{isGeneratingCaption ? 'Drafting with Gemini...' : 'Generate with Gemini'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Why Multi-Agent AI beats single prompts"
                  className="input-field text-xs"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-white">Post Caption & Content</label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAiGenerateHashtags}
                      disabled={isGeneratingHashtags}
                      className="text-[10px] bg-[#151F30] hover:bg-primary-blue/20 text-secondary-slate hover:text-highlight-cyan px-2 py-0.5 rounded-md border border-[#1F2E47] flex items-center gap-1 transition-colors"
                      title="Add Gemini Hashtags"
                    >
                      <Hash className="w-2.5 h-2.5" />
                      <span>{isGeneratingHashtags ? 'Adding...' : '+ Hashtags'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAiRewrite('viral_hook')}
                      disabled={isRewriting}
                      className="text-[10px] bg-[#151F30] hover:bg-primary-blue/20 text-secondary-slate hover:text-highlight-cyan px-2 py-0.5 rounded-md border border-[#1F2E47] flex items-center gap-1 transition-colors"
                      title="Rewrite for viral hook"
                    >
                      <RefreshCw className={`w-2.5 h-2.5 ${isRewriting ? 'animate-spin' : ''}`} />
                      <span>Rewrite Hook</span>
                    </button>
                  </div>
                </div>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Write caption, or tap 'Generate with Gemini' above to create automatically..."
                  className="input-field text-xs resize-none"
                />
                {aiNotice && (
                  <span className="text-[11px] text-highlight-cyan block mt-1 font-mono">{aiNotice}</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white mb-1.5">Scheduled Date & Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="input-field text-xs font-mono"
                  />
                </div>

                <div className="flex items-center gap-2.5 pt-6">
                  <input
                    type="checkbox"
                    id="reqAppr"
                    checked={requireApproval}
                    onChange={(e) => setRequireApproval(e.target.checked)}
                    className="w-4 h-4 rounded text-primary-blue accent-primary-blue bg-[#151F30] border-[#1F2E47]"
                  />
                  <label htmlFor="reqAppr" className="text-xs text-secondary-slate font-medium select-none cursor-pointer">
                    Require approval before broadcast
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#1F2E47]">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-secondary-slate hover:text-white hover:bg-[#151F30] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs"
                >
                  Schedule Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gemini AI Calendar Plan Modal */}
      {showCalendarPlanModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-card border border-highlight-cyan/40 rounded-2xl max-w-2xl w-full p-6 space-y-4 bg-[#101827] shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-highlight-cyan" />
                <h3 className="text-base font-bold text-white tracking-wide">Google Gemini Strategic Weekly Plan</h3>
              </div>
              <button onClick={() => setShowCalendarPlanModal(false)} className="text-secondary-slate hover:text-white w-7 h-7 rounded-lg hover:bg-[#151F30] flex items-center justify-center">✕</button>
            </div>

            {isGeneratingPlan ? (
              <div className="py-12 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-highlight-cyan animate-spin mx-auto" />
                <p className="text-xs text-secondary-slate">Google Gemini is calculating peak engagement windows and generating weekly topics...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {planNotes && (
                  <div className="p-3 bg-primary-blue/15 border border-primary-blue/30 rounded-xl text-xs text-highlight-cyan">
                    {planNotes}
                  </div>
                )}

                <div className="space-y-2.5">
                  {calendarPlan.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#151F30] border border-[#1F2E47] flex items-start justify-between gap-3 hover:border-highlight-cyan/40 transition-colors">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{item.dayOfWeek}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-highlight-cyan/15 text-highlight-cyan">
                            {item.recommendedTime}
                          </span>
                          <span className="text-[10px] text-secondary-slate capitalize font-semibold">({item.platform} • {item.format})</span>
                        </div>
                        <h4 className="text-xs font-bold text-white/90">{item.title}</h4>
                        <p className="text-[11px] text-secondary-slate line-clamp-2">{item.captionDraft}</p>
                      </div>

                      <button
                        onClick={() => handleApplySuggestion(item)}
                        className="px-3 py-1.5 bg-gradient-to-r from-primary-blue to-accent-purple text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm flex-shrink-0"
                      >
                        <span>Schedule</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
