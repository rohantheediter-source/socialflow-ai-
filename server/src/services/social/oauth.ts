import axios from 'axios';
import { config } from '../../config/index.js';
import { SocialPlatform } from '../../database/types.js';
import { encryptToken } from '../../security/encryption.js';

export interface PlatformOAuthConfig {
  platform: SocialPlatform;
  name: string;
  configured: boolean;
  requiredEnvVars: string[];
  documentationUrl: string;
  scopes: string[];
  authUrl: string | null;
}

export class OAuthService {
  /**
   * Generates authorization URLs and inspects configuration status for all 4 platforms
   */
  public static getPlatformsStatus(state: string = 'default_state'): Record<SocialPlatform, PlatformOAuthConfig> {
    const metaConfigured = Boolean(config.meta.appId && config.meta.appSecret);
    const youtubeConfigured = Boolean(config.youtube.clientId && config.youtube.clientSecret);
    const linkedinConfigured = Boolean(config.linkedin.clientId && config.linkedin.clientSecret);
    const twitterConfigured = Boolean(config.twitter.clientId && config.twitter.clientSecret);

    return {
      instagram: {
        platform: 'instagram',
        name: 'Instagram (Meta Graph API)',
        configured: metaConfigured,
        requiredEnvVars: ['META_APP_ID', 'META_APP_SECRET', 'META_REDIRECT_URI'],
        documentationUrl: 'https://developers.facebook.com/docs/instagram-platform',
        scopes: ['instagram_basic', 'instagram_content_publish', 'pages_show_list', 'pages_read_engagement'],
        authUrl: metaConfigured
          ? `https://www.facebook.com/v21.0/dialog/oauth?client_id=${config.meta.appId}&redirect_uri=${encodeURIComponent(config.meta.redirectUri)}&scope=instagram_basic,instagram_content_publish,pages_show_list,pages_read_engagement&response_type=code&state=instagram:${state}`
          : null
      },
      facebook: {
        platform: 'facebook',
        name: 'Facebook Pages (Meta Graph API)',
        configured: metaConfigured,
        requiredEnvVars: ['META_APP_ID', 'META_APP_SECRET', 'META_REDIRECT_URI'],
        documentationUrl: 'https://developers.facebook.com/docs/pages-api',
        scopes: ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'],
        authUrl: metaConfigured
          ? `https://www.facebook.com/v21.0/dialog/oauth?client_id=${config.meta.appId}&redirect_uri=${encodeURIComponent(config.meta.redirectUri)}&scope=pages_show_list,pages_read_engagement,pages_manage_posts&response_type=code&state=facebook:${state}`
          : null
      },
      youtube: {
        platform: 'youtube',
        name: 'YouTube (Google Cloud Platform)',
        configured: youtubeConfigured,
        requiredEnvVars: ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REDIRECT_URI'],
        documentationUrl: 'https://console.cloud.google.com/apis/credentials',
        scopes: [
          'https://www.googleapis.com/auth/youtube.upload',
          'https://www.googleapis.com/auth/youtube.readonly',
          'https://www.googleapis.com/auth/userinfo.profile'
        ],
        authUrl: youtubeConfigured
          ? `https://accounts.google.com/o/oauth2/v2/auth?client_id=${config.youtube.clientId}&redirect_uri=${encodeURIComponent(config.youtube.redirectUri)}&response_type=code&scope=https://www.googleapis.com/auth/youtube.upload%20https://www.googleapis.com/auth/youtube.readonly%20https://www.googleapis.com/auth/userinfo.profile&access_type=offline&prompt=consent&state=youtube:${state}`
          : null
      },
      linkedin: {
        platform: 'linkedin',
        name: 'LinkedIn (LinkedIn Developer Portal)',
        configured: linkedinConfigured,
        requiredEnvVars: ['LINKEDIN_CLIENT_ID', 'LINKEDIN_CLIENT_SECRET', 'LINKEDIN_REDIRECT_URI'],
        documentationUrl: 'https://www.linkedin.com/developers/apps',
        scopes: ['openid', 'profile', 'email', 'w_member_social'],
        authUrl: linkedinConfigured
          ? `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${config.linkedin.clientId}&redirect_uri=${encodeURIComponent(config.linkedin.redirectUri)}&scope=openid%20profile%20email%20w_member_social&state=linkedin:${state}`
          : null
      },
      x: {
        platform: 'x',
        name: 'X (Twitter Developer Portal)',
        configured: twitterConfigured,
        requiredEnvVars: ['TWITTER_CLIENT_ID', 'TWITTER_CLIENT_SECRET', 'TWITTER_REDIRECT_URI'],
        documentationUrl: 'https://developer.twitter.com/en/portal/dashboard',
        scopes: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'],
        authUrl: twitterConfigured
          ? `https://twitter.com/i/oauth2/authorize?response_type=code&client_id=${config.twitter.clientId}&redirect_uri=${encodeURIComponent(config.twitter.redirectUri)}&scope=tweet.read%20tweet.write%20users.read%20offline.access&state=x:${state}`
          : null
      }
    };
  }

