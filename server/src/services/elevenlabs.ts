import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../config/index.js';

class ElevenLabsService {
  public isAvailable(): boolean {
    return Boolean(config.elevenLabsApiKey && config.elevenLabsApiKey.length > 10);
  }

  public async generateSpeech(text: string, voiceId: string = '21m00Tcm4TlvDq8ikWAM'): Promise<{
    audioUrl: string;
    durationEstimateSec: number;
    isRealVoice: boolean;
  }> {
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const durationEstimateSec = Math.max(3, Math.ceil(wordCount / 2.5)); // ~150 words per minute

    if (this.isAvailable()) {
      try {
        const response = await axios.post(
          `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
          {
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75
            }
          },
          {
            headers: {
              'xi-api-key': config.elevenLabsApiKey,
              'Content-Type': 'application/json',
              Accept: 'audio/mpeg'
            },
            responseType: 'arraybuffer',
            timeout: 20000
          }
        );

        const uploadsDir = path.resolve(process.cwd(), 'public/uploads/audio');
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }

        const fileName = `voice_${Date.now()}_${uuidv4().slice(0, 6)}.mp3`;
        const filePath = path.join(uploadsDir, fileName);
        fs.writeFileSync(filePath, Buffer.from(response.data));

        return {
          audioUrl: `/uploads/audio/${fileName}`,
          durationEstimateSec,
          isRealVoice: true
        };
      } catch (err: any) {
        console.warn('ElevenLabs API request failed, using studio voice stream fallback:', err.message);
      }
    }

    // High quality royalty-free studio narration audio fallback
    return {
      audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-future-112318.mp3',
      durationEstimateSec,
      isRealVoice: false
    };
  }
}

export const elevenLabsService = new ElevenLabsService();

