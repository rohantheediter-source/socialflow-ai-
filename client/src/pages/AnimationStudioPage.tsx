import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Music,
  Scissors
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
  const [, setIsRendering] = useState(false);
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
          <h2 className="text-2xl font-bold tracking-tight text-white">AI Animation Studio (Remotion)</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Programmatic 2D vector animation engine. Code-rendered kinetic typography, character motions, and neural speech.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectPage('editor')}
            className="px-4 py-2 bg-[#101827] hover:bg-[#151F30] text-white border border-[#1F2E47] rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Scissors className="w-4 h-4 text-highlight-cyan" />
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
          <div className="glass-card rounded-2xl p-5 border border-[#1F2E47]">
            <span className="text-xs font-bold text-secondary-slate uppercase tracking-wider block mb-3">
              Composed Scene Sequence ({currentScenes.length} Scenes)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {currentScenes.map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#101827]/80 border border-[#1F2E47] text-xs space-y-1.5 hover:border-primary-blue/40 transition-colors">
                  <div className="flex items-center justify-between text-secondary-slate">
                    <span className="font-bold text-white">Scene {idx + 1}</span>
                    <span className="font-mono text-[10px] text-highlight-cyan">{s.durationSeconds || 4}s</span>
                  </div>
                  <p className="text-highlight-cyan font-mono text-[11px] font-semibold truncate">{s.onScreenText}</p>
                  <p className="text-secondary-slate text-[11px] line-clamp-2 leading-relaxed">"{s.narration}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Animation & Voice Controls */}
        <div className="lg:col-span-4 space-y-4">
          {/* Engine Parameters */}
          <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-highlight-cyan" />
              <span>Animation Engine Settings</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Character & Vector Art Style</label>
              <select
                value={characterStyle}
                onChange={(e) => setCharacterStyle(e.target.value)}
                className="input-field text-xs"
              >
                <option value="2D Minimalist Tech Vector" className="bg-[#101827]">2D Minimalist Tech Vector (Recommended)</option>
                <option value="Isometric Cybernetic" className="bg-[#101827]">Isometric Cybernetic</option>
                <option value="Kinetic Bold Typography" className="bg-[#101827]">Kinetic Bold Typography Only</option>
                <option value="Blueprint Architectural" className="bg-[#101827]">Blueprint Architectural Wireframe</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Neural Voice Model (ElevenLabs)</label>
              <select
                value={voiceVoiceover}
                onChange={(e) => setVoiceVoiceover(e.target.value)}
                className="input-field text-xs"
              >
                <option value="Neural Adam (Deep & Cinematic)" className="bg-[#101827]">Neural Adam (Deep & Cinematic)</option>
                <option value="Neural Rachel (Clear & Authoritative)" className="bg-[#101827]">Neural Rachel (Clear & Authoritative)</option>
                <option value="Neural Antoni (Energetic Tech Hook)" className="bg-[#101827]">Neural Antoni (Energetic Tech Hook)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Background Music Track</label>
              <div className="p-3 rounded-xl bg-[#101827] border border-[#1F2E47] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <Music className="w-4 h-4 text-accent-purple" />
                  <div>
                    <span className="font-semibold text-white block">Cyber Pulse 128 BPM</span>
                    <span className="text-[10px] text-secondary-slate font-mono">Royalty-Free Commercial License</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-highlight-cyan bg-highlight-cyan/10 px-2 py-0.5 rounded border border-highlight-cyan/20 font-semibold">Active</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#1F2E47] space-y-2">
              <button
                onClick={() => onSelectPage('thumbnail')}
                className="w-full py-2.5 bg-[#101827] hover:bg-[#151F30] text-white border border-[#1F2E47] rounded-xl text-xs font-semibold transition-colors"
              >
                Generate Matching Thumbnail
              </button>
              <button
                onClick={() => onSelectPage('calendar')}
                className="w-full btn-primary text-xs py-2.5"
              >
                Schedule This Animation for Broadcast
              </button>
            </div>
          </div>

          {/* Project History */}
          <div className="glass-card rounded-2xl p-5 border border-[#1F2E47] space-y-2">
            <span className="text-xs font-bold text-secondary-slate uppercase tracking-wider block mb-2">
              Animation Renders ({animations.length})
            </span>
            {animations.map((a) => (
              <button
                key={a.id}
                onClick={() => {
                  setActiveAnimation(a);
                  setAspectRatio(a.aspectRatio);
                }}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                  activeAnimation?.id === a.id
                    ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-bold shadow-sm'
                    : 'border-[#1F2E47] bg-[#101827]/40 text-secondary-slate hover:bg-[#101827] hover:text-white'
                }`}
              >
                <p className="truncate font-semibold">{a.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-secondary-slate font-mono">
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
