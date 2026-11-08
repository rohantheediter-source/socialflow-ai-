import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  Trash2,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post } from '../types';

export const ScheduledPostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await ApiClient.getPosts();
      const filtered = (data.posts || []).filter(
        (p: Post) => p.status === 'scheduled' || p.status === 'pending_approval' || p.status === 'failed'
      );
      setPosts(filtered);
    } catch (err) {
      console.error('Failed to load scheduled posts:', err);
    } finally {
      setLoading(false);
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

  const handlePublishNow = async (id: string) => {
    try {
      await ApiClient.publishPostNow(id);
      loadPosts();
    } catch (err: any) {
      alert(err.message || 'Publish failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this scheduled post?')) return;
    try {
      await ApiClient.deletePost(id);
      loadPosts();
    } catch (err: any) {
      alert(err.message || 'Deletion failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Scheduled Posts Queue</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Active publishing pipeline. Review pending AI-generated posts, manage approvals, and force immediate dispatches.
          </p>
        </div>

        <span className="text-xs font-mono px-2.5 py-1 bg-sf-subtle text-sf-muted border border-sf-border rounded self-start">
          {posts.length} Active in Queue
        </span>
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-sf-surface border border-sf-border rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-sf-border/90 transition-colors"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                {p.platforms.map((plat) => (
                  <PlatformBadge key={plat} platform={plat} size="sm" />
                ))}

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold uppercase ${
                    p.status === 'pending_approval'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : p.status === 'failed'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}
                >
                  {p.status.replace('_', ' ')}
                </span>

                <span className="text-xs text-sf-dim flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3" />
                  {new Date(p.scheduledFor || p.createdAt).toLocaleString()}
                </span>
              </div>

              <h4 className="text-sm font-semibold text-white">{p.title || 'Untitled Scheduled Broadcast'}</h4>
              <p className="text-xs text-sf-muted line-clamp-2 leading-relaxed">{p.content}</p>

              {p.failureReason && (
                <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-400 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Error: {p.failureReason}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-start md:self-center">
              {p.status === 'pending_approval' && (
                <button
                  onClick={() => handleApprove(p.id)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center gap-1 transition-colors shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve Post</span>
                </button>
              )}

              <button
                onClick={() => handlePublishNow(p.id)}
                className="px-3 py-1.5 bg-sf-subtle hover:bg-sf-hover text-white border border-sf-border rounded text-xs font-medium flex items-center gap-1 transition-colors"
                title="Publish to platform immediately"
              >
                <Play className="w-3 h-3 fill-current text-blue-400" />
                <span>Publish Now</span>
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="p-1.5 rounded hover:bg-rose-500/10 text-sf-dim hover:text-rose-400 transition-colors"
                title="Delete Post"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {posts.length === 0 && !loading && (
          <div className="bg-sf-surface border border-sf-border rounded-lg p-8 text-center text-sf-dim">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <h4 className="text-sm font-semibold text-white">Queue is Clear</h4>
            <p className="text-xs mt-1">No scheduled posts or pending approvals at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
};

