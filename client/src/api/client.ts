const API_BASE = '/api';

export class ApiClient {
  private static getToken(): string | null {
    return localStorage.getItem('socialflow_token');
  }

  public static async request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Request failed with status ' + response.status);
    }

    return data;
  }

  // Auth
  public static login = (body: any) => this.request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
  public static register = (body: any) => this.request('/auth/register', { method: 'POST', body: JSON.stringify(body) });
  public static forgotPassword = (body: any) => this.request('/auth/forgot-password', { method: 'POST', body: JSON.stringify(body) });
  public static getMe = () => this.request('/auth/me');

  // Accounts
  public static getAccounts = () => this.request('/social/accounts');
  public static connectAccount = (body: any) => this.request('/social/accounts/connect', { method: 'POST', body: JSON.stringify(body) });
  public static disconnectAccount = (id: string) => this.request(`/social/accounts/${id}`, { method: 'DELETE' });
  public static getOAuthUrls = () => this.request('/social/oauth/urls');

  // Analytics
  public static getAnalytics = () => this.request('/analytics/metrics');
  public static getInsights = () => this.request('/analytics/insights');
  public static runDiagnosis = () => this.request('/analytics/diagnose', { method: 'POST' });

  // Research
  public static getResearchTopics = () => this.request('/research/topics');
  public static discoverResearch = (body: any) => this.request('/research/discover', { method: 'POST', body: JSON.stringify(body) });

  // Scripts
  public static getScripts = () => this.request('/scripts');
  public static getScript = (id: string) => this.request(`/scripts/${id}`);
  public static generateScript = (body: any) => this.request('/scripts/generate', { method: 'POST', body: JSON.stringify(body) });

  // Videos & Animations
  public static getAnimations = () => this.request('/videos/animations');
  public static createAnimation = (body: any) => this.request('/videos/animations/create', { method: 'POST', body: JSON.stringify(body) });
  public static processVideo = (body: any) => this.request('/videos/editor/process', { method: 'POST', body: JSON.stringify(body) });

  // Thumbnails
  public static getThumbnails = () => this.request('/thumbnails');
  public static generateThumbnail = (body: any) => this.request('/thumbnails/generate', { method: 'POST', body: JSON.stringify(body) });

  // Posts
  public static getPosts = (status?: string) => this.request(`/posts${status ? `?status=${status}` : ''}`);
  public static createPost = (body: any) => this.request('/posts', { method: 'POST', body: JSON.stringify(body) });
  public static approvePost = (id: string) => this.request(`/posts/${id}/approve`, { method: 'POST' });
  public static publishPostNow = (id: string) => this.request(`/posts/${id}/publish-now`, { method: 'POST' });
  public static deletePost = (id: string) => this.request(`/posts/${id}`, { method: 'DELETE' });

  // Agents
  public static getExecutions = () => this.request('/agents/executions');
  public static getExecution = (id: string) => this.request(`/agents/executions/${id}`);
  public static dispatchAgent = (body: any) => this.request('/agents/dispatch', { method: 'POST', body: JSON.stringify(body) });

  // Settings & Billing & Notifications
  public static getSettings = () => this.request('/settings');
  public static updateSettings = (body: any) => this.request('/settings', { method: 'PUT', body: JSON.stringify(body) });
  public static getBilling = () => this.request('/billing');
  public static upgradePlan = (body: any) => this.request('/billing/upgrade', { method: 'POST', body: JSON.stringify(body) });
  public static getNotifications = () => this.request('/notifications');
  public static markNotificationRead = (id: string) => this.request(`/notifications/${id}/read`, { method: 'PUT' });
}

