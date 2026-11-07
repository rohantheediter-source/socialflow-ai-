'use client';

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import {
  User,
  Workspace,
  WorkspaceMember,
  SocialAccount,
  Post,
  InboxMessage,
  GrowthDiagnostic,
  GrowthTask,
  Competitor,
  NotificationItem,
  SubscriptionInfo,
  SupportTicket,
  Platform,
  PostStatus,
  UserRole,
} from '@/types';
import {
  currentUser as defaultUser,
  currentWorkspace as defaultWorkspace,
  workspaceMembers as defaultMembers,
  socialAccounts as defaultAccounts,
  initialGrowthDiagnostics,
  initialGrowthTasks,
  initialCompetitors,
  initialInboxMessages,
  initialPosts,
  initialNotifications,
  currentSubscription as defaultSubscription,
  initialSupportTickets,
} from './mockData';

interface StoreContextType {
  // Mode
  isDemoMode: boolean;
  toggleDemoMode: () => void;

  // User & Workspace
  user: User;
  workspace: Workspace;
  workspaces: Workspace[];
  switchWorkspace: (workspaceId: string) => void;
  createWorkspace: (name: string, industry: string) => void;
  updateUserProfile: (updates: Partial<User>) => void;

  // Team
  members: WorkspaceMember[];
  inviteMember: (email: string, role: UserRole) => void;
  removeMember: (memberId: string) => void;

  // Social Accounts
  accounts: SocialAccount[];
  connectAccount: (platform: Platform, handle: string, displayName: string) => void;
  disconnectAccount: (accountId: string) => void;
  refreshToken: (accountId: string) => void;

  // Posts & Calendar
  posts: Post[];
  createPost: (post: Omit<Post, 'id' | 'workspaceId' | 'brandName' | 'author'>) => Post;
  updatePostStatus: (postId: string, status: PostStatus) => void;
  publishPostNow: (postId: string) => void;
  retryPost: (postId: string) => void;
  approvePost: (postId: string, comment?: string) => void;
  rejectPost: (postId: string, comment?: string) => void;
  deletePost: (postId: string) => void;

  // Inbox
  messages: InboxMessage[];
  replyToMessage: (messageId: string, replyContent: string, isAiGenerated?: boolean) => void;
  updateMessageStatus: (messageId: string, status: 'unread' | 'read' | 'resolved') => void;

  // Growth Analyzer & Coach
  diagnostics: GrowthDiagnostic[];
  tasks: GrowthTask[];
  toggleTask: (taskId: string) => void;
  addTask: (title: string, description: string, category: GrowthTask['category'], platform: Platform) => void;

  // Competitors
  competitors: Competitor[];
  addCompetitor: (name: string, handle: string, platform: Platform) => void;
  removeCompetitor: (competitorId: string) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;

  // Subscription
  subscription: SubscriptionInfo;
  upgradeSubscription: (planId: 'free' | 'pro' | 'agency', interval: 'monthly' | 'yearly') => void;

