import { Router, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../auth/authMiddleware.js';
import { db } from '../database/db.js';
import { queueService } from '../services/queue.js';
import { supabaseService } from '../database/supabaseService.js';
import { Post, SocialPlatform } from '../database/types.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Get all posts or filtered by status
router.get('/', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const { status } = req.query;
  let posts = db.getPosts(req.workspaceId!);
  if (status) {
    posts = posts.filter(p => p.status === status);
  }
  return res.json({ posts });
});

// Get post by ID
router.get('/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const post = db.getPost(req.params.id);
  if (!post || post.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Post not found' });
  }
  return res.json(post);
});

// Create and optionally schedule post
router.post('/', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { title, platforms, content, mediaUrls, mediaType, scheduledFor, approvalRequired, tags } = req.body;

  if (!platforms || platforms.length === 0) {
    return res.status(400).json({ error: 'At least one target social platform must be selected' });
  }
  if (!content) {
    return res.status(400).json({ error: 'Post content or caption is required' });
  }

  // Validate platform character restrictions
  for (const p of platforms) {
    if (p === 'x' && content.length > 280) {
      return res.status(400).json({ error: `X (Twitter) post exceeds 280 character limit (${content.length} chars).` });
    }
    if (p === 'linkedin' && content.length > 3000) {
      return res.status(400).json({ error: `LinkedIn post exceeds 3000 character limit (${content.length} chars).` });
    }
  }

  const isImmediate = !scheduledFor;
  const status = isImmediate ? (approvalRequired ? 'pending_approval' : 'publishing') : 'scheduled';

  const newPost: Post = {
    id: `pst-${uuidv4().slice(0, 8)}`,
    workspaceId: req.workspaceId!,
    authorId: req.user!.id,
    title: title || content.slice(0, 40),
    platforms: platforms as SocialPlatform[],
    content,
    mediaUrls: mediaUrls || [],
    mediaType: mediaType || 'none',
    status,
    scheduledFor: scheduledFor || new Date().toISOString(),
    metrics: { likes: 0, comments: 0, shares: 0, saves: 0, impressions: 0, reach: 0, views: 0 },
    approvalRequired: Boolean(approvalRequired),
    tags: tags || [],
    aiGenerated: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.savePost(newPost);

  // Auto-save to Supabase scheduled_posts or social_drafts
  if (scheduledFor) {
    await supabaseService.saveScheduledPost({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      title: newPost.title,
      content: newPost.content,
      platforms: newPost.platforms,
      scheduledFor: newPost.scheduledFor!,
      mediaUrls: newPost.mediaUrls,
      mediaType: newPost.mediaType,
      tags: newPost.tags
    });
  } else {
    await supabaseService.saveDraft({
      userId: req.user!.id,
      workspaceId: req.workspaceId!,
      title: newPost.title,
      content: newPost.content,
      platforms: newPost.platforms,
      mediaUrls: newPost.mediaUrls,
      mediaType: newPost.mediaType,
      tags: newPost.tags
    });
  }

  if (isImmediate && !approvalRequired) {
    await queueService.addJob('publish_post', { postId: newPost.id });
  }

  return res.status(201).json(newPost);
});

// Approve post
router.post('/:id/approve', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const post = db.getPost(req.params.id);
  if (!post || post.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Post not found' });
  }

  post.approvedBy = req.user!.id;
  post.status = post.scheduledFor && new Date(post.scheduledFor).getTime() > Date.now() ? 'scheduled' : 'publishing';
  post.updatedAt = new Date().toISOString();
  db.savePost(post);

  if (post.status === 'publishing') {
    await queueService.addJob('publish_post', { postId: post.id });
  }

  return res.json({ success: true, post });
});

// Publish immediately
router.post('/:id/publish-now', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const post = db.getPost(req.params.id);
  if (!post || post.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Post not found' });
  }

  post.status = 'publishing';
  post.updatedAt = new Date().toISOString();
  db.savePost(post);

  await queueService.addJob('publish_post', { postId: post.id });
  return res.json({ success: true, message: 'Post dispatched to publishing queue', post });
});

// Delete post
router.delete('/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const post = db.getPost(req.params.id);
  if (!post || post.workspaceId !== req.workspaceId) {
    return res.status(404).json({ error: 'Post not found' });
  }
  db.deletePost(req.params.id);
  return res.json({ success: true, message: 'Post deleted' });
});

export default router;

