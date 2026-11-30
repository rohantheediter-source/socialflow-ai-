import React, { useState, useEffect } from 'react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post } from '../types';

export const PublishedPostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadPublishedPosts();
  }, []);

  const loadPublishedPosts = async () => {
    try {
      const data = await ApiClient.getPosts('published');
      setPosts(data.posts || []);
    } catch (err) {
      console.error('Failed to load published posts:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Published Posts Archive</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Audit historical broadcasts, verify verified platform links, and track post-level metrics.
          </p>
        </div>

        <span className="text-xs font-mono text-highlight-cyan bg-highlight-cyan/15 px-3 py-1 rounded-full border border-highlight-cyan/30 self-start font-semibold">
          {posts.length} Live Broadcasts
        </span>
      </div>

      {/* Published List */}
      <div className="space-y-4">
        {posts.map((p) => (
          <div
            key={p.id}
            className="glass-card rounded-2xl p-6 space-y-4 border border-[#1F2E47] hover:border-primary-blue/50 hover:shadow-glow-blue transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2E47] pb-3">
              <div className="flex items-center gap-2.5">
                {p.platforms.map((plat) => (
                  <PlatformBadge key={plat} platform={plat} size="sm" />
                ))}
                <span className="text-xs text-secondary-slate font-mono">
                  Published: {new Date(p.publishedAt || p.createdAt).toLocaleString()}
                </span>
              </div>

              {p.campaign && (
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30 font-semibold">
                  {p.campaign}
                </span>
              )}
            </div>

            <div className="flex flex-col md:flex-row gap-5 items-start">
              {p.mediaUrls && p.mediaUrls.length > 0 && (
                <img
                  src={p.mediaUrls[0]}
                  alt="Post asset"
                  className="w-full md:w-36 aspect-video object-cover rounded-xl border border-[#1F2E47] flex-shrink-0"
                />
              )}

              <div className="space-y-1.5 flex-1">
                <h4 className="text-sm font-bold text-white tracking-tight">{p.title || 'Broadcast'}</h4>
                <p className="text-xs text-secondary-slate line-clamp-3 leading-relaxed">{p.content}</p>
              </div>
            </div>

            {/* Performance Stats Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 pt-3 border-t border-[#1F2E47] text-center text-xs">
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Likes</span>
                <span className="font-bold text-white font-mono">{p.metrics.likes.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Comments</span>
                <span className="font-bold text-white font-mono">{p.metrics.comments.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Shares</span>
                <span className="font-bold text-white font-mono">{p.metrics.shares.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Saves</span>
                <span className="font-bold text-white font-mono">{p.metrics.saves.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Impressions</span>
                <span className="font-bold text-white font-mono">{p.metrics.impressions.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#101827] border border-[#1F2E47]">
                <span className="text-secondary-slate text-[10px] block font-medium uppercase">Reach</span>
                <span className="font-bold text-highlight-cyan font-mono">{p.metrics.reach.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
