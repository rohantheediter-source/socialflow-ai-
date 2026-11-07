'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { Platform, MediaType } from '@/types';
import { platformMeta, getPlatformIcon } from './PlatformBadge';
import {
  X,
  Sparkles,
  Image as ImageIcon,
  Calendar,
  Send,
  Clock,
  UserCheck,
  AlertCircle,
  Check,
  Wand2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlatform?: Platform;
  initialContent?: string;
}

export function PostComposerModal({
  isOpen,
  onClose,
  initialPlatform = 'linkedin',
  initialContent = '',
}: PostComposerModalProps) {
  const { createPost, publishPostNow, accounts, workspace } = useSocialPilotStore();

  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([initialPlatform]);
  const [content, setContent] = useState<string>(initialContent);
  const [mediaType, setMediaType] = useState<MediaType>('none');
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [scheduledDate, setScheduledDate] = useState<string>('2026-11-08T10:00');
  const [requiresApproval, setRequiresApproval] = useState<boolean>(false);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(10, 0, 0, 0);
      setScheduledDate(tomorrow.toISOString().slice(0, 16));
    }
  }, []);

  if (!isOpen) return null;

  const togglePlatform = (p: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p)
        ? prev.length > 1
          ? prev.filter((item) => item !== p)
          : prev
        : [...prev, p]
    );
  };

  const handleAiEnhance = async () => {
    if (!content.trim()) {
      setErrorMsg('Please write a quick rough idea first, then click Enhance with AI.');
      return;
    }
    setErrorMsg('');
    setIsAiLoading(true);

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: selectedPlatforms[0] || 'linkedin',
          topic: content,
          niche: workspace.industry,
          tone: 'engaging',
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.body) {
        setContent(data.data.body);
      }
    } catch {
      setErrorMsg('Failed to enhance with AI. Please try again.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSave = (publishImmediately = false) => {
    if (!content.trim() && !mediaUrl.trim()) {
      setErrorMsg('Please provide post copy or attach media.');
      return;
    }

    const status = publishImmediately
      ? 'published'
      : requiresApproval
      ? 'pending_approval'
      : 'scheduled';

    const newPost = createPost({
      platforms: selectedPlatforms,
      content,
      mediaUrls: mediaUrl ? [mediaUrl] : [],
      mediaType: mediaUrl ? (mediaType === 'none' ? 'image' : mediaType) : 'none',
      status,
      scheduledFor: new Date(scheduledDate).toISOString(),
    });

    if (publishImmediately) {
      publishPostNow(newPost.id);
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#00F59B', '#10B981', '#38BDF8', '#FFFFFF'],
        });
      } catch {
        // Confetti fallback
      }
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-white/10 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-[#00F59B] border border-black" />
            <h3 className="text-base font-black text-white">Create & Schedule Post</h3>
            <span className="text-xs text-slate-300 font-bold">({workspace.name})</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-300 hover:text-white bg-slate-800 border border-white/20 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border-2 border-rose-500/30 text-xs text-rose-300 flex items-center gap-2 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0 stroke-[2.5]" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Platform Selector */}
          <div>
            <label className="block text-xs font-black text-white uppercase tracking-wider mb-2">
              Where to Post
            </label>
            <div className="flex flex-wrap gap-2">
              {(['instagram', 'linkedin', 'x', 'youtube', 'tiktok', 'facebook'] as Platform[]).map(
                (p) => {
                  const isSelected = selectedPlatforms.includes(p);
                  const meta = platformMeta[p];
                  const isConnected = accounts.some((a) => a.platform === p);

                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePlatform(p)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#00F59B] text-slate-950 border-black shadow-[2px_2px_0px_#fff]'
                          : 'bg-slate-900 border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      {getPlatformIcon(p, 'w-4 h-4')}
                      <span>{meta.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 ml-0.5 stroke-[3]" />}
                      {!isConnected && (
                        <span className="text-[10px] text-amber-300 font-bold">(Demo)</span>
                      )}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Post Content Area */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-white uppercase tracking-wider">
                Post Caption & Text
              </label>
              <button
                type="button"
                onClick={handleAiEnhance}
                disabled={isAiLoading}
                className="inline-flex items-center gap-1.5 text-xs text-slate-950 font-black px-3 py-1.5 rounded-xl bg-[#00F59B] border-2 border-black shadow-[2px_2px_0px_#fff] hover:-translate-x-0.5 transition cursor-pointer disabled:opacity-50"
              >
                {isAiLoading ? (
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Wand2 className="w-3.5 h-3.5 stroke-[2.5]" />
                )}
                <span>Enhance with AI</span>
              </button>
            </div>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Type your post here, or type a rough idea and click 'Enhance with AI' above..."
              className="w-full rounded-xl bg-slate-950 border-2 border-white/20 p-3.5 text-xs font-medium text-white placeholder-slate-500 focus:outline-none focus:border-[#00F59B] transition"
            />
            {/* Quick Hashtag Insertion Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 mt-1">
              <span className="text-[10px] text-slate-400 uppercase font-black shrink-0">+ Tags:</span>
              {['#SaaSGrowth', '#AITools', '#TechVanguard', '#MarketingAutomation', '#BuildInPublic', '#Leadership'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setContent((prev) => prev ? `${prev} ${tag}` : tag)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-900 text-slate-300 hover:text-[#00F59B] border border-white/10 hover:border-[#00F59B]/50 transition shrink-0 cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="font-mono text-white font-bold">{content.length}</span>
                <span>characters</span>
                {selectedPlatforms.includes('x') && (
                  <span className={`font-mono text-[10px] font-bold px-1.5 py-0.2 rounded border ${content.length > 280 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-slate-300 border-white/10'}`}>
                    X Limit: {content.length}/280
                  </span>
                )}
              </span>
              {selectedPlatforms.includes('x') && content.length > 280 && (
                <span className="text-amber-400 text-xs font-bold">
                  Exceeds 280 chars (will auto-thread)
                </span>
              )}
            </div>
          </div>

          {/* Media Attachment Simulation */}
          <div className="rounded-xl border-2 border-white/15 bg-slate-950 p-4 space-y-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-white flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#00F59B]" />
                Media Attachment (Optional)
              </span>
              <div className="flex gap-1.5">
                {(['none', 'image', 'video', 'carousel'] as MediaType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMediaType(t)}
                    className={`text-[11px] px-2.5 py-0.5 rounded-md capitalize font-bold border ${
                      mediaType === t
                        ? 'bg-[#00F59B] text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
                        : 'text-slate-400 hover:text-white bg-slate-900 border-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {mediaType !== 'none' && (
              <div className="space-y-2 mt-2">
                <input
                  type="text"
                  placeholder="Paste image/video URL or click a sample below..."
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  className="w-full text-xs font-medium rounded-xl bg-slate-900 border-2 border-white/10 px-3.5 py-2 text-white"
                />
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setMediaUrl(
                        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
                      )
                    }
                    className="text-[11px] text-[#00F59B] font-bold underline cursor-pointer"
                  >
                    Load Sample Tech Visual
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMediaUrl(
                        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
                      )
                    }
                    className="text-[11px] text-[#00F59B] font-bold underline cursor-pointer"
                  >
                    Load Sample AI Graphic
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Schedule Date & Review Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-white uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                Schedule Date & Time
              </label>
              <input
                type="datetime-local"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full text-xs font-bold rounded-xl bg-slate-950 border-2 border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-xl border-2 border-white/15 bg-slate-950 hover:border-white/30 transition">
                <input
                  type="checkbox"
                  checked={requiresApproval}
                  onChange={(e) => setRequiresApproval(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 text-[#00F59B] focus:ring-[#00F59B]"
                />
                <div className="text-xs">
                  <span className="font-bold text-white flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                    Require Team Approval
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    Sends to Reviewer before publishing
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t-2 border-white/10 bg-slate-900/90">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-slate-800 text-white hover:bg-slate-750 border-2 border-white/20 shadow-[2px_2px_0px_#000] transition cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-sky-400 stroke-[2.5]" />
              <span>{requiresApproval ? 'Submit for Review' : 'Schedule Post'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSave(true)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Publish Immediately</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

