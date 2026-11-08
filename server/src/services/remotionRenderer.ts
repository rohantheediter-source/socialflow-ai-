import { v4 as uuidv4 } from 'uuid';
import { AnimationProject, SceneDescription } from '../database/types.js';

export interface RemotionCompositionProps {
  id: string;
  title: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  scenes: SceneDescription[];
  theme: {
    primaryColor: string;
    bgColor: string;
    textColor: string;
    accentColor: string;
    characterStyle: string;
  };
  audioTrackUrl?: string;
}

class RemotionRenderer {
  public createComposition(params: {
    title: string;
    aspectRatio?: '9:16' | '16:9' | '1:1';
    scenes: SceneDescription[];
    theme?: any;
    audioTrackUrl?: string;
  }): RemotionCompositionProps {
    const aspectRatio = params.aspectRatio || '9:16';
    const fps = 30;

    // Calculate total duration in frames
    const totalSeconds = params.scenes.reduce((acc, s) => acc + (s.durationSeconds || 4), 0);
    const durationInFrames = Math.max(90, totalSeconds * fps);

    let width = 1080;
    let height = 1920;
    if (aspectRatio === '16:9') {
      width = 1920;
      height = 1080;
    } else if (aspectRatio === '1:1') {
      width = 1080;
      height = 1080;
    }

    return {
      id: `comp-${uuidv4().slice(0, 8)}`,
      title: params.title,
      aspectRatio,
      fps,
      durationInFrames,
      width,
      height,
      scenes: params.scenes,
      theme: {
        primaryColor: params.theme?.primaryColor || '#3B82F6',
        bgColor: params.theme?.bgColor || '#090A0E',
        textColor: '#FFFFFF',
        accentColor: '#10B981',
        characterStyle: params.theme?.characterStyle || '2D Vector Minimalist'
      },
      audioTrackUrl: params.audioTrackUrl || 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-future-112318.mp3'
    };
  }
}

export const remotionRenderer = new RemotionRenderer();

