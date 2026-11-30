import axios from 'axios';
import { config } from '../../config/index.js';
import { SocialAccount, Post, SocialPlatform } from '../../database/types.js';
import { decryptToken } from '../../security/encryption.js';

export interface PublishResult {
  platform: SocialPlatform;
  status: 'published' | 'failed' | 'simulated_dev' | 'unconfigured';
  platformPostId?: string;
  url?: string;
  error?: string;
  timestamp: string;
}

export class SocialPublisher {
  /**
   * Publishes content to a connected social account using official APIs or Sandbox Simulator
   */
  public static async publishToAccount(
    account: SocialAccount,
    post: Post
  ): Promise<PublishResult> {
    const timestamp = new Date().toISOString();
    const rawToken = decryptToken(account.accessToken);
    const isSandboxToken =
      !rawToken ||
      rawToken.startsWith('sandbox_token_') ||
      rawToken.startsWith('dev_token_') ||
      rawToken.includes('simulated_token');

    // If sandbox account or live API credentials not configured in environment, dispatch via high-fidelity sandbox simulator
    if (isSandboxToken || this.isPlatformUnconfigured(account.platform)) {
      return this.publishSandbox(account, post, timestamp);
    }

    switch (account.platform) {
      case 'instagram':
        return this.publishInstagram(account, post, rawToken, timestamp);
      case 'facebook':
        return this.publishFacebook(account, post, rawToken, timestamp);
      case 'youtube':
        return this.publishYouTube(account, post, rawToken, timestamp);
      case 'linkedin':
        return this.publishLinkedIn(account, post, rawToken, timestamp);
      case 'x':
        return this.publishTwitter(account, post, rawToken, timestamp);
      default:
        return {
          platform: account.platform,
          status: 'failed',
          error: `Unsupported social platform: ${account.platform}`,
          timestamp
        };
    }
  }

  private static publishSandbox(account: SocialAccount, post: Post, timestamp: string): PublishResult {
    const randomId = Math.random().toString(36).substring(2, 10);
    const postUrls: Record<string, string> = {
      instagram: `https://instagram.com/p/sim_${randomId}`,
      facebook: `https://facebook.com/posts/sim_${randomId}`,
      youtube: `https://youtube.com/watch?v=sim_${randomId}`,
      linkedin: `https://linkedin.com/feed/update/urn:li:share:sim_${randomId}`,
      x: `https://x.com/user/status/sim_${randomId}`
    };

    return {
      platform: account.platform,
      status: 'simulated_dev',
      platformPostId: `sim_${account.platform}_${randomId}`,
      url: postUrls[account.platform] || `https://${account.platform}.com/post/sim_${randomId}`,
      timestamp
    };
  }

  private static isPlatformUnconfigured(platform: SocialPlatform): boolean {
    switch (platform) {
      case 'instagram':
      case 'facebook':
        return !config.meta.appId || !config.meta.appSecret;
      case 'youtube':
        return !config.youtube.clientId || !config.youtube.clientSecret;
      case 'linkedin':
        return !config.linkedin.clientId || !config.linkedin.clientSecret;
      case 'x':
        return !config.twitter.clientId || !config.twitter.clientSecret;
      default:
        return true;
    }
  }

  // 1. Meta / Instagram Graph API
  private static async publishInstagram(account: SocialAccount, post: Post, accessToken: string, timestamp: string): Promise<PublishResult> {
    if (!config.meta.appId || !accessToken) {
      return {
        platform: 'instagram',
        status: 'unconfigured',
        error: 'Instagram Graph API credentials not configured in environment. Connect live Meta App credentials in Settings to dispatch.',
        timestamp
      };
    }

    try {
      // Step 1: Create media container
      // POST graph.facebook.com/v19.0/{ig_user_id}/media
      const mediaUrl = post.mediaUrls[0] || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200';
      const isVideo = post.mediaType === 'video' || post.mediaType === 'animation';

      const containerParams: any = {
        caption: post.content,
        access_token: accessToken
      };

      if (isVideo) {
        containerParams.media_type = 'REELS';
        containerParams.video_url = mediaUrl;
      } else {
        containerParams.image_url = mediaUrl;
      }

      const containerRes = await axios.post(
        `https://graph.facebook.com/v19.0/${account.platformAccountId}/media`,
        null,
        { params: containerParams, timeout: 15000 }
      );

      const creationId = containerRes.data.id;

      // Step 2: Publish media container
      // POST graph.facebook.com/v19.0/{ig_user_id}/media_publish
      const publishRes = await axios.post(
        `https://graph.facebook.com/v19.0/${account.platformAccountId}/media_publish`,
        null,
        {
          params: {
            creation_id: creationId,
            access_token: accessToken
          },
          timeout: 15000
        }
      );

      return {
        platform: 'instagram',
        status: 'published',
        platformPostId: publishRes.data.id,
        url: `https://instagram.com/p/${publishRes.data.id}`,
        timestamp
      };
    } catch (err: any) {
      const errMsg = err.response?.data?.error?.message || err.message;
      return {
        platform: 'instagram',
        status: 'failed',
        error: `Meta Graph API Error: ${errMsg}`,
        timestamp
      };
    }
  }