  /**
   * Exchanges authorization code with Google for YouTube tokens
   */
  public static async exchangeYouTubeCode(code: string): Promise<{
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
    channelId: string;
    channelTitle: string;
    customUrl?: string;
    avatarUrl?: string;
  }> {
    const res = await axios.post('https://oauth2.googleapis.com/token', {
      code,
      client_id: config.youtube.clientId,
      client_secret: config.youtube.clientSecret,
      redirect_uri: config.youtube.redirectUri,
      grant_type: 'authorization_code'
    });

    const accessToken = res.data.access_token;
    const refreshToken = res.data.refresh_token;
    const expiresIn = res.data.expires_in || 3600;

    // Fetch channel profile info
    const channelRes = await axios.get('https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const channelItem = channelRes.data.items?.[0];
    const channelId = channelItem?.id || `yt_${Date.now()}`;
    const channelTitle = channelItem?.snippet?.title || 'YouTube Channel';
    const customUrl = channelItem?.snippet?.customUrl || `@${channelTitle.replace(/\s+/g, '').toLowerCase()}`;
    const avatarUrl = channelItem?.snippet?.thumbnails?.default?.url;

    return {
      accessToken: encryptToken(accessToken),
      refreshToken: refreshToken ? encryptToken(refreshToken) : undefined,
      expiresIn,
      channelId,
      channelTitle,
      customUrl,
      avatarUrl
    };
  }

  /**
   * Exchanges authorization code with Meta for Instagram/Facebook tokens
   */
  public static async exchangeMetaCode(code: string, platform: 'instagram' | 'facebook'): Promise<{
    accessToken: string;
    accountId: string;
    displayName: string;
    handle: string;
    avatarUrl?: string;
  }> {
    // 1. Exchange short-lived token
    const tokenRes = await axios.get('https://graph.facebook.com/v21.0/oauth/access_token', {
      params: {
        client_id: config.meta.appId,
        client_secret: config.meta.appSecret,
        redirect_uri: config.meta.redirectUri,
        code
      }
    });

    const shortToken = tokenRes.data.access_token;

    // 2. Exchange for 60-day long-lived token
    const longTokenRes = await axios.get('https://graph.facebook.com/v21.0/oauth/access_token', {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: config.meta.appId,
        client_secret: config.meta.appSecret,
        fb_exchange_token: shortToken
      }
    });

    const longToken = longTokenRes.data.access_token || shortToken;

    // 3. Query Pages / Instagram accounts
    const meRes = await axios.get('https://graph.facebook.com/v21.0/me/accounts', {
      params: {
        access_token: longToken,
        fields: 'id,name,picture,instagram_business_account{id,username,name,profile_picture_url}'
      }
    });

    const page = meRes.data.data?.[0];
    if (platform === 'instagram' && page?.instagram_business_account) {
      const ig = page.instagram_business_account;
      return {
        accessToken: encryptToken(longToken),
        accountId: ig.id,
        displayName: ig.name || ig.username,
        handle: `@${ig.username}`,
        avatarUrl: ig.profile_picture_url
      };
    }

    return {
      accessToken: encryptToken(longToken),
      accountId: page?.id || `meta_${Date.now()}`,
      displayName: page?.name || 'Meta Page',
      handle: `@${(page?.name || 'page').toLowerCase().replace(/\s+/g, '')}`,
      avatarUrl: page?.picture?.data?.url
    };
  }

  /**
   * Exchanges authorization code with LinkedIn
   */
  public static async exchangeLinkedInCode(code: string): Promise<{
    accessToken: string;
    expiresIn: number;
    accountId: string;
    displayName: string;
    handle: string;
    avatarUrl?: string;
  }> {
    const params = new URLSearchParams();
    params.append('grant_type', 'authorization_code');
    params.append('code', code);
    params.append('redirect_uri', config.linkedin.redirectUri);
    params.append('client_id', config.linkedin.clientId);
    params.append('client_secret', config.linkedin.clientSecret);

    const tokenRes = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });

    const accessToken = tokenRes.data.access_token;
    const expiresIn = tokenRes.data.expires_in || 5184000; // 60 days

    // Fetch user info
    const userRes = await axios.get('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const name = userRes.data.name || `${userRes.data.given_name || ''} ${userRes.data.family_name || ''}`.trim() || 'LinkedIn Member';
    const sub = userRes.data.sub || `li_${Date.now()}`;
    const picture = userRes.data.picture;

    return {
      accessToken: encryptToken(accessToken),
      expiresIn,
      accountId: sub,
      displayName: name,
      handle: `in/${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
      avatarUrl: picture
    };
  }
}

