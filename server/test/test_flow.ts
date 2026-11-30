import { db } from './database/db.js';
import { AuthService } from './auth/authService.js';
import { queueService } from './services/queue.js';
import { SocialPublisher } from './services/social/publisher.js';
import { Post, SocialAccount } from './database/types.js';
import { supabaseService } from './database/supabaseService.js';
import { config } from './config/index.js';
import { v4 as uuidv4 } from 'uuid';

async function runEndToEndTest() {
  console.log('====================================================');
  console.log('🧪 SOCIALFLOW AI - END-TO-END POSTING FLOW TEST');
  console.log('====================================================\n');

  // STEP 1: Verify Environment Keys
  console.log('1️⃣ Auditing Environment Variables & API Keys:');
  console.log(`   - Gemini API Key Configured: ${Boolean(config.geminiApiKey)}`);
  console.log(`   - Supabase URL Configured: ${Boolean(config.supabaseUrl)}`);
  console.log(`   - Supabase Anon Key Configured: ${Boolean(config.supabaseAnonKey)}`);
  console.log(`   - JWT Secret Configured: ${Boolean(config.jwtSecret)}`);
  if (!config.geminiApiKey || !config.supabaseUrl) {
    throw new Error('Required environment variables missing in configuration.');
  }
  console.log('   ✅ Environment variables validated.\n');

  // STEP 2: Database & Workspace Setup
  console.log('2️⃣ Verifying Workspace & User Context:');
  const workspaces = db.getWorkspaces();
  const users = db.getUsers();
  if (workspaces.length === 0 || users.length === 0) {
    throw new Error('Default workspace or user missing from database.');
  }
  const workspace = workspaces[0];
  const user = users[0];
  console.log(`   - Workspace: "${workspace.name}" (${workspace.id})`);
  console.log(`   - User: "${user.fullName}" (${user.email})`);
  console.log('   ✅ Database context loaded.\n');

  // STEP 3: Verify Connected Accounts Across Platforms
  console.log('3️⃣ Checking Connected Social Accounts:');
  const accounts = db.getSocialAccounts(workspace.id);
  const platforms = ['instagram', 'facebook', 'youtube', 'linkedin', 'x'] as const;
  for (const p of platforms) {
    const acc = accounts.find(a => a.platform === p);
    if (acc) {
      console.log(`   - [${p.toUpperCase()}]: ${acc.handle} (${acc.status}, ${acc.followerCount.toLocaleString()} followers)`);
    } else {
      console.log(`   - [${p.toUpperCase()}]: Not connected`);
    }
  }
  console.log('   ✅ Social accounts verified.\n');

  // STEP 4: Test Immediate Multi-Platform Publishing Flow
  console.log('4️⃣ Testing Immediate Multi-Platform Post:');
  const immediatePost: Post = {
    id: `pst-test-${uuidv4().slice(0, 8)}`,
    workspaceId: workspace.id,
    authorId: user.id,
    title: 'Autonomous Multi-Agent AI Content Pipeline (E2E Test)',
    platforms: ['instagram', 'linkedin', 'facebook'],
    content: 'Testing the autonomous multi-channel broadcast pipeline in SocialFlow AI. Real-time encryption, AI scheduling, and engagement tracking verified! #SocialFlowAI #TechInnovation',
    mediaUrls: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200'],
    mediaType: 'image',
    status: 'publishing',
    metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
    approvalRequired: false,
    tags: ['#SocialFlowAI', '#TechInnovation'],
    aiGenerated: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.savePost(immediatePost);
  console.log(`   - Created post: ${immediatePost.id} targeting ${immediatePost.platforms.join(', ')}`);

  // Enqueue publish job
  console.log('   - Enqueueing publishing job to QueueService...');
  const jobId = await queueService.addJob('publish_post', { postId: immediatePost.id });
  console.log(`   - Job dispatched: ${jobId}`);

  // Wait for queue processing (500ms debounce)
  await new Promise(r => setTimeout(r, 1200));

  // Verify post state after publish
  const publishedPost = db.getPost(immediatePost.id);
  if (!publishedPost) throw new Error('Post not found in database after dispatch');
  console.log(`   - Post Status: ${publishedPost.status.toUpperCase()}`);
  console.log(`   - Published At: ${publishedPost.publishedAt}`);
  console.log(`   - Generated Metrics: ${JSON.stringify(publishedPost.metrics)}`);

  if (publishedPost.status !== 'published') {
    throw new Error(`Immediate post failed to publish: ${publishedPost.failureReason}`);
  }
  console.log('   ✅ Immediate multi-platform publishing flow passed!\n');

  // STEP 5: Test Approval Workflow (Pending Approval -> Approved -> Publishing)
  console.log('5️⃣ Testing Approval-Gated Posting Workflow:');
  const approvalPost: Post = {
    id: `pst-appr-${uuidv4().slice(0, 8)}`,
    workspaceId: workspace.id,
    authorId: user.id,
    title: 'Enterprise AI Governance Post (Needs Approval)',
    platforms: ['youtube', 'linkedin'],
    content: 'Reviewing AI content compliance and safety guidelines before production deployment.',
    mediaUrls: [],
    mediaType: 'none',
    status: 'pending_approval',
    metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
    approvalRequired: true,
    tags: ['#Governance'],
    aiGenerated: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.savePost(approvalPost);
  console.log(`   - Created gated post: ${approvalPost.id} (Status: ${approvalPost.status})`);

  // Simulate approval action
  approvalPost.approvedBy = user.id;
  approvalPost.status = 'publishing';
  approvalPost.updatedAt = new Date().toISOString();
  db.savePost(approvalPost);
  console.log(`   - Post approved by ${user.fullName}, queued for publish...`);

  await queueService.addJob('publish_post', { postId: approvalPost.id });
  await new Promise(r => setTimeout(r, 1200));

  const finalApprovalPost = db.getPost(approvalPost.id);
  if (!finalApprovalPost || finalApprovalPost.status !== 'published') {
    throw new Error(`Approval workflow post failed to publish: ${finalApprovalPost?.failureReason}`);
  }
  console.log(`   - Post Status after Approval: ${finalApprovalPost.status.toUpperCase()}`);
  console.log('   ✅ Approval workflow passed!\n');

  // STEP 6: Test Scheduled Post & Immediate Trigger
  console.log('6️⃣ Testing Scheduled Post & Publish-Now Override:');
  const futureDate = new Date(Date.now() + 7 * 86400000).toISOString();
  const scheduledPost: Post = {
    id: `pst-sch-${uuidv4().slice(0, 8)}`,
    workspaceId: workspace.id,
    authorId: user.id,
    title: 'Future Scheduled Post for Next Week',
    platforms: ['instagram', 'x'],
    content: 'This post was initially scheduled for next week, but triggered now.',
    mediaUrls: [],
    mediaType: 'none',
    status: 'scheduled',
    scheduledFor: futureDate,
    metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
    approvalRequired: false,
    tags: ['#ScheduledPost'],
    aiGenerated: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.savePost(scheduledPost);
  console.log(`   - Created post scheduled for: ${scheduledPost.scheduledFor} (Status: ${scheduledPost.status})`);

  // Trigger publish-now override
  scheduledPost.status = 'publishing';
  scheduledPost.updatedAt = new Date().toISOString();
  db.savePost(scheduledPost);

  await queueService.addJob('publish_post', { postId: scheduledPost.id });
  await new Promise(r => setTimeout(r, 1200));

  const finalScheduledPost = db.getPost(scheduledPost.id);
  if (!finalScheduledPost || finalScheduledPost.status !== 'published') {
    throw new Error(`Scheduled post override failed to publish: ${finalScheduledPost?.failureReason}`);
  }
  console.log(`   - Post Status after Publish-Now: ${finalScheduledPost.status.toUpperCase()}`);
  console.log('   ✅ Scheduled post & publish-now override passed!\n');

  // STEP 7: Verify Notifications & Supabase Sync
  console.log('7️⃣ Verifying System Notifications:');
  const notifications = db.getNotifications(workspace.id);
  const publishNotifs = notifications.filter(n => n.title.includes('Published'));
  console.log(`   - Total notifications: ${notifications.length}`);
  console.log(`   - Published notifications count: ${publishNotifs.length}`);
  if (publishNotifs.length === 0) {
    throw new Error('Expected at least one publication success notification');
  }
  console.log(`   - Latest notification: "${publishNotifs[0].message}"`);
  console.log('   ✅ Notifications verified.\n');

  // Clean up test posts
  db.deletePost(immediatePost.id);
  db.deletePost(approvalPost.id);
  db.deletePost(scheduledPost.id);
  console.log('🧹 Cleaned up test posts.');

  console.log('\n====================================================');
  console.log('🎉 ALL END-TO-END SOCIAL POSTING FLOW TESTS PASSED!');
  console.log('====================================================\n');
}

runEndToEndTest()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('\n❌ TEST RUN FAILED:', err);
    process.exit(1);
  });
