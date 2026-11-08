import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Heart,
  MessageSquare,
  Share2,
  Eye,
  ExternalLink,
  Calendar,
  Sparkles
} from 'lucide-react';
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
          <h2 className="text-xl font-bold tracking-tight text-white">Published Posts Archive</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Audit historical broadcasts, verify verified platform links, and track post-level metrics.
          </p>
        </div>

        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 self-start">
          {posts.length} Live Broadcasts
        </span>
      </div>

      {/* Published List */}
      <div className="space-y-4">
        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4 hover:border-sf-border/90 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sf-border pb-3">
              <div className="flex items-center gap-2">
                {p.platforms.map((plat) => (
                  <PlatformBadge key={plat} platform={plat} size="sm" />
                ))}
                <span className="text-xs text-sf-dim font-mono">
                  Published: {new Date(p.publishedAt || p.createdAt).toLocaleString()}
                </span>
              </div>

              {p.campaign && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {p.campaign}
                </span>
              )}
            </div>

            <div className="flex flex-col md:flex-row gap-5 items-start">
              {p.mediaUrls && p.mediaUrls.length > 0 && (
                <img
                  src={p.mediaUrls[0]}
                  alt="Post asset"
                  className="w-full md:w-36 aspect-video object-cover rounded-md border border-sf-border flex-shrink-0"
                />
              )}

              <div className="space-y-1.5 flex-1">
                <h4 className="text-sm font-semibold text-white">{p.title || 'Broadcast'}</h4>
                <p className="text-xs text-sf-muted line-clamp-3 leading-relaxed">{p.content}</p>
              </div>
            </div>

            {/* Performance Stats Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-3 border-t border-sf-border text-center text-xs">
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Likes</span>
                <span className="font-bold text-white font-mono">{p.metrics.likes.toLocaleString()}</span>
              </div>
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Comments</span>
                <span className="font-bold text-white font-mono">{p.metrics.comments.toLocaleString()}</span>
              </div>
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Shares</span>
                <span className="font-bold text-white font-mono">{p.metrics.shares.toLocaleString()}</span>
              </div>
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Saves</span>
                <span className="font-bold text-white font-mono">{p.metrics.saves.toLocaleString()}</span>
              </div>
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Impressions</span>
                <span className="font-bold text-white font-mono">{p.metrics.impressions.toLocaleString()}</span>
              </div>
              <div className="p-2 rounded bg-sf-subtle border border-sf-border/60">
                <span className="text-sf-dim text-[10px] block">Reach</span>
                <span className="font-bold text-emerald-400 font-mono">{p.metrics.reach.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