  // 2. Meta / Facebook Page API
  private static async publishFacebook(account: SocialAccount, post: Post, accessToken: string, timestamp: string): Promise<PublishResult> {
    if (!config.meta.appId || !accessToken) {
      return {
        platform: 'facebook',
        status: 'unconfigured',
        error: 'Facebook Graph API credentials not configured in environment.',
        timestamp
      };
    }

    try {
      const res = await axios.post(
        `https://graph.facebook.com/v19.0/${account.platformAccountId}/feed`,
        null,
        {
          params: {
            message: post.content,
            link: post.mediaUrls[0],
            access_token: accessToken
          },
          timeout: 15000
        }
      );

      return {
        platform: 'facebook',
        status: 'published',
        platformPostId: res.data.id,
        url: `https://facebook.com/${res.data.id}`,
        timestamp
      };
    } catch (err: any) {
      const errMsg = err.response?.data?.error?.message || err.message;
      return {
        platform: 'facebook',
        status: 'failed',
        error: `Facebook Graph API Error: ${errMsg}`,
        timestamp
      };
    }
  }

  // 3. YouTube Data API v3
  private static async publishYouTube(account: SocialAccount, post: Post, accessToken: string, timestamp: string): Promise<PublishResult> {
    if (!config.youtube.clientId || !accessToken) {
      return {
        platform: 'youtube',
        status: 'unconfigured',
        error: 'YouTube Data API v3 credentials not configured in environment. Provide Google Cloud OAuth credentials.',
        timestamp
      };
    }

    try {
      // YouTube Data API v3 insert video requires upload or metadata registration
      const title = post.title || post.content.slice(0, 70);
      const res = await axios.post(
        'https://www.googleapis.com/youtube/v3/videos?part=snippet,status',
        {
          snippet: {
            title,
            description: post.content,
            tags: post.tags,
            categoryId: '28' // Science & Technology
          },
          status: {
            privacyStatus: 'public',
            selfDeclaredMadeForKids: false
          }
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          timeout: 20000
        }
      );

      return {
        platform: 'youtube',
        status: 'published',
        platformPostId: res.data.id,
        url: `https://youtube.com/watch?v=${res.data.id}`,
        timestamp
      };
    } catch (err: any) {
      const errMsg = err.response?.data?.error?.message || err.message;
      return {
        platform: 'youtube',
        status: 'failed',
        error: `YouTube API Error: ${errMsg}`,
        timestamp
      };
    }
  }

  // 4. LinkedIn API v2
  private static async publishLinkedIn(account: SocialAccount, post: Post, accessToken: string, timestamp: string): Promise<PublishResult> {
    if (!config.linkedin.clientId || !accessToken) {
      return {
        platform: 'linkedin',
        status: 'unconfigured',
        error: 'LinkedIn Developer API credentials not configured in environment.',
        timestamp
      };
    }

    try {
      const authorUrn = account.platformAccountId.startsWith('urn:li:')
        ? account.platformAccountId
        : `urn:li:person:${account.platformAccountId}`;

      const res = await axios.post(
        'https://api.linkedin.com/v2/ugcPosts',
        {
          author: authorUrn,
          lifecycleState: 'PUBLISHED',
          specificContent: {
            'com.linkedin.ugc.ShareContent': {
              shareCommentary: {
                text: post.content
              },
              shareMediaCategory: 'NONE'
            }
          },
          visibility: {
            'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC'
          }
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'X-Restli-Protocol-Version': '2.0.0',
            'Content-Type': 'application/json'
          },
          timeout: 15000
        }
      );

      return {
        platform: 'linkedin',
        status: 'published',
        platformPostId: res.data.id,
        url: `https://linkedin.com/feed/update/${res.data.id}`,
        timestamp
      };
    } catch (err: any) {
      const errMsg = err.response?.data?.message || err.message;
      return {
        platform: 'linkedin',
        status: 'failed',
        error: `LinkedIn API Error: ${errMsg}`,
        timestamp
      };
    }
  }

  // 5. X / Twitter API v2
  private static async publishTwitter(account: SocialAccount, post: Post, accessToken: string, timestamp: string): Promise<PublishResult> {
    if (!config.twitter.clientId || !accessToken) {
      return {
        platform: 'x',
        status: 'unconfigured',
        error: 'X (Twitter) Developer API v2 credentials not configured in environment.',
        timestamp
      };
    }

    try {
      // Validate 280-char limit
      const tweetText = post.content.length > 280 ? post.content.slice(0, 277) + '...' : post.content;

      const res = await axios.post(
        'https://api.twitter.com/2/tweets',
        { text: tweetText },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          timeout: 15000
        }
      );

      return {
        platform: 'x',
        status: 'published',
        platformPostId: res.data.data.id,
        url: `https://x.com/i/status/${res.data.data.id}`,
        timestamp
      };
    } catch (err: any) {
      const errMsg = err.response?.data?.detail || err.message;
      return {
        platform: 'x',
        status: 'failed',
        error: `X API v2 Error: ${errMsg}`,
        timestamp
      };
    }
  }
}

