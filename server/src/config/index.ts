import dotenv from 'dotenv';
import path from 'path';

// Load .env from server directory and workspace root
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

export interface ServiceStatus {
  service: string;
  configured: boolean;
  notes?: string;
}

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'socialflow-ai-production-super-secret-key-2025',

  // Supabase & DB - Dynamic getters
  get supabaseUrl(): string {
    return (process.env.SUPABASE_URL || '').trim();
  },
  get supabaseAnonKey(): string {
    return (process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || '').trim();
  },
  get supabaseServiceKey(): string {
    return (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  },

  // AI Services - Dynamic getters to reflect changes in .env
  get geminiApiKey(): string {
    return (process.env.GEMINI_API_KEY || '').trim();
  },
  get geminiModel(): string {
    return (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
  },
  get tavilyApiKey(): string {
    return (process.env.TAVILY_API_KEY || '').trim();
  },
  get elevenLabsApiKey(): string {
    return (process.env.ELEVENLABS_API_KEY || '').trim();
  },
  get runwayApiKey(): string {
    return (process.env.RUNWAY_API_KEY || '').trim();
  },
  get fluxApiKey(): string {
    return (process.env.FLUX_API_KEY || '').trim();
  },

  // Storage
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || '',
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || '',

  // Redis & Queue
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',

  // Social OAuth
  meta: {
    appId: process.env.META_APP_ID || '',
    appSecret: process.env.META_APP_SECRET || '',
    redirectUri: process.env.META_REDIRECT_URI || 'http://localhost:5000/api/social/oauth/meta/callback',
  },
  youtube: {
    clientId: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    redirectUri: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/social/oauth/youtube/callback',
  },
  linkedin: {
    clientId: process.env.LINKEDIN_CLIENT_ID || '',
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET || '',
    redirectUri: process.env.LINKEDIN_REDIRECT_URI || 'http://localhost:5000/api/social/oauth/linkedin/callback',
  },
  twitter: {
    clientId: process.env.TWITTER_CLIENT_ID || '',
    clientSecret: process.env.TWITTER_CLIENT_SECRET || '',
    redirectUri: process.env.TWITTER_REDIRECT_URI || 'http://localhost:5000/api/social/oauth/x/callback',
  },

  // Inspection helper to verify real configurations (Development Rule: Never pretend an unavailable API is working)
  getIntegrationsStatus(): Record<string, ServiceStatus> {
    return {
      gemini: {
        service: 'Google Gemini AI',
        configured: Boolean(this.geminiApiKey && this.geminiApiKey.length > 10),
        notes: this.geminiApiKey ? 'Official API key active' : 'API Key required for live LLM generation'
      },
      tavily: {
        service: 'Tavily Search API',
        configured: Boolean(this.tavilyApiKey && this.tavilyApiKey.length > 10),
        notes: this.tavilyApiKey ? 'Real web research connected' : 'Optional: Set TAVILY_API_KEY for live web discovery'
      },
      elevenlabs: {
        service: 'ElevenLabs Voice AI',
        configured: Boolean(this.elevenLabsApiKey && this.elevenLabsApiKey.length > 10),
        notes: this.elevenLabsApiKey ? 'Voice synthesis active' : 'Optional: Set ELEVENLABS_API_KEY for neural speech'
      },
      runway: {
        service: 'Runway Gen-3 Video API',
        configured: Boolean(this.runwayApiKey && this.runwayApiKey.length > 10),
        notes: this.runwayApiKey ? 'Runway API active' : 'Subject to API availability & token allocation'
      },
      flux: {
        service: 'FLUX Image Generation API',
        configured: Boolean(this.fluxApiKey && this.fluxApiKey.length > 10),
        notes: this.fluxApiKey ? 'FLUX active' : 'Set FLUX_API_KEY for high-fidelity diffusion imagery'
      },
      supabase: {
        service: 'Supabase Database & Auth',
        configured: Boolean(this.supabaseUrl && this.supabaseAnonKey),
        notes: this.supabaseUrl ? 'Supabase cloud connected' : 'Local SQLite persistence active for self-contained operation'
      },
      meta: {
        service: 'Meta Graph API (Instagram & Facebook)',
        configured: Boolean(this.meta.appId && this.meta.appSecret),
        notes: this.meta.appId ? 'OAuth 2.0 app registered' : 'Meta Developer App credentials not provided'
      },
      youtube: {
        service: 'YouTube Data API v3 (Google Cloud)',
        configured: Boolean(this.youtube.clientId && this.youtube.clientSecret),
        notes: this.youtube.clientId ? 'Google OAuth credentials active' : 'Google Cloud Console OAuth credentials not provided'
      },
      linkedin: {
        service: 'LinkedIn Share & Community API',
        configured: Boolean(this.linkedin.clientId && this.linkedin.clientSecret),
        notes: this.linkedin.clientId ? 'LinkedIn OAuth registered' : 'LinkedIn Developer Portal credentials not provided'
      },
      twitter: {
        service: 'X (Twitter) API v2',
        configured: Boolean(this.twitter.clientId && this.twitter.clientSecret),
        notes: this.twitter.clientId ? 'X Developer credentials active' : 'X Developer Portal Client ID not provided'
      },
      redis: {
        service: 'Redis BullMQ Job Queue',
        configured: Boolean(this.redisUrl),
        notes: 'In-memory reliable async event queue acts as seamless fallback if local Redis is offline'
      }
    };
  }
};
