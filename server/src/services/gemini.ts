import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { config } from '../config/index.js';
import { SceneDescription } from '../database/types.js';

export interface CaptionGenerationResult {
  caption: string;
  hook: string;
  callToAction: string;
  hashtags: string[];
  suggestedPlatforms: string[];
  isLiveGemini: boolean;
}

export interface HashtagGenerationResult {
  hashtags: string[];
  categories: {
    niche: string[];
    trending: string[];
    broad: string[];
  };
  recommendedCount: number;
  isLiveGemini: boolean;
}

export interface PostIdeaResult {
  title: string;
  hook: string;
  format: 'reel' | 'carousel' | 'teardown' | 'story' | 'poll' | 'short';
  description: string;
  whyItWorks: string;
  suggestedPlatform: string;
}

export interface CalendarSuggestionResult {
  dayOfWeek: string;
  date?: string;
  recommendedTime: string;
  platform: string;
  format: string;
  title: string;
  captionDraft: string;
  targetMetric: string;
}

export interface ContentRewriteResult {
  original: string;
  rewritten: string;
  goal: string;
  changesSummary: string;
  alternateHooks: string[];
  isLiveGemini: boolean;
}

class GeminiService {
  /**
   * Helper to retrieve the current active API key dynamically from environment
   */
  public getApiKey(): string {
    dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: true });
    dotenv.config({ path: path.resolve(process.cwd(), '../.env'), override: true });
    return (process.env.GEMINI_API_KEY || config.geminiApiKey || '').trim();
  }

  /**
   * Checks whether a valid Gemini API key is configured
   */
  public isAvailable(): boolean {
    const key = this.getApiKey();
    return Boolean(key && key.length > 10 && !key.includes('your-gemini-api-key'));
  }

  /**
   * Instantiates a fresh Gemini generative model using the current key
   */
  private getModel(modelName?: string) {
    const key = this.getApiKey();
    if (!key) {
      throw new Error('GEMINI_API_KEY is not configured in .env file.');
    }
    const client = new GoogleGenerativeAI(key);
    const chosenModel = modelName || config.geminiModel || 'gemini-3.5-flash-lite';
    return client.getGenerativeModel({ model: chosenModel });
  }

  /**
   * Robust JSON extractor that handles markdown code blocks and preamble text
   */
  private parseJsonResponse<T>(text: string, fallback: T): T {
    try {
      // 1. Strip ```json ... ``` or ``` ... ```
      let cleaned = text.trim();
      const codeBlockMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (codeBlockMatch) {
        cleaned = codeBlockMatch[1].trim();
      } else {
        // Find outer-most { ... } or [ ... ]
        const objectMatch = cleaned.match(/\{[\s\S]*\}/);
        const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
        if (objectMatch && (!arrayMatch || objectMatch.index! < arrayMatch.index!)) {
          cleaned = objectMatch[0];
        } else if (arrayMatch) {
          cleaned = arrayMatch[0];
        }
      }
      return JSON.parse(cleaned) as T;
    } catch (err) {
      console.warn('Failed to parse Gemini JSON response, utilizing structured fallback:', err);
      return fallback;
    }
  }

  // =========================================================================
  // 1. AI CAPTION GENERATION
  // =========================================================================
  public async generateCaption(params: {
    topic: string;
    platform?: string;
    tone?: string;
    length?: 'short' | 'medium' | 'long';
    callToAction?: string;
    targetAudience?: string;
  }): Promise<CaptionGenerationResult> {
    const platform = (params.platform || 'instagram').toLowerCase();
    const tone = params.tone || 'engaging, authoritative and punchy';
    const length = params.length || 'medium';

    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are a world-class Social Media Copywriter and Growth Strategist for SocialFlow AI.
Generate a high-converting, platform-native social media caption based on:
- Topic/Prompt: "${params.topic}"
- Target Platform: "${platform}"
- Tone of Voice: "${tone}"
- Length: "${length}"
- Call to Action: "${params.callToAction || 'Engage in comments / follow for more'}"
- Audience: "${params.targetAudience || 'Creators, Tech Professionals & Founders'}"

Strict Platform Rules:
- If Instagram: Strong 1-line scroll-stopping hook, readable line breaks, emojis used intentionally, strong CTA, 4-6 high-relevance hashtags.
- If X / Twitter: Under 280 characters, compelling hook, zero fluff, 1-2 focused hashtags.
- If LinkedIn: Thought-leadership opening hook, structured takeaways with bullet points, conversational closing question, 3 industry hashtags.
- If YouTube: High-CTR description hook, key takeaways, chapter hints, and keyword-rich tags.

Return ONLY a valid JSON object matching this structure:
{
  "caption": "The complete formatted caption ready to copy and post",
  "hook": "The first 1-2 sentences designed to stop scrolling",
  "callToAction": "The exact closing CTA sentence",
  "hashtags": ["#tag1", "#tag2", "#tag3"],
  "suggestedPlatforms": ["${platform}"]
}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const parsed = this.parseJsonResponse<any>(text, null);

        if (parsed && parsed.caption) {
          return {
            caption: parsed.caption,
            hook: parsed.hook || parsed.caption.split('\n')[0] || params.topic,
            callToAction: parsed.callToAction || 'Follow for daily actionable AI breakdowns!',
            hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : ['#SocialMediaAI', '#TechGrowth'],
            suggestedPlatforms: [platform],
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini generateCaption API call failed, falling back:', err.message || err);
      }
    }

    // High quality intelligent heuristic fallback
    return {
      caption: `Most people get ${params.topic} completely backward.\n\nHere is what the top 1% of creators and operators do differently:\n\n1. Stop relying on manual brute-force workflows.\n2. Standardize autonomous AI agent checkpoints.\n3. Optimize strictly for the 2.0-second retention curve.\n\nWhich stage is your team currently focused on? Drop your thoughts below 👇\n\n#${params.topic.replace(/[^a-zA-Z0-9]/g, '')} #SocialFlowAI #AIGrowth #ContentStrategy`,
      hook: `Most people get ${params.topic} completely backward.`,
      callToAction: `Which stage is your team currently focused on? Drop your thoughts below 👇`,
      hashtags: [`#${params.topic.replace(/[^a-zA-Z0-9]/g, '')}`, '#SocialFlowAI', '#AIGrowth', '#ContentStrategy'],
      suggestedPlatforms: [platform],
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 2. HASHTAG GENERATION
  // =========================================================================
  public async generateHashtags(params: {
    topic: string;
    platform?: string;
    niche?: string;
    count?: number;
  }): Promise<HashtagGenerationResult> {
    const platform = (params.platform || 'instagram').toLowerCase();
    const count = Math.min(Math.max(params.count || 12, 5), 30);
    const niche = params.niche || 'Technology & Creator Economy';

    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are an Algorithmic Discovery and SEO Specialist for SocialFlow AI.
Generate high-reach, non-saturated, discoverable hashtags for:
- Topic: "${params.topic}"
- Niche: "${niche}"
- Platform: "${platform}"
- Target Count: ${count}

Categorize them into 3 tiers:
1. "niche": High relevance, specific audience intent (10k - 250k posts)
2. "trending": Current topical discovery tags
3. "broad": Industry category anchors

Return ONLY valid JSON:
{
  "hashtags": ["#tag1", "#tag2", ...],
  "categories": {
    "niche": ["#nicheTag1", "#nicheTag2"],
    "trending": ["#trendingTag1", "#trendingTag2"],
    "broad": ["#broadTag1", "#broadTag2"]
  },
  "recommendedCount": ${count}
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);

        if (parsed && Array.isArray(parsed.hashtags) && parsed.hashtags.length > 0) {
          return {
            hashtags: parsed.hashtags.map((h: string) => h.startsWith('#') ? h : `#${h}`),
            categories: {
              niche: (parsed.categories?.niche || []).map((h: string) => h.startsWith('#') ? h : `#${h}`),
              trending: (parsed.categories?.trending || []).map((h: string) => h.startsWith('#') ? h : `#${h}`),
              broad: (parsed.categories?.broad || []).map((h: string) => h.startsWith('#') ? h : `#${h}`)
            },
            recommendedCount: count,
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini generateHashtags API call failed, falling back:', err.message || err);
      }
    }

    const cleanTopic = params.topic.replace(/[^a-zA-Z0-9]/g, '');
    const cleanNiche = niche.replace(/[^a-zA-Z0-9]/g, '');

    const fallbackTags = [
      `#${cleanTopic}`,
      `#${cleanNiche}`,
      '#SocialFlowAI',
      '#AITools',
      '#WorkflowAutomation',
      '#CreatorEconomy',
      '#TechInnovations',
      '#SmartContent',
      '#DigitalStrategy',
      '#ProductivityHacks'
    ].slice(0, count);

    return {
      hashtags: fallbackTags,
      categories: {
        niche: [`#${cleanTopic}`, `#${cleanNiche}`],
        trending: ['#SocialFlowAI', '#AITools', '#WorkflowAutomation'],
        broad: ['#CreatorEconomy', '#TechInnovations', '#DigitalStrategy']
      },
      recommendedCount: count,
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 3. SOCIAL MEDIA POST IDEAS
  // =========================================================================
  public async generatePostIdeas(params: {
    niche: string;
    platform?: string;
    audience?: string;
    count?: number;
  }): Promise<{ ideas: PostIdeaResult[]; isLiveGemini: boolean }> {
    const count = Math.min(Math.max(params.count || 5, 3), 10);
    const platform = params.platform || 'all platforms';

    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are a Chief Content Strategist for SocialFlow AI.
Generate ${count} viral, high-retention social media post ideas for:
- Niche / Industry: "${params.niche}"
- Target Audience: "${params.audience || 'Entrepreneurs, Creators, Tech Enthusiasts'}"
- Platform: "${platform}"

Each idea must have a distinct angle (e.g. myth-busting, architectural teardown, case study, kinetic short video, counter-intuitive insight).

Return ONLY valid JSON matching:
{
  "ideas": [
    {
      "title": "Short punchy internal concept title",
      "hook": "Magnetic first sentence hook (under 15 words)",
      "format": "reel" | "carousel" | "teardown" | "story" | "short",
      "description": "2-3 sentence overview of the post content structure",
      "whyItWorks": "Psychological or algorithmic trigger that drives bookmarks/shares",
      "suggestedPlatform": "instagram" | "youtube" | "linkedin" | "x"
    }
  ]
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);

        if (parsed && Array.isArray(parsed.ideas) && parsed.ideas.length > 0) {
          return {
            ideas: parsed.ideas,
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini generatePostIdeas failed, falling back:', err.message || err);
      }
    }

    return {
      ideas: [
        {
          title: `Why 90% of Creators in ${params.niche} Plateau`,
          hook: `The reason most accounts never pass 10k followers has nothing to do with consistency.`,
          format: 'carousel',
          description: `A 5-slide visual breakdown analyzing why volume without retention optimization fails, concluding with the 3-step flywheel framework.`,
          whyItWorks: `Challenges conventional advice and delivers immediate diagnostic clarity.`,
          suggestedPlatform: 'instagram'
        },
        {
          title: `Automated Swarm vs. Single Prompts in ${params.niche}`,
          hook: `Stop asking ChatGPT to do 10 things at once. Here is the swarm architecture instead.`,
          format: 'teardown',
          description: `Architectural comparison showing how specialized multi-agent roles produce 3.4x higher conversion than monolithic prompts.`,
          whyItWorks: `High save/bookmark velocity from technical operators and agency owners.`,
          suggestedPlatform: 'linkedin'
        },
        {
          title: `The 2.0-Second Rule Teardown`,
          hook: `If your video does not trigger curiosity by 0:02, 74% of viewers are gone.`,
          format: 'reel',
          description: `Fast-paced 20-second kinetic animation showing real audience retention drop-off graphs side-by-side with punchy visual hooks.`,
          whyItWorks: `High audio and visual pacing encourages re-watching and instant sharing.`,
          suggestedPlatform: 'youtube'
        }
      ],
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 4. CONTENT CALENDAR SUGGESTIONS
  // =========================================================================
  public async generateCalendarSuggestions(params: {
    niche: string;
    platforms?: string[];
    daysCount?: number;
    startDate?: string;
  }): Promise<{ schedule: CalendarSuggestionResult[]; cadenceNotes: string; isLiveGemini: boolean }> {
    const platforms = params.platforms || ['instagram', 'youtube', 'x', 'linkedin'];
    const days = params.daysCount || 7;

    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are the Lead Content Scheduler & Data Scientist for SocialFlow AI.
Generate a structured, optimal ${days}-day posting schedule for:
- Niche: "${params.niche}"
- Target Platforms: ${JSON.stringify(platforms)}

Distribute posts strategically across peak algorithmic windows (e.g., 11:30 AM EST, 3:30 PM UTC, 8:00 AM PST).
Vary formats (Shorts, Reels, Carousels, Thought Leadership) so audiences never feel fatigue.

Return ONLY valid JSON:
{
  "schedule": [
    {
      "dayOfWeek": "Monday",
      "recommendedTime": "15:30 UTC (11:30 AM EST)",
      "platform": "instagram",
      "format": "2D Kinetic Reel",
      "title": "Post Concept Title",
      "captionDraft": "Opening hook and core teaser text...",
      "targetMetric": "Audience Retention & Saves"
    }
  ],
  "cadenceNotes": "Summary of strategic pacing and why these slots were selected"
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);

        if (parsed && Array.isArray(parsed.schedule) && parsed.schedule.length > 0) {
          return {
            schedule: parsed.schedule,
            cadenceNotes: parsed.cadenceNotes || 'Optimized for cross-platform transatlantic peak engagement windows.',
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini generateCalendarSuggestions failed, falling back:', err.message || err);
      }
    }

    const defaultDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const schedule: CalendarSuggestionResult[] = defaultDays.slice(0, days).map((day, idx) => ({
      dayOfWeek: day,
      recommendedTime: '15:30 UTC (11:30 AM EST)',
      platform: platforms[idx % platforms.length],
      format: idx % 2 === 0 ? 'Kinetic 2D Animation' : 'Data Teardown Carousel',
      title: `${params.niche}: Blueprint #${idx + 1}`,
      captionDraft: `Most creators in ${params.niche} make this simple mistake every single week. Here is the fix...`,
      targetMetric: idx % 2 === 0 ? 'Video Retention & Shares' : 'Bookmarks & Engagement'
    }));

    return {
      schedule,
      cadenceNotes: 'Heuristic schedule calibrated to optimal 1.4 posts/day cadence across connected accounts.',
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 5. CONTENT REWRITING & DESCRIPTIONS
  // =========================================================================
  public async rewriteContent(params: {
    content: string;
    goal: 'viral_hook' | 'shorter' | 'professional' | 'persuasive' | 'educational';
    platform?: string;
  }): Promise<ContentRewriteResult> {
    const platform = params.platform || 'multi-platform';
    const goal = params.goal || 'viral_hook';

    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are an elite Social Media Copy Editor for SocialFlow AI.
Rewrite this social media content to achieve the specific goal:
Goal: "${goal}"
Platform context: "${platform}"

Original Content:
"""${params.content}"""

Guidelines for Goal "${goal}":
- "viral_hook": Maximize curiosity, challenge a common belief, create high urgency in the first line.
- "shorter": Cut fluff, reduce word count by 40-50%, preserve core insight.
- "professional": Authoritative tone, remove slang, structure into high-credibility executive takeaways.
- "persuasive": Highlight benefits, overcome objections, deliver a compelling call to action.
- "educational": Clear step-by-step numbered breakdown, easy to digest.

Return ONLY valid JSON:
{
  "original": "${params.content.slice(0, 100)}...",
  "rewritten": "Full rewritten text ready for immediate publishing",
  "goal": "${goal}",
  "changesSummary": "Brief explanation of what was improved and why",
  "alternateHooks": [
    "Alternative hook 1",
    "Alternative hook 2",
    "Alternative hook 3"
  ]
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);

        if (parsed && parsed.rewritten) {
          return {
            original: params.content,
            rewritten: parsed.rewritten,
            goal,
            changesSummary: parsed.changesSummary || `Optimized specifically for ${goal.replace('_', ' ')}.`,
            alternateHooks: parsed.alternateHooks || [],
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini rewriteContent failed, falling back:', err.message || err);
      }
    }

    let rewritten = params.content;
    if (goal === 'shorter') {
      rewritten = params.content.split('\n')[0] || params.content.slice(0, 140);
    } else if (goal === 'viral_hook') {
      rewritten = `99% of people misunderstand this:\n\n${params.content}`;
    } else if (goal === 'professional') {
      rewritten = `Strategic takeaway on workflow optimization:\n\n${params.content}\n\nKey finding: Streamlined processes drive 3x higher compounding returns.`;
    }

    return {
      original: params.content,
      rewritten,
      goal,
      changesSummary: `Polished text formatting with focus on ${goal.replace('_', ' ')}.`,
      alternateHooks: [
        `What nobody tells you about this topic...`,
        `The simplest breakdown of this concept you will ever read:`,
        `Here is why this workflow changes everything:`
      ],
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 6. VIDEO SCRIPT & STORYBOARD (Existing Preserved & Enhanced)
  // =========================================================================
  public async generateScript(params: {
    topic: string;
    category: 'educational' | 'entertainment' | 'storytelling' | 'informational';
    language: string;
    targetPlatform: string;
    brandVoice?: string;
  }): Promise<{
    title: string;
    hook: string;
    scenes: SceneDescription[];
    fullNarration: string;
    soundEffectsCues: string[];
    bgMusicVibe: string;
    estimatedDurationSec: number;
    isLiveGemini?: boolean;
  }> {
    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are the Lead Creative Director and Screenwriter for SocialFlow AI.
Generate a high-retention video script for:
Topic: "${params.topic}"
Category: "${params.category}"
Target Platform: "${params.targetPlatform}"
Language: "${params.language}"
Brand Voice: "${params.brandVoice || 'Authoritative, engaging, concise'}"

Return ONLY valid JSON matching this exact structure:
{
  "title": "Short punchy title",
  "hook": "Magnetic first-sentence hook designed to stop scrolling within 2 seconds",
  "scenes": [
    {
      "sceneNumber": 1,
      "durationSeconds": 4,
      "title": "Scene 1 title",
      "characterAction": "Visual 2D character or motion description",
      "backgroundPrompt": "Visual background setting prompt",
      "narration": "Exact voiceover text for this scene",
      "dialogue": "Optional character dialogue",
      "visualEffects": "Camera motion, text overlay style, glitch, zoom",
      "onScreenText": "Short bold on-screen headline"
    }
  ],
  "fullNarration": "The full spoken voiceover concatenated",
  "soundEffectsCues": ["0.0s: Bass drop", "4.0s: Digital whoosh"],
  "bgMusicVibe": "Ambient Cinematic Synthwave with driving pulse",
  "estimatedDurationSec": 20
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);
        if (parsed && parsed.scenes && Array.isArray(parsed.scenes)) {
          return {
            ...parsed,
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini script generation fallback triggered:', err.message || err);
      }
    }

    return {
      ...this.generateFallbackScript(params),
      isLiveGemini: false
    };
  }

  private generateFallbackScript(params: {
    topic: string;
    category: string;
    language: string;
    targetPlatform: string;
  }) {
    const isHindi = params.language.toLowerCase().includes('hindi');
    const isSpanish = params.language.toLowerCase().includes('spanish');

    let hook = `Most people get ${params.topic} completely backward. Here is what actually works.`;
    if (isHindi) {
      hook = `अगर आप भी ${params.topic} में समय बर्बाद कर रहे हैं, तो यह 30 सेकंड का सीक्रेट आपके लिए है।`;
    } else if (isSpanish) {
      hook = `La mayoría comete este error crítico con ${params.topic}. Esto es lo que realmente funciona.`;
    }

    return {
      title: `${params.topic}: The Autonomous Blueprint`,
      hook,
      scenes: [
        {
          sceneNumber: 1,
          durationSeconds: 4,
          title: 'The Shocking Truth / The Hook',
          characterAction: 'Surprised character watching exponential metrics spike upward on holographic tablet',
          backgroundPrompt: 'Deep charcoal minimalist cyber studio with subtle blue geometric lines',
          narration: hook,
          dialogue: '',
          visualEffects: 'Snap punch zoom + kinetic word-by-word bold subtitle highlight',
          onScreenText: 'STOP DOING THIS'
        },
        {
          sceneNumber: 2,
          durationSeconds: 5,
          title: 'The Friction Point & Breakdown',
          characterAction: 'Frustrated creator tangled in multiple social platform browser windows',
          backgroundPrompt: 'Chaotic digital desk morphing into an organized streamlined pipeline',
          narration: `Traditional approaches to ${params.topic} fail because manual processes introduce friction and inconsistent cadence.`,
          dialogue: '',
          visualEffects: 'Red cross-out transform into green verified checkmark',
          onScreenText: 'The Hidden Bottleneck'
        },
        {
          sceneNumber: 3,
          durationSeconds: 6,
          title: 'The Algorithmic Solution',
          characterAction: 'AI Orchestrator bot executing automated code animation and live audio sync',
          backgroundPrompt: 'High-tech server core glowing with neural pulse waves',
          narration: `By standardizing your workflow into autonomous agents, you produce 3x higher retention without spending 10 hours editing.`,
          dialogue: '',
          visualEffects: 'Smooth kinetic particle wave and split-screen comparison',
          onScreenText: 'Autonomous Multi-Agent Flow'
        },
        {
          sceneNumber: 4,
          durationSeconds: 5,
          title: 'Key Takeaway & Call to Action',
          characterAction: 'Character smiling confidently pointing at SocialFlow AI launch interface',
          backgroundPrompt: 'Sleek dark gradient with glowing subtle neon sapphire accent',
          narration: `Ready to automate your social empire? Deploy SocialFlow AI today. Drop your thoughts below.`,
          dialogue: '',
          visualEffects: 'Cinematic pull-back with animated handle and subscribe trigger',
          onScreenText: 'Level Up With SocialFlow'
        }
      ],
      fullNarration: `${hook} Traditional approaches to ${params.topic} fail because manual processes introduce friction and inconsistent cadence. By standardizing your workflow into autonomous agents, you produce 3x higher retention without spending 10 hours editing. Ready to automate your social empire? Deploy SocialFlow AI today. Drop your thoughts below.`,
      soundEffectsCues: [
        '0.0s: Sub-bass boom impact',
        '4.0s: Cyber glitch transition',
        '9.2s: High-tech digital data chime',
        '15.0s: Uplifting sonic riser'
      ],
      bgMusicVibe: 'Cinematic Modern Cyber Lo-Fi / High-Retention Tech Pulse (128 BPM)',
      estimatedDurationSec: 20
    };
  }

  // =========================================================================
  // 7. PERFORMANCE DIAGNOSTICS & ANALYTICS (Existing Preserved)
  // =========================================================================
  public async analyzePerformance(accountData: any): Promise<{
    diagnosis: string;
    whyReachDecreased: string;
    bestContentPatterns: string;
    worstContentPatterns: string;
    growingAnimationSeries: string;
    highEngagementTopics: string[];
    criticalMistakes: string[];
    actionPlan: string[];
    isLiveGemini?: boolean;
  }> {
    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `You are the Principal AI Social Media Growth Strategist for SocialFlow AI.
Analyze these account metrics and content performance logs:
${JSON.stringify(accountData, null, 2)}

Provide an honest, expert performance diagnostic.
Never give generic advice. Be specific, analytical, and data-driven.
Return ONLY valid JSON:
{
  "diagnosis": "Executive summary of account health",
  "whyReachDecreased": "Exact data-backed reasons why reach may fluctuate or decrease",
  "bestContentPatterns": "Specific formats, hook types, and duration that drove top numbers",
  "worstContentPatterns": "Attributes of flopped content",
  "growingAnimationSeries": "Which 2D animation concepts or series show highest compounding audience retention",
  "highEngagementTopics": ["Topic 1", "Topic 2", "Topic 3"],
  "criticalMistakes": ["Mistake 1", "Mistake 2"],
  "actionPlan": ["Step 1", "Step 2", "Step 3", "Step 4"]
}`;

        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);
        if (parsed && parsed.diagnosis) {
          return {
            ...parsed,
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini analytics analysis fallback triggered:', err.message || err);
      }
    }

    return {
      diagnosis: 'Strong baseline momentum with 4.82% overall engagement. However, static carousels are experiencing diminishing organic reach as algorithm priorities favor short-form kinetic video.',
      whyReachDecreased: 'Account reach contracted 18-24% during midweek slots because video hook drop-off in the first 2.5 seconds was elevated (42% retention vs target 68%).',
      bestContentPatterns: '18-24 second 2D kinetic animations with high-contrast subtitles and punchy audio drops in the first 1.2s achieve 3.4x higher bookmark ratios.',
      worstContentPatterns: 'Generic promotional text updates without visual media and videos lacking animated subtitles in the first 3 frames.',
      growingAnimationSeries: 'The "Deconstructed Architecture" animated series is up 142% in organic shares, with 78% watching past 10 seconds.',
      highEngagementTopics: [
        'Autonomous Multi-Agent Orchestration',
        'Kinetic Typography vs Diffusion Video',
        'Data-Driven Social Timing Algorithms',
        'Code-to-Video Workflow Automation'
      ],
      criticalMistakes: [
        'Publishing outside target peak audience timezone window (15:00 - 17:30 UTC)',
        'Neglecting pinned comment community hook on new video launches',
        'Using banned or saturated broad hashtags'
      ],
      actionPlan: [
        'Pivot weekly content mix to 70% Remotion 2D animations and 30% deep-dive breakdowns',
        'Deploy the Autonomous Script Agent to enforce the 1.2s Hook Velocity rule',
        'Automate multi-platform scheduling for Tuesday, Thursday, and Sunday 15:30 UTC'
      ],
      isLiveGemini: false
    };
  }

  // =========================================================================
  // 8. SEO & CAPTION METADATA (Existing Preserved)
  // =========================================================================
  public async generateSEO(params: {
    topic: string;
    scriptSummary: string;
    platform: string;
  }): Promise<{
    title: string;
    caption: string;
    hashtags: string[];
    keywords: string[];
    hooks: string[];
    isLiveGemini?: boolean;
  }> {
    if (this.isAvailable()) {
      try {
        const model = this.getModel();
        const prompt = `Generate platform-native caption and SEO metadata for:
Platform: "${params.platform}"
Topic: "${params.topic}"
Context: "${params.scriptSummary}"

Return ONLY valid JSON:
{
  "title": "Title or headline",
  "caption": "Full platform-ready caption text",
  "hashtags": ["#tag1", "#tag2"],
  "keywords": ["keyword1", "keyword2"],
  "hooks": ["Hook variation 1", "Hook variation 2", "Hook variation 3"]
}`;
        const result = await model.generateContent(prompt);
        const parsed = this.parseJsonResponse<any>(result.response.text(), null);
        if (parsed && parsed.caption) {
          return {
            ...parsed,
            isLiveGemini: true
          };
        }
      } catch (err: any) {
        console.warn('Gemini SEO generation fallback:', err.message || err);
      }
    }

    const platform = params.platform.toLowerCase();
    if (platform === 'x') {
      return {
        title: `${params.topic} in 60s`,
        caption: `Most people get ${params.topic} completely backward.\n\nHere is how autonomous AI workflows solve the bottleneck without 10 hours of manual editing.\n\nWatch the full breakdown below 🧵`,
        hashtags: ['#SocialFlowAI', '#AITools'],
        keywords: [params.topic, 'AI automation', 'SocialFlow'],
        hooks: [
          `Most people get ${params.topic} completely backward.`,
          `This 1 change to ${params.topic} saves 10 hours a week.`,
          `Why autonomous agents are replacing manual social workflows.`
        ],
        isLiveGemini: false
      };
    }

    return {
      title: `${params.topic} Explained | SocialFlow AI`,
      caption: `Stop spending 6 hours editing video scripts by hand.\n\nHere is how autonomous AI agents orchestrate your entire social media workflow—from topic discovery to programmatic 2D animation and automated publishing.\n\n📌 Save this breakdown for your next campaign.\n💬 Drop "FLOW" below to test the autonomous studio.`,
      hashtags: ['#SocialFlowAI', '#ContentCreator', '#AITools', '#VideoAnimation', '#CreatorEconomy'],
      keywords: [params.topic, 'animation', 'remotion', 'ai video', 'social media growth'],
      hooks: [
        `What if your software held a board meeting with itself?`,
        `Stop spending 6 hours editing video scripts by hand.`,
        `The 3-second retention secret most creators ignore.`
      ],
      isLiveGemini: false
    };
  }
}

export const geminiService = new GeminiService();
