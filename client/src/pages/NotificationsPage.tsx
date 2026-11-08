import React, { useState, useEffect } from 'react';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  AlertCircle,
  Check,
  ArrowRight
} from 'lucide-react';
import { ApiClient } from '../api/client';
import { NotificationItem } from '../types';
import { PageId } from '../components/Sidebar';

interface NotificationsPageProps {
  onSelectPage: (page: PageId) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ onSelectPage }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await ApiClient.getNotifications();
      setNotifications(data.notifications || []);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await ApiClient.markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.error('Failed to mark read:', err);
    }
  };

  const filtered = filter === 'all'
    ? notifications
    : notifications.filter((n) => !n.isRead);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Notifications & Swarm Alerts</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Audit publishing logs, agent execution milestones, and algorithmic diagnostic alerts.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-sf-surface border border-sf-border p-1 rounded-md self-start">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded text-xs font-medium ${
              filter === 'all' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            All Alerts ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1 rounded text-xs font-medium ${
              filter === 'unread' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            Unread ({notifications.filter((n) => !n.isRead).length})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-lg border transition-colors flex items-start justify-between gap-4 ${
              n.isRead
                ? 'bg-sf-surface border-sf-border text-sf-muted'
                : 'bg-sf-subtle border-blue-500/40 text-white shadow-sm'
            }`}
          >
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-0.5">
                {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {n.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                {n.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
                {n.type === 'info' && <Info className="w-4 h-4 text-blue-400" />}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-semibold text-white">{n.title}</h4>
                  {!n.isRead && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  )}
                  <span className="text-[10px] text-sf-dim font-mono">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-sf-muted leading-relaxed">{n.message}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {!n.isRead && (
                <button
                  onClick={() => handleMarkRead(n.id)}
                  className="p-1 rounded hover:bg-sf-hover text-sf-dim hover:text-white text-xs flex items-center gap-1"
                  title="Mark as read"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-[11px]">Read</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-sf-surface border border-sf-border rounded-lg p-8 text-center text-sf-dim">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <h4 className="text-sm font-semibold text-white">No notifications</h4>
            <p className="text-xs mt-1">You are all caught up on all swarm events.</p>
          </div>
        )}
      </div>
    </div>
  );
};