  // Support & Admin
  tickets: SupportTicket[];
  createTicket: (subject: string, message: string, priority: SupportTicket['priority']) => void;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status']) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

const STORAGE_KEY = 'socialpilot_ai_state_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [user, setUser] = useState<User>(defaultUser);
  const [workspace, setWorkspace] = useState<Workspace>(defaultWorkspace);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([
    defaultWorkspace,
    {
      id: 'ws_prod_02',
      name: 'Creator Studio Pro',
      slug: 'creator-studio-pro',
      industry: 'Creator Economy & Media',
      brandVoice: 'Casual, energetic, trend-focused.',
      primaryColor: '#8B5CF6',
      defaultHashtags: ['#creator', '#youtube', '#podcasting'],
      createdAt: '2026-02-10T09:00:00Z',
    },
  ]);
  const [members, setMembers] = useState<WorkspaceMember[]>(defaultMembers);
  const [accounts, setAccounts] = useState<SocialAccount[]>(defaultAccounts);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [messages, setMessages] = useState<InboxMessage[]>(initialInboxMessages);
  const [diagnostics, setDiagnostics] = useState<GrowthDiagnostic[]>(initialGrowthDiagnostics);
  const [tasks, setTasks] = useState<GrowthTask[]>(initialGrowthTasks);
  const [competitors, setCompetitors] = useState<Competitor[]>(initialCompetitors);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [subscription, setSubscription] = useState<SubscriptionInfo>(defaultSubscription);
  const [tickets, setTickets] = useState<SupportTicket[]>(initialSupportTickets);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) setUser(parsed.user);
        if (parsed.workspace) setWorkspace(parsed.workspace);
        if (parsed.workspaces) setWorkspaces(parsed.workspaces);
        if (parsed.members) setMembers(parsed.members);
        if (parsed.accounts) setAccounts(parsed.accounts);
        if (parsed.posts) setPosts(parsed.posts);
        if (parsed.messages) setMessages(parsed.messages);
        if (parsed.diagnostics) setDiagnostics(parsed.diagnostics);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.competitors) setCompetitors(parsed.competitors);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.subscription) setSubscription(parsed.subscription);
        if (parsed.tickets) setTickets(parsed.tickets);
        if (typeof parsed.isDemoMode === 'boolean') setIsDemoMode(parsed.isDemoMode);
      }
    } catch {
      // Use defaults if parse fails
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isDemoMode,
          user,
          workspace,
          workspaces,
          members,
          accounts,
          posts,
          messages,
          diagnostics,
          tasks,
          competitors,
          notifications,
          subscription,
          tickets,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    isDemoMode,
    user,
    workspace,
    workspaces,
    members,
    accounts,
    posts,
    messages,
    diagnostics,
    tasks,
    competitors,
    notifications,
    subscription,
    tickets,
  ]);

  const toggleDemoMode = () => {
    setIsDemoMode((prev) => !prev);
  };

  const switchWorkspace = (workspaceId: string) => {
    const found = workspaces.find((w) => w.id === workspaceId);
    if (found) {
      setWorkspace(found);
      setUser((prev) => ({ ...prev, currentWorkspaceId: workspaceId }));
    }
  };

  const createWorkspace = (name: string, industry: string) => {
    const newWs: Workspace = {
      id: `ws_${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      industry,
      brandVoice: 'Professional and modern',
      primaryColor: '#00F59B',
      defaultHashtags: [`#${name.replace(/\s+/g, '')}`],
      createdAt: new Date().toISOString(),
    };
    setWorkspaces((prev) => [...prev, newWs]);
    setWorkspace(newWs);
    setSubscription((prev) => ({
      ...prev,
      usage: {
        ...prev.usage,
        brandsCount: prev.usage.brandsCount + 1,
      },
    }));
  };

  const updateUserProfile = (updates: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const inviteMember = (email: string, role: UserRole) => {
    const newMember: WorkspaceMember = {
      id: `mem_${Date.now()}`,
      userId: `usr_${Date.now()}`,
      name: email.split('@')[0],
      email,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80`,
      role,
      status: 'invited',
      joinedAt: new Date().toISOString(),
    };
    setMembers((prev) => [...prev, newMember]);
    setSubscription((prev) => ({
      ...prev,
      usage: {
        ...prev.usage,
        teamMembersCount: prev.usage.teamMembersCount + 1,
      },
    }));
  };

  const removeMember = (memberId: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
    setSubscription((prev) => ({
      ...prev,
      usage: {
        ...prev.usage,
        teamMembersCount: Math.max(1, prev.usage.teamMembersCount - 1),
      },
    }));
  };

  const connectAccount = (platform: Platform, handle: string, displayName: string) => {
    const newAccount: SocialAccount = {
      id: `acc_${Date.now()}`,
      workspaceId: workspace.id,
      platform,
      handle,
      displayName,
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      status: 'connected',
      followerCount: 1250,
      followingCount: 180,
      postsCount: 12,
      engagementRate: 2.8,
      reach30d: 14000,
      impressions30d: 28500,
      lastSyncedAt: 'Just now',
      tokenExpiresAt: 'In 60 days',
      growth30dPercent: 5.2,
      capabilities: ['Standard Publishing', 'Analytics Sync'],
      limitations: ['Standard Platform Rate Limits Apply'],
    };
    setAccounts((prev) => [...prev, newAccount]);
    setSubscription((prev) => ({
      ...prev,
      usage: {
        ...prev.usage,
        accountsConnected: prev.usage.accountsConnected + 1,
      },
    }));
  };

  const disconnectAccount = (accountId: string) => {
    setAccounts((prev) => prev.filter((a) => a.id !== accountId));
    setSubscription((prev) => ({
      ...prev,
      usage: {
        ...prev.usage,
        accountsConnected: Math.max(0, prev.usage.accountsConnected - 1),
      },
    }));
  };

  const refreshToken = (accountId: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === accountId
          ? { ...a, status: 'connected', tokenExpiresAt: 'In 60 days', lastSyncedAt: 'Just now' }
          : a
      )
    );
  };

  const createPost = (postData: Omit<Post, 'id' | 'workspaceId' | 'brandName' | 'author'>): Post => {
    const newPost: Post = {
      ...postData,
      id: `post_${Date.now()}`,
      workspaceId: workspace.id,
      brandName: workspace.name,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      metrics: {
        likes: 0,
        comments: 0,
        shares: 0,
        saves: 0,
        impressions: 0,
        reach: 0,
      },
    };
    setPosts((prev) => [newPost, ...prev]);

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: postData.status === 'scheduled' ? 'Post Scheduled' : 'Draft Created',
      message: `"${postData.content.slice(0, 40)}..." is set for ${postData.scheduledFor || 'Draft'}.`,
      type: 'scheduled',
      timestamp: 'Just now',
      read: false,
      link: '/dashboard/calendar',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return newPost;
  };

  const updatePostStatus = (postId: string, status: PostStatus) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, status } : p))
    );
  };

  const publishPostNow = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            status: 'published',
            publishedAt: new Date().toISOString(),
            failureReason: undefined,
            metrics: {
              likes: Math.floor(Math.random() * 50) + 10,
              comments: Math.floor(Math.random() * 12) + 2,
              shares: Math.floor(Math.random() * 8) + 1,
              saves: Math.floor(Math.random() * 20) + 5,
              impressions: Math.floor(Math.random() * 2500) + 800,
              reach: Math.floor(Math.random() * 1800) + 600,
            },
          };
        }
        return p;
      })
    );

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Post Published Successfully! 🚀',
      message: 'Your scheduled post was successfully broadcast via official API.',
      type: 'publish_success',
      timestamp: 'Just now',
      read: false,
      link: '/dashboard/calendar',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const retryPost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            status: 'published',
            publishedAt: new Date().toISOString(),
            failureReason: undefined,
            metrics: {
              likes: 42,
              comments: 8,
              shares: 5,
              saves: 18,
              impressions: 1420,
              reach: 1100,
            },
          };
        }
        return p;
      })
    );

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Retry Successful',
      message: 'The previously failed post was successfully published after re-verifying token scopes.',
      type: 'publish_success',
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const approvePost = (postId: string, comment?: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const history = p.approvalHistory || [];
          return {
            ...p,
            status: 'scheduled',
            approvalHistory: [
              ...history,
              {
                userName: user.name,
                action: 'approved',
                comment: comment || 'Approved for publishing',
                timestamp: 'Just now',
              },
            ],
          };
        }
        return p;
      })
    );
  };

  const rejectPost = (postId: string, comment?: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const history = p.approvalHistory || [];
          return {
            ...p,
            status: 'draft',
            approvalHistory: [
              ...history,
              {
                userName: user.name,
                action: 'requested_changes',
                comment: comment || 'Please revise hooks and tone',
                timestamp: 'Just now',
              },
            ],
          };
        }
        return p;
      })
    );
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const replyToMessage = (messageId: string, replyContent: string, isAiGenerated = false) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId) {
          return {
            ...m,
            status: 'resolved',
            replies: [
              ...m.replies,
              {
                id: `rep_${Date.now()}`,
                author: `${user.name} (${workspace.name})`,
                content: replyContent,
                createdAt: 'Just now',
                isAiGenerated,
              },
            ],
          };
        }
        return m;
      })
    );
  };

  const updateMessageStatus = (messageId: string, status: 'unread' | 'read' | 'resolved') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, status } : m))
    );
  };

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const addTask = (
    title: string,
    description: string,
    category: GrowthTask['category'],
    platform: Platform
  ) => {
    const newTask: GrowthTask = {
      id: `task_${Date.now()}`,
      dayNumber: tasks.length + 1,
      title,
      description,
      category,
      suggestedPlatform: platform,
      completed: false,
      impactScore: 18,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const addCompetitor = (name: string, handle: string, platform: Platform) => {
    const newComp: Competitor = {
      id: `comp_${Date.now()}`,
      name,
      handle,
      platform,
      avatar: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&auto=format&fit=crop&q=80',
      followerCount: 85000,
      followerGrowthRate: 1.4,
      avgEngagementRate: 2.1,
      postingFrequencyWeekly: 12,
      topFormats: ['Infographics', 'Short-form clips'],
      contentThemes: ['Industry Tips', 'Trends'],
      opportunities: ['Low interaction in replies', 'Irregular video release cadence'],
      lastAnalyzedAt: 'Just now',
    };
    setCompetitors((prev) => [newComp, ...prev]);
  };

  const removeCompetitor = (competitorId: string) => {
    setCompetitors((prev) => prev.filter((c) => c.id !== competitorId));
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const upgradeSubscription = (planId: 'free' | 'pro' | 'agency', interval: 'monthly' | 'yearly') => {
    setSubscription((prev) => {
      const priceMonthly = planId === 'free' ? 0 : planId === 'pro' ? 499 : 999;
      const priceYearly = planId === 'free' ? 0 : planId === 'pro' ? 4790 : 9590;
      const planName =
        planId === 'free' ? 'Starter Free' : planId === 'pro' ? 'Growth Pro' : 'Agency Scale';
      const accountsLimit = planId === 'free' ? 2 : planId === 'pro' ? 5 : 15;
      const aiLimit = planId === 'free' ? 50 : planId === 'pro' ? 250 : 1000;
      const brandsLimit = planId === 'free' ? 1 : planId === 'pro' ? 3 : 10;
      const teamLimit = planId === 'free' ? 1 : planId === 'pro' ? 3 : 15;

      return {
        ...prev,
        planId,
        planName,
        billingInterval: interval,
        priceMonthly,
        priceYearly,
        usage: {
          ...prev.usage,
          accountsLimit,
          aiGenerationsLimit: aiLimit,
          brandsLimit,
          teamMembersLimit: teamLimit,
        },
      };
    });
  };

  const createTicket = (
    subject: string,
    message: string,
    priority: SupportTicket['priority']
  ) => {
    const newTicket: SupportTicket = {
      id: `tkt_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      subject,
      message,
      priority,
      status: 'open',
      createdAt: 'Just now',
    };
    setTickets((prev) => [newTicket, ...prev]);
  };

  const updateTicketStatus = (ticketId: string, status: SupportTicket['status']) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status } : t))
    );
  };

  const value = useMemo(
    () => ({
      isDemoMode,
      toggleDemoMode,
      user,
      workspace,
      workspaces,
      switchWorkspace,
      createWorkspace,
      updateUserProfile,
      members,
      inviteMember,
      removeMember,
      accounts,
      connectAccount,
      disconnectAccount,
      refreshToken,
      posts,
      createPost,
      updatePostStatus,
      publishPostNow,
      retryPost,
      approvePost,
      rejectPost,
      deletePost,
      messages,
      replyToMessage,
      updateMessageStatus,
      diagnostics,
      tasks,
      toggleTask,
      addTask,
      competitors,
      addCompetitor,
      removeCompetitor,
      notifications,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      subscription,
      upgradeSubscription,
      tickets,
      createTicket,
      updateTicketStatus,
    }),
    [
      isDemoMode,
      user,
      workspace,
      workspaces,
      members,
      accounts,
      posts,
      messages,
      diagnostics,
      tasks,
      competitors,
      notifications,
      subscription,
      tickets,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useSocialPilotStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useSocialPilotStore must be used within a StoreProvider');
  }
  return context;
}

