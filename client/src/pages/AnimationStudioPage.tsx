import React, { useState, useEffect } from 'react';
import {
  Film,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  Music,
  Mic,
  Scissors,
  Download,
  Share2,
  CheckCircle2
} from 'lucide-react';
import { RemotionPlayerStudio } from '../components/RemotionPlayerStudio';
import { ApiClient } from '../api/client';
import { AnimationProject, StoryScript } from '../types';
import { PageId } from '../components/Sidebar';

interface AnimationStudioPageProps {
  onSelectPage: (page: PageId) => void;
  incomingScript?: StoryScript | null;
}

export const AnimationStudioPage: React.FC<AnimationStudioPageProps> = ({
  onSelectPage,
  incomingScript
}) => {
  const [animations, setAnimations] = useState<AnimationProject[]>([]);
  const [activeAnimation, setActiveAnimation] = useState<AnimationProject | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [isRendering, setIsRendering] = useState(false);
  const [characterStyle, setCharacterStyle] = useState('2D Minimalist Tech Vector');
  const [voiceVoiceover, setVoiceVoiceover] = useState('Neural Adam (Deep & Cinematic)');

  useEffect(() => {
    loadAnimations();
  }, []);

  useEffect(() => {
    if (incomingScript) {
      handleCreateFromScript(incomingScript);
    }
  }, [incomingScript]);

  const loadAnimations = async () => {
    try {
      const data = await ApiClient.getAnimations();
      setAnimations(data.animations || []);
      if (data.animations && data.animations.length > 0) {
        setActiveAnimation(data.animations[0]);
        setAspectRatio(data.animations[0].aspectRatio || '9:16');
      }
    } catch (err) {
      console.error('Failed to load animations:', err);
    }
  };

  const handleCreateFromScript = async (script: StoryScript) => {
    try {
      setIsRendering(true);
      const res = await ApiClient.createAnimation({
        title: script.title,
        scriptId: script.id,
        scenes: script.scenes,
        aspectRatio
      });
      setAnimations((prev) => [res.animation, ...prev]);
      setActiveAnimation(res.animation);
    } catch (err: any) {
      alert(err.message || 'Animation compilation failed');
    } finally {
      setIsRendering(false);
    }
  };

  const defaultScenes = [
    {
      sceneNumber: 1,
      durationSeconds: 4,
      title: 'The Algorithmic Trap',
      characterAction: 'Frustrated character surrounded by red alert notifications',
      backgroundPrompt: 'Cyber office with scrolling numbers',
      narration: 'Most people spend 6 hours editing reels that get 400 views.',
      visualEffects: 'Glitch zoom + red alert flash',
      onScreenText: 'STOP WASTING 6 HOURS'
    },
    {
      sceneNumber: 2,
      durationSeconds: 5,
      title: 'The Swarm Solution',
      characterAction: 'Autonomous AI Orchestrator conductor bot launching satellites',
      backgroundPrompt: 'Deep blue neural grid with data conduits',
      narration: 'SocialFlow AI assigns 10 specialized agents to research, script, animate, and publish.',
      visualEffects: 'Kinetic particle wave',
      onScreenText: 'THE 10-AGENT SWARM'
    },
    {
      sceneNumber: 3,
      durationSeconds: 5,
      title: 'Deterministic Code Animation',
      characterAction: 'Remotion React components rendering at 60 frames per second',
      backgroundPrompt: 'High tech code editor canvas',
      narration: 'No blurry diffusion artifacts. Crisp vector geometry rendered programmatically.',
      visualEffects: 'Split screen comparison',
      onScreenText: 'CRISP 60 FPS MOTION'
    },
    {
      sceneNumber: 4,
      durationSeconds: 4,
      title: 'Call to Action',
      characterAction: 'SocialFlow AI rocket takeoff with metrics dashboard',
      backgroundPrompt: 'Deep charcoal minimalist glow',
      narration: 'Put your social channels on autonomous pilot today. Link in bio.',
      visualEffects: 'Smooth cinematic pull back',
      onScreenText: 'START SOCIALFLOW AI'
    }
  ];

  const currentScenes = activeAnimation?.scenes || defaultScenes;
  const currentTitle = activeAnimation?.title || 'Autonomous Swarm Explained (Remotion Composition)';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">AI Animation Studio (Remotion)</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Programmatic 2D vector animation engine. Code-rendered kinetic typography, character motions, and neural speech.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectPage('editor')}
            className="px-3.5 py-2 bg-sf-subtle hover:bg-sf-hover text-white border border-sf-border rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Scissors className="w-3.5 h-3.5 text-blue-400" />
            <span>Open Video Editor</span>
          </button>
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Center: Remotion Player Stage */}
        <div className="lg:col-span-8 space-y-4">
          <RemotionPlayerStudio
            title={currentTitle}
            scenes={currentScenes}
            aspectRatio={aspectRatio}
            onAspectRatioChange={(ratio) => setAspectRatio(ratio)}
            audioTrackUrl={activeAnimation?.audioTrackUrl}
          />

          {/* Scene Breakdown Strip */}
          <div className="bg-sf-surface border border-sf-border rounded-lg p-4">
            <span className="text-xs font-semibold text-sf-muted uppercase tracking-wider block mb-3">
              Composed Scene Sequence ({currentScenes.length} Scenes)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
              {currentScenes.map((s, idx) => (
                <div key={idx} className="p-2.5 rounded bg-sf-subtle border border-sf-border text-xs space-y-1">
                  <div className="flex items-center justify-between text-sf-dim">
                    <span className="font-semibold text-white">Scene {idx + 1}</span>
                    <span className="font-mono text-[10px]">{s.durationSeconds || 4}s</span>
                  </div>
                  <p className="text-blue-400 font-mono text-[11px] font-semibold truncate">{s.onScreenText}</p>
                  <p className="text-sf-muted text-[11px] line-clamp-2">"{s.narration}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Animation & Voice Controls */}
        <div className="lg:col-span-4 space-y-4">
          {/* Engine Parameters */}
          <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Animation Engine Settings</span>
            </h3>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Character & Vector Art Style</label>
              <select
                value={characterStyle}
                onChange={(e) => setCharacterStyle(e.target.value)}
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="2D Minimalist Tech Vector">2D Minimalist Tech Vector (Recommended)</option>
                <option value="Isometric Cybernetic">Isometric Cybernetic</option>
                <option value="Kinetic Bold Typography">Kinetic Bold Typography Only</option>
                <option value="Blueprint Architectural">Blueprint Architectural Wireframe</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Neural Voice Model (ElevenLabs)</label>
              <select
                value={voiceVoiceover}
                onChange={(e) => setVoiceVoiceover(e.target.value)}
                className="w-full bg-sf-bg border border-sf-border rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Neural Adam (Deep & Cinematic)">Neural Adam (Deep & Cinematic)</option>
                <option value="Neural Rachel (Clear & Authoritative)">Neural Rachel (Clear & Authoritative)</option>
                <option value="Neural Antoni (Energetic Tech Hook)">Neural Antoni (Energetic Tech Hook)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Background Music Track</label>
              <div className="p-2.5 rounded bg-sf-subtle border border-sf-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-blue-400" />
                  <div>
                    <span className="font-semibold text-white block">Cyber Pulse 128 BPM</span>
                    <span className="text-[10px] text-sf-dim">Royalty-Free Commercial License</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">Active</span>
              </div>
            </div>

            <div className="pt-2 border-t border-sf-border space-y-2">
              <button
                onClick={() => onSelectPage('thumbnail')}
                className="w-full py-2 bg-sf-subtle hover:bg-sf-hover text-white border border-sf-border rounded text-xs font-medium transition-colors"
              >
                Generate Matching Thumbnail
              </button>
              <button
                onClick={() => onSelectPage('calendar')}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold transition-colors"
              >
                Schedule This Animation for Broadcast
              </button>
            </div>
          </div>

          {/* Project History */}
          <div className="bg-sf-surface border border-sf-border rounded-lg p-4 space-y-2">
            <span className="text-xs font-semibold text-sf-dim uppercase tracking-wider block mb-1">
              Animation Renders ({animations.length})
            </span>
            {animations.map((a) => (
              <button
                key={a.id}
                onClick={() => {
                  setActiveAnimation(a);
                  setAspectRatio(a.aspectRatio);
                }}
                className={`w-full text-left p-2.5 rounded border text-xs transition-colors ${
                  activeAnimation?.id === a.id
                    ? 'bg-sf-subtle border-blue-500/50 text-white font-semibold'
                    : 'border-sf-border text-sf-muted hover:bg-sf-hover/60 hover:text-white'
                }`}
              >
                <p className="truncate font-medium">{a.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-sf-dim font-mono">
                  <span>{a.aspectRatio}</span>
                  <span>•</span>
                  <span>{a.fps} FPS</span>
                  <span>•</span>
                  <span className="text-emerald-400">Ready</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

