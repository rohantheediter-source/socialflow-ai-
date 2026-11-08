import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar, PageId } from './components/Sidebar';
import { Header } from './components/Header';
import { ApiClient } from './api/client';
import { AgentExecution, StoryScript } from './types';

// 16 Dedicated SaaS Pages
import { OverviewPage } from './pages/OverviewPage';
import { AccountsPage } from './pages/AccountsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { InsightsPage } from './pages/InsightsPage';
import { ResearchPage } from './pages/ResearchPage';
import { StoryGeneratorPage } from './pages/StoryGeneratorPage';
import { AnimationStudioPage } from './pages/AnimationStudioPage';
import { VideoEditorPage } from './pages/VideoEditorPage';
import { ThumbnailStudioPage } from './pages/ThumbnailStudioPage';
import { CalendarPage } from './pages/CalendarPage';
import { ScheduledPostsPage } from './pages/ScheduledPostsPage';
import { PublishedPostsPage } from './pages/PublishedPostsPage';
import { AIAgentsPage } from './pages/AIAgentsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { BillingPage } from './pages/BillingPage';
import { AuthPage } from './pages/AuthPage';

const MainDashboard: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<PageId>('overview');
  const [lastExecution, setLastExecution] = useState<AgentExecution | null>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [selectedTopicForScript, setSelectedTopicForScript] = useState<string>('');
  const [scriptForAnimation, setScriptForAnimation] = useState<StoryScript | null>(null);

  useEffect(() => {
    loadNotificationCount();
  }, [currentPage]);

  const loadNotificationCount = async () => {
    try {
      const data = await ApiClient.getNotifications();
      const unread = (data.notifications || []).filter((n: any) => !n.isRead).length;
      setUnreadNotifications(unread);
    } catch (err) {
      // Ignore initial unauthenticated error
    }
  };

  const handleRunAutonomousCommand = async (command: string) => {
    try {
      setCurrentPage('agents');
      const res = await ApiClient.dispatchAgent({
        command,
        requireApproval: true
      });
      setLastExecution(res.execution);
    } catch (err: any) {
      alert(err.message || 'Swarm dispatch failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sf-bg flex items-center justify-center text-xs text-sf-dim font-mono">
        Loading SocialFlow AI...
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-sf-bg text-sf-text antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        currentPage={currentPage}
        onSelectPage={(page) => setCurrentPage(page)}
        unreadCount={unreadNotifications}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header
          onSelectPage={(page) => setCurrentPage(page)}
          onRunAutonomousCommand={handleRunAutonomousCommand}
          unreadCount={unreadNotifications}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 max-w-7xl w-full mx-auto">
          {currentPage === 'overview' && (
            <OverviewPage
              onSelectPage={setCurrentPage}
              onRunAutonomousCommand={handleRunAutonomousCommand}
            />
          )}

          {currentPage === 'accounts' && <AccountsPage />}

          {currentPage === 'analytics' && <AnalyticsPage />}

          {currentPage === 'insights' && <InsightsPage />}

          {currentPage === 'research' && (
            <ResearchPage
              onSelectPage={setCurrentPage}
              onUseTopicForScript={(topic) => setSelectedTopicForScript(topic)}
            />
          )}

          {currentPage === 'story' && (
            <StoryGeneratorPage
              onSelectPage={setCurrentPage}
              initialTopic={selectedTopicForScript}
              onSendToAnimationStudio={(script) => setScriptForAnimation(script)}
            />
          )}

          {currentPage === 'animation' && (
            <AnimationStudioPage
              onSelectPage={setCurrentPage}
              incomingScript={scriptForAnimation}
            />
          )}

          {currentPage === 'editor' && <VideoEditorPage />}

          {currentPage === 'thumbnail' && <ThumbnailStudioPage />}

          {currentPage === 'calendar' && <CalendarPage />}

          {currentPage === 'scheduled' && <ScheduledPostsPage />}

          {currentPage === 'published' && <PublishedPostsPage />}

          {currentPage === 'agents' && (
            <AIAgentsPage
              lastExecution={lastExecution}
              onExecuteCommand={handleRunAutonomousCommand}
            />
          )}

          {currentPage === 'notifications' && (
            <NotificationsPage onSelectPage={setCurrentPage} />
          )}

          {currentPage === 'settings' && <SettingsPage />}

          {currentPage === 'billing' && <BillingPage />}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <MainDashboard />
    </AuthProvider>
  );
}

export default App;

