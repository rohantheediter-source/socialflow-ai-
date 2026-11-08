import React, { useState } from 'react';
import {
  Scissors,
  Sparkles,
  Download,
  Volume2,
  Sliders,
  Maximize2,
  CheckCircle2,
  Layers,
  Smartphone,
  Monitor,
  Square,
  RefreshCw
} from 'lucide-react';
import { ApiClient } from '../api/client';

export const VideoEditorPage: React.FC = () => {
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [removePauses, setRemovePauses] = useState(true);
  const [addSubtitles, setAddSubtitles] = useState(true);
  const [bgMusicVolume, setBgMusicVolume] = useState(0.2);
  const [exportQuality, setExportQuality] = useState<'standard' | 'high' | 'ultra'>('high');
  const [isProcessing, setIsProcessing] = useState(false);
  const [exportResult, setExportResult] = useState<any>(null);

  const handleProcessVideo = async () => {
    try {
      setIsProcessing(true);
      const res = await ApiClient.processVideo({
        videoPath: 'input_composition.mp4',
        aspectRatio,
        removePauses,
        addSubtitles,
        bgMusicVolume,
        exportQuality
      });
      setExportResult(res.export);
    } catch (err: any) {
      alert(err.message || 'Video processing failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">AI Video Editor (FFmpeg Engine)</h2>
        <p className="text-xs text-sf-muted mt-0.5">
          Automated scene arrangement, algorithmic pause trimming, audio normalization, and multi-platform aspect ratio reframing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Video Preview & Format Selection */}
        <div className="lg:col-span-7 bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-sf-border pb-3">
            <span className="text-xs font-semibold text-white">Video Canvas & Framing</span>

            {/* Ratio Selector */}
            <div className="flex items-center gap-1 bg-sf-bg border border-sf-border p-1 rounded-md">
              <button
                onClick={() => setAspectRatio('9:16')}
                className={`p-1 rounded text-xs flex items-center gap-1 ${
                  aspectRatio === '9:16' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="text-[10px]">9:16 Shorts/Reels</span>
              </button>
              <button
                onClick={() => setAspectRatio('16:9')}
                className={`p-1 rounded text-xs flex items-center gap-1 ${
                  aspectRatio === '16:9' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="text-[10px]">16:9 YouTube</span>
              </button>
              <button
                onClick={() => setAspectRatio('1:1')}
                className={`p-1 rounded text-xs flex items-center gap-1 ${
                  aspectRatio === '1:1' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
                }`}
              >
                <Square className="w-3.5 h-3.5" />
                <span className="text-[10px]">1:1 Feed</span>
              </button>
            </div>
          </div>

          {/* Video Placeholder Simulation */}
          <div className="flex items-center justify-center p-6 bg-black/40 rounded-lg border border-sf-border">
            <div
              className={`relative bg-[#07090D] border border-sf-border rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 transition-all ${
                aspectRatio === '16:9'
                  ? 'w-full max-w-[500px] aspect-video'
                  : aspectRatio === '1:1'
                  ? 'w-full max-w-[340px] aspect-square'
                  : 'w-full max-w-[240px] aspect-[9/16]'
              }`}
            >
              <div className="text-center space-y-2">
                <Scissors className="w-8 h-8 text-blue-400 mx-auto" />
                <span className="text-xs font-bold text-white block">FFmpeg Target: {aspectRatio}</span>
                <span className="text-[10px] text-sf-dim font-mono block">
                  {aspectRatio === '16:9' ? '1920 × 1080 (Landscape)' : aspectRatio === '1:1' ? '1080 × 1080 (Square)' : '1080 × 1920 (Vertical)'}
                </span>
                {addSubtitles && (
                  <span className="text-[10px] bg-black/70 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 font-medium">
                    Burn-in Subtitles Enabled
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Export Result Details if processed */}
          {exportResult && (
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-white space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>FFmpeg Export Completed Successfully</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sf-muted font-mono text-[11px]">
                <div>Resolution: {exportResult.resolution}</div>
                <div>Format: MP4 (H.264 / AAC)</div>
                <div>Aspect Ratio: {exportResult.aspectRatio}</div>
                <div>Duration: ~{exportResult.durationSeconds}s</div>
              </div>
              <div className="pt-2 flex justify-end">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert('Video export ready for publishing.'); }}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Processed MP4</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right: AI Editing Controls */}
        <div className="lg:col-span-5 bg-sf-surface border border-sf-border rounded-lg p-5 space-y-5">
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-blue-400" />
            <span>Automated AI Editing Rules</span>
          </h3>

          {/* Toggle 1: Pause Trimming */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-sf-subtle border border-sf-border text-xs">
            <div>
              <span className="font-semibold text-white block">Auto-Trim Silence & Dead Air</span>
              <span className="text-[11px] text-sf-dim">Removes gaps greater than 0.35s to maximize retention.</span>
            </div>
            <input
              type="checkbox"
              checked={removePauses}
              onChange={(e) => setRemovePauses(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 accent-blue-600"
            />
          </div>

          {/* Toggle 2: Subtitles */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-sf-subtle border border-sf-border text-xs">
            <div>
              <span className="font-semibold text-white block">Burn-in Kinetic Subtitles</span>
              <span className="text-[11px] text-sf-dim">High-contrast bold subtitles with active word highlights.</span>
            </div>
            <input
              type="checkbox"
              checked={addSubtitles}
              onChange={(e) => setAddSubtitles(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 accent-blue-600"
            />
          </div>

          {/* Audio Normalizer Slider */}
          <div className="space-y-1.5 p-3 rounded-lg bg-sf-subtle border border-sf-border text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                Background Music Ducking Volume
              </span>
              <span className="font-mono text-sf-dim">{Math.round(bgMusicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={bgMusicVolume}
              onChange={(e) => setBgMusicVolume(parseFloat(e.target.value))}
              className="w-full accent-blue-500"
            />
            <span className="text-[10px] text-sf-dim block">Automatically ducks volume when speech is active.</span>
          </div>

          {/* Export Quality */}
          <div>
            <label className="block text-xs font-medium text-sf-muted mb-1">Export Quality Preset</label>
            <div className="grid grid-cols-3 gap-2">
              {(['standard', 'high', 'ultra'] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setExportQuality(q)}
                  className={`p-2 rounded text-xs border text-center capitalize ${
                    exportQuality === q
                      ? 'bg-sf-subtle border-blue-500 text-white font-semibold'
                      : 'border-sf-border text-sf-muted hover:bg-sf-hover'
                  }`}
                >
                  {q === 'ultra' ? '4K Ultra' : q === 'high' ? '1080p 60fps' : '720p Fast'}
                </button>
              ))}
            </div>
          </div>

          {/* Action Trigger */}
          <div className="pt-2 border-t border-sf-border">
            <button
              onClick={handleProcessVideo}
              disabled={isProcessing}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/20"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Processing via FFmpeg Pipeline...' : 'Run Automated Video Edit & Export'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

