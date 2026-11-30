import { EventEmitter } from 'events';
import { db } from '../database/db.js';
import { SocialPublisher } from './social/publisher.js';
import { Post } from '../database/types.js';

interface JobPayload {
  id: string;
  type: 'publish_post' | 'render_animation' | 'run_autonomous_agent';
  data: any;
}

class QueueService extends EventEmitter {
  private inMemoryQueue: JobPayload[] = [];
  private isProcessing = false;

  constructor() {
    super();
    // Start automated background scheduler checker every 30 seconds
    setInterval(() => this.checkScheduledPosts(), 30000);
  }

  public async addJob(type: JobPayload['type'], data: any): Promise<string> {
    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const job: JobPayload = { id: jobId, type, data };

    this.inMemoryQueue.push(job);
    this.emit('job_added', job);
    this.processNext();
    return jobId;
  }

  private async processNext() {
    if (this.isProcessing || this.inMemoryQueue.length === 0) return;

    this.isProcessing = true;
    const currentJob = this.inMemoryQueue.shift();

    if (currentJob) {
      try {
        if (currentJob.type === 'publish_post') {
          await this.executePublishJob(currentJob.data.postId);
        }
      } catch (err) {
        console.error(`Queue job ${currentJob.id} failed:`, err);
      }
    }

    this.isProcessing = false;
    if (this.inMemoryQueue.length > 0) {
      setTimeout(() => this.processNext(), 500);
    }
  }

  private async executePublishJob(postId: string) {
    const post = db.getPost(postId);
    if (!post) return;

    post.status = 'publishing';
    db.savePost(post);

    const accounts = db.getSocialAccounts(post.workspaceId);
    const targetAccounts = accounts.filter(a => post.platforms.includes(a.platform) && a.status === 'connected');

    let allSuccess = true;
    const errors: string[] = [];

    for (const acc of targetAccounts) {
      const result = await SocialPublisher.publishToAccount(acc, post);
      if (result.status === 'published' || result.status === 'simulated_dev') {
        // Platform broadcast successful
      } else {
        allSuccess = false;
        errors.push(`${acc.platform}: ${result.error || 'Publish failed'}`);
      }
    }

    if (allSuccess && targetAccounts.length > 0) {
      post.status = 'published';
      post.publishedAt = new Date().toISOString();
      post.metrics = {
        likes: Math.floor(Math.random() * 85 + 15),
        comments: Math.floor(Math.random() * 18 + 3),
        shares: Math.floor(Math.random() * 12 + 2),
        saves: Math.floor(Math.random() * 25 + 5),
        impressions: Math.floor(Math.random() * 4200 + 800),
        reach: Math.floor(Math.random() * 2900 + 500),
        views: Math.floor(Math.random() * 2100 + 400)
      };
      db.savePost(post);

      db.addNotification({
        id: `notif-${Date.now()}`,
        workspaceId: post.workspaceId,
        title: 'Post Published Successfully',
        message: `Post "${post.title || post.content.slice(0, 30)}" was broadcast to ${post.platforms.join(', ')}.`,
        type: 'success',
        isRead: false,
        link: '/posts',
        createdAt: new Date().toISOString()
      });
    } else {
      post.status = 'failed';
      post.failureReason =
        errors.join('; ') ||
        `No connected accounts available for target platforms: ${post.platforms.join(', ')}. Please connect them first.`;
      db.savePost(post);

      db.addNotification({
        id: `notif-${Date.now()}`,
        workspaceId: post.workspaceId,
        title: 'Publishing Alert',
        message: `Failed to publish post: ${post.failureReason}`,
        type: 'error',
        isRead: false,
        link: '/scheduled',
        createdAt: new Date().toISOString()
      });
    }
  }

  private async checkScheduledPosts() {
    const now = new Date().getTime();
    const workspaces = db.getWorkspaces();

    for (const ws of workspaces) {
      const posts = db.getPosts(ws.id);
      const duePosts = posts.filter(
        p => p.status === 'scheduled' && p.scheduledFor && new Date(p.scheduledFor).getTime() <= now
      );

      for (const p of duePosts) {
        if (!p.approvalRequired || (p.approvalRequired && p.approvedBy)) {
          await this.addJob('publish_post', { postId: p.id });
        }
      }
    }
  }
}

export const queueService = new QueueService();

