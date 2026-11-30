import React, { useState, useEffect } from 'react';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  AlertCircle,
  Check
} from 'lucide-react';
import { ApiClient } from '../api/client';
import { NotificationItem } from '../types';
import { PageId } from '../components/Sidebar';

interface NotificationsPageProps {
  onSelectPage: (page: PageId) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ onSelectPage: _onSelectPage }) => {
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
          <h2 className="text-2xl font-bold tracking-tight text-white">Notifications & Swarm Telemetry</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Audit publishing logs, agent execution milestones, and algorithmic diagnostic alerts.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#101827] border border-[#1F2E47] p-1 rounded-xl self-start">
          <button
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'all'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                : 'text-secondary-slate hover:text-white'
            }`}
          >
            All Alerts ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'unread'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                : 'text-secondary-slate hover:text-white'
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
            className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
              n.isRead
                ? 'glass-card border-[#1F2E47] text-secondary-slate'
                : 'glass-card border-primary-blue/50 text-white shadow-glow-blue bg-gradient-to-r from-primary-blue/10 via-[#151F30] to-[#101827]'
            }`}
          >
            <div className="flex items-start gap-3.5 flex-1">
              <div className="mt-0.5">
                {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {n.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                {n.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
                {n.type === 'info' && <Info className="w-4 h-4 text-highlight-cyan" />}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">{n.title}</h4>
                  {!n.isRead && (
                    <span className="w-1.5 h-1.5 rounded-full bg-highlight-cyan animate-pulse"></span>
                  )}
                  <span className="text-[10px] text-secondary-slate font-mono">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-secondary-slate leading-relaxed">{n.message}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {!n.isRead && (
                <button
                  onClick={() => handleMarkRead(n.id)}
                  className="px-2.5 py-1 rounded-lg bg-[#101827] hover:bg-[#151F30] text-secondary-slate hover:text-white text-xs border border-[#1F2E47] flex items-center gap-1.5 transition-colors"
                  title="Mark as read"
                >
                  <Check className="w-3.5 h-3.5 text-highlight-cyan" />
                  <span className="hidden sm:inline text-[11px] font-medium">Read</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="glass-card rounded-2xl border border-[#1F2E47] p-8 text-center text-secondary-slate">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-40 text-highlight-cyan" />
            <h4 className="text-sm font-bold text-white">No notifications</h4>
            <p className="text-xs mt-1">You are all caught up on all swarm events.</p>
          </div>
        )}
      </div>
    </div>
  );
};
