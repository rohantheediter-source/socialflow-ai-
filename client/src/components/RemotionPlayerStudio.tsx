import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Smartphone, Monitor, Square } from 'lucide-react';
import { SceneDescription } from '../types';

interface RemotionPlayerStudioProps {
  title: string;
  scenes: SceneDescription[];
  aspectRatio?: '9:16' | '16:9' | '1:1';
  onAspectRatioChange?: (ratio: '9:16' | '16:9' | '1:1') => void;
  audioTrackUrl?: string;
  primaryColor?: string;
}

export const RemotionPlayerStudio: React.FC<RemotionPlayerStudioProps> = ({
  title,
  scenes,
  aspectRatio = '9:16',
  onAspectRatioChange,
  audioTrackUrl,
  primaryColor = '#00F59B'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const fps = 30;

  const totalDurationSec = scenes.reduce((acc, s) => acc + (s.durationSeconds || 4), 0) || 16;
  const totalFrames = totalDurationSec * fps;

  const sceneBoundaries = scenes.reduce<number[]>((acc, s, idx) => {
    const prev = idx === 0 ? 0 : acc[idx - 1];
    acc.push(prev + (s.durationSeconds || 4) * fps);
    return acc;
  }, []);

  useEffect(() => {
    let activeIdx = 0;
    for (let i = 0; i < sceneBoundaries.length; i++) {
      if (currentFrame < sceneBoundaries[i]) {
        activeIdx = i;
        break;
      }
    }
    setCurrentSceneIndex(activeIdx);
  }, [currentFrame, sceneBoundaries]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentFrame((prev) => {
          if (prev >= totalFrames - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / fps);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalFrames, fps]);

  const activeScene = scenes[currentSceneIndex] || scenes[0] || {
    sceneNumber: 1,
    title: 'Autonomous Swarm',
    narration: 'Single prompts break down on complex tasks.',
    characterAction: 'AI bot analyzing data streams',
    onScreenText: 'REPLACE SINGLE PROMPTS'
  };

  const progressPercent = (currentFrame / totalFrames) * 100;
  const currentSec = (currentFrame / fps).toFixed(1);

  const getAspectClasses = () => {
    switch (aspectRatio) {
      case '16:9':
        return 'w-full max-w-[580px] aspect-video';
      case '1:1':
        return 'w-full max-w-[360px] aspect-square';
      case '9:16':
      default:
        return 'w-full max-w-[260px] aspect-[9/16]';
    }
  };

  return (
    <div className="flex flex-col items-center bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-5 shadow-[4px_4px_0px_#00F59B]">
      {/* Top Header Controls */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b-2 border-[#1E293B] pb-3">
        <div>
          <span className="text-[10px] font-black text-black bg-[#00F59B] px-2 py-0.5 rounded border border-black uppercase shadow-[1px_1px_0px_#FFF]">
            2D Video Canvas • 60 FPS
          </span>
          <h4 className="text-sm font-black text-white mt-1">{title}</h4>
        </div>

        {/* Aspect Ratio Switcher */}
        {onAspectRatioChange && (
          <div className="flex items-center gap-1.5 bg-[#0B1120] border-2 border-[#1E293B] p-1 rounded-xl">
            <button
              onClick={() => onAspectRatioChange('9:16')}
              className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                aspectRatio === '9:16'
                  ? 'bg-[#00F59B] text-black border border-black shadow-[1px_1px_0px_#FFF]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Phone (Shorts/Reels/TikTok)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Phone</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('16:9')}
              className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                aspectRatio === '16:9'
                  ? 'bg-[#00F59B] text-black border border-black shadow-[1px_1px_0px_#FFF]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="YouTube Landscape"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>YouTube</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('1:1')}
              className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                aspectRatio === '1:1'
                  ? 'bg-[#00F59B] text-black border border-black shadow-[1px_1px_0px_#FFF]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Square Feed"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Square</span>
            </button>
          </div>
        )}
      </div>

      {/* Programmatic Remotion Canvas Container */}
      <div className={`relative bg-[#050810] rounded-2xl overflow-hidden border-2 border-[#1E293B] shadow-[6px_6px_0px_#000] flex flex-col justify-between ${getAspectClasses()}`}>
        {/* Dynamic Glow Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-[#070D18] to-black pointer-events-none"></div>

        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #00F59B 1px, transparent 1px), linear-gradient(to bottom, #00F59B 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        ></div>

        {/* Canvas Header / Watermark */}
        <div className="relative z-10 p-3 flex items-center justify-between text-[11px] text-slate-400 font-black">
          <span className="flex items-center gap-1.5 bg-black/60 px-2 py-0.5 rounded border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#00F59B] animate-pulse"></span>
            SCENE {currentSceneIndex + 1}/{scenes.length || 4}
          </span>
          <span className="text-[10px] font-mono text-[#00F59B]">REMOTION AI</span>
        </div>

        {/* Dynamic 2D Animation Stage */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 text-center">
          {/* Animated 2D Character / Bot */}
          <div className="relative mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00F59B] to-[#38BDF8] border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#FFFFFF] animate-bounce duration-1000">
              <Sparkles className="w-8 h-8 text-black fill-black" />
            </div>
            <div className="absolute -inset-1.5 rounded-2xl bg-[#00F59B]/20 blur-sm pointer-events-none"></div>
          </div>

          {/* Kinetic On-Screen Headline */}
          <div className="mb-3 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border-2 border-[#00F59B] shadow-[2px_2px_0px_#00F59B]">
            <span className="text-xs font-black tracking-wider text-[#00F59B] uppercase font-mono">
              {activeScene.onScreenText || 'AUTONOMOUS SOCIALFLOW'}
            </span>
          </div>

          {/* Spoken Narration Subtitle Box */}
          <div className="max-w-[88%] bg-[#0B1120]/95 backdrop-blur-md border-2 border-white/20 rounded-xl p-3 shadow-xl">
            <p className="text-xs text-white font-bold leading-relaxed">
              "{activeScene.narration}"
            </p>
          </div>
        </div>

        {/* Audio Waveform Simulation Bar */}
        <div className="relative z-10 px-4 py-2 bg-black/60 backdrop-blur-sm border-t-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[20, 60, 40, 90, 50, 75, 45, 95, 30, 80, 55, 70].map((val, i) => (
              <span
                key={i}
                className="w-1 bg-[#00F59B] rounded-full transition-all duration-150"
                style={{
                  height: isPlaying ? `${Math.max(4, Math.sin(currentFrame / 4 + i) * val * 0.25)}px` : '4px'
                }}
              ></span>
            ))}
          </div>
          <span className="text-[10px] font-mono text-slate-300 font-bold">
            {currentSec}s / {totalDurationSec}s
          </span>
        </div>
      </div>

      {/* Scrubber & Timeline Controls */}
      <div className="w-full mt-4 space-y-2.5">
        {/* Progress Bar */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickRatio = (e.clientX - rect.left) / rect.width;
            setCurrentFrame(Math.floor(clickRatio * totalFrames));
          }}
          className="h-2 bg-[#0B1120] rounded-full cursor-pointer relative overflow-hidden border-2 border-[#1E293B]"
        >
          <div
            className="h-full bg-[#00F59B] rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Playback Button Bar */}
        <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3.5 py-1.5 rounded-lg bg-[#00F59B] text-black font-black flex items-center gap-1.5 border border-black shadow-[2px_2px_0px_#FFF] hover:translate-x-[-1px] active:translate-x-[1px] transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={() => { setIsPlaying(false); setCurrentFrame(0); }}
              className="p-1.5 rounded-lg bg-[#141E34] hover:bg-[#1E293B] text-slate-300 hover:text-white border border-[#1E293B] transition-all"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Scene Dots */}
          <div className="flex items-center gap-2">
            {scenes.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const targetStart = idx === 0 ? 0 : sceneBoundaries[idx - 1];
                  setCurrentFrame(targetStart);
                }}
                className={`h-2.5 rounded-full transition-all border border-black ${
                  currentSceneIndex === idx ? 'bg-[#00F59B] w-6' : 'bg-slate-700 w-2.5 hover:bg-slate-500'
                }`}
                title={`Jump to Scene ${idx + 1}`}
              ></button>
            ))}
          </div>

          {/* Mute Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 rounded-lg bg-[#141E34] text-slate-300 hover:text-white border border-[#1E293B] transition-all"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
