import React, { useState, useEffect } from 'react';
import { Image, Sparkles, Download, Layers, Palette, RefreshCw } from 'lucide-react';
import { ThumbnailCanvas } from '../components/ThumbnailCanvas';
import { ApiClient } from '../api/client';
import { ThumbnailProject } from '../types';

export const ThumbnailStudioPage: React.FC = () => {
  const [thumbnails, setThumbnails] = useState<ThumbnailProject[]>([]);
  const [activeTitle, setActiveTitle] = useState('AUTONOMOUS AI SWARMS');
  const [activeSubtitle, setActiveSubtitle] = useState('How 1 Prompt Runs 5 Specialized Agents');
  const [brandColor, setBrandColor] = useState('#3B82F6');

  useEffect(() => {
    loadThumbnails();
  }, []);

  const loadThumbnails = async () => {
    try {
      const data = await ApiClient.getThumbnails();
      setThumbnails(data.thumbnails || []);
    } catch (err) {
      console.error('Failed to load thumbnails:', err);
    }
  };

  const handleGenerateVariations = async () => {
    try {
      const res = await ApiClient.generateThumbnail({
        title: activeTitle,
        subtitle: activeSubtitle,
        brandColor,
        layout: 'bold_centered'
      });
      setThumbnails((prev) => [res, ...prev]);
    } catch (err: any) {
      alert(err.message || 'Generation failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">AI Thumbnail Studio</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Design high-CTR, branded YouTube and social media thumbnails with custom typography, badges, and instant PNG export.
          </p>
        </div>

        <button
          onClick={handleGenerateVariations}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm self-start"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Save Thumbnail Preset</span>
        </button>
      </div>

      {/* Interactive Canvas Editor Component */}
      <ThumbnailCanvas
        initialTitle={activeTitle}
        initialSubtitle={activeSubtitle}
        brandColor={brandColor}
      />

      {/* Preset Variations Gallery */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>AI Generated Variations & Brand Palettes</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            {
              title: 'AUTONOMOUS AI SWARMS',
              subtitle: 'How 1 Prompt Runs 5 Agents',
              img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
              badge: 'CYBER MINIMAL'
            },
            {
              title: 'CRISP 60 FPS MOTION',
              subtitle: 'Why Code Video Beats Diffusion',
              img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
              badge: 'TECH BLUEPRINT'
            },
            {
              title: 'THE 1.2s HOOK SECRET',
              subtitle: 'Stop Losing 80% of Viewers',
              img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
              badge: 'HIGH CONTRAST'
            }
          ].map((preset, idx) => (
            <div
              key={idx}
              className="group relative rounded-lg overflow-hidden border border-sf-border bg-sf-subtle hover:border-blue-500/50 transition-colors"
            >
              <img
                src={preset.img}
                alt={preset.title}
                className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 flex flex-col justify-between">
                <span className="text-[9px] font-mono font-bold bg-blue-500 text-white px-2 py-0.5 rounded self-start">
                  {preset.badge}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">{preset.title}</h4>
                  <p className="text-[10px] text-sf-muted mt-0.5">{preset.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

