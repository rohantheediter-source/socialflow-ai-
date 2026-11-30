import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  Trash2
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { Post } from '../types';

export const ScheduledPostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [, setLoading] = useState(true);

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
          <h2 className="text-2xl font-bold tracking-tight text-white">Scheduled Posts Pipeline</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Active publishing pipeline. Review pending AI-generated posts, manage approvals, and force immediate dispatches.
          </p>
        </div>

        <span className="text-xs font-mono px-3 py-1 bg-[#101827] text-secondary-slate border border-[#1F2E47] rounded-full self-start font-medium">
          {posts.length} Active in Queue
        </span>
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#1F2E47] hover:border-primary-blue/50 hover:shadow-glow-blue transition-all"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2.5">
                {p.platforms.map((plat) => (
                  <PlatformBadge key={plat} platform={plat} size="sm" />
                ))}

                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold uppercase ${
                    p.status === 'pending_approval'
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : p.status === 'failed'
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      : 'bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30'
                  }`}
                >
                  {p.status.replace('_', ' ')}
                </span>

                <span className="text-xs text-secondary-slate flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3 text-secondary-slate" />
                  {new Date(p.scheduledFor || p.createdAt).toLocaleString()}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white tracking-tight">{p.title || 'Untitled Scheduled Broadcast'}</h4>
              <p className="text-xs text-secondary-slate line-clamp-2 leading-relaxed">{p.content}</p>

              {p.failureReason && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                  <span>Error: {p.failureReason}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2.5 self-start md:self-center">
              {p.status === 'pending_approval' && (
                <button
                  onClick={() => handleApprove(p.id)}
                  className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve Post</span>
                </button>
              )}

              <button
                onClick={() => handlePublishNow(p.id)}
                className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5"
                title="Publish to platform immediately"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Publish Now</span>
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="p-2 rounded-xl bg-[#101827] hover:bg-rose-500/20 text-secondary-slate hover:text-rose-400 border border-[#1F2E47] transition-colors"
                title="Cancel & Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="glass-card rounded-2xl border border-[#1F2E47] p-8 text-center text-secondary-slate">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-40 text-highlight-cyan" />
            <h4 className="text-sm font-bold text-white">No scheduled posts</h4>
            <p className="text-xs mt-1">Schedule posts from the Calendar or AI Agent Swarm.</p>
          </div>
        )}
      </div>
    </div>
  );
};
