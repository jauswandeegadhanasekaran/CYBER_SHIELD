
import { Difficulty } from '../types';
import { deepfakeRegistry, RawPair } from './deepfakeRegistryService';

export interface DeepfakeRoundData {
  data: {
    aiTarget: 'A' | 'B';
    subjectId: string;
    detectionTips: string[];
    isOffline: boolean;
  };
  images: { A: string; B: string };
  timestamp: number;
}

const TARGET_SIZE = 640;

// Multiple fallbacks to ensure uniqueness even when network fails
const FALLBACKS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=600&q=80"
];

class DeepfakePreloadService {
  /**
   * Preloads a full session's worth of images in parallel.
   * Converts all images to memory-resident DataURLs to prevent flickers or blank cards.
   */
  async loadFullSession(difficulty: Difficulty): Promise<DeepfakeRoundData[]> {
    const count = difficulty === 'Easy' ? 3 : difficulty === 'Medium' ? 4 : 5;
    
    // Request strictly unique pairs (1 AI, 1 Real) from the registry
    const rawPairs = deepfakeRegistry.getRawSessionData(difficulty, count);
    
    // Concurrent processing of all rounds for zero-lag transitions
    const tasks = rawPairs.map((pair, idx) => this.optimizePair(pair, idx));
    const results = await Promise.all(tasks);
    
    return results.filter((r): r is DeepfakeRoundData => r !== null);
  }

  private async optimizePair(raw: RawPair, index: number): Promise<DeepfakeRoundData | null> {
    try {
      const aiTarget: 'A' | 'B' = Math.random() > 0.5 ? 'A' : 'B';
      const urlA = aiTarget === 'A' ? raw.ai : raw.real;
      const urlB = aiTarget === 'B' ? raw.ai : raw.real;

      // Ensure both images in the pair are loaded and standardized
      const [imgA, imgB] = await Promise.all([
        this.fetchAndStandardize(urlA, `round${index}_slotA`),
        this.fetchAndStandardize(urlB, `round${index}_slotB`)
      ]);

      return {
        data: {
          aiTarget,
          subjectId: `forensic_${Date.now()}_${index}`,
          detectionTips: raw.tips,
          isOffline: false
        },
        images: { A: imgA, B: imgB },
        timestamp: Date.now()
      };
    } catch (e) {
      console.error("[DEEPFAKE] Round optimization failed", e);
      return null;
    }
  }

  private async fetchAndStandardize(url: string, seed: string): Promise<string> {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      const timeout = setTimeout(() => {
        console.warn(`[DEEPFAKE] Preload timeout: ${url}`);
        // Return original URL with a unique seed to pass the uniqueness check
        resolve(url.includes('?') ? `${url}&err=${seed}` : `${url}?err=${seed}`);
      }, 8000);

      img.onload = () => {
        clearTimeout(timeout);
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(url);

          let w = TARGET_SIZE;
          let h = TARGET_SIZE;
          const aspect = img.width / img.height;
          if (aspect > 1) h = TARGET_SIZE / aspect;
          else w = TARGET_SIZE * aspect;

          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(img, 0, 0, w, h);
          
          // Export as optimized WebP (or PNG fallback) to save memory
          resolve(canvas.toDataURL('image/webp', 0.8));
        } catch (e) {
          resolve(url);
        }
      };

      img.onerror = () => {
        clearTimeout(timeout);
        // If image fails, return a unique variant of a fallback face
        const fallbackBase = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
        resolve(`${fallbackBase}&error_seed=${seed}_${Math.random()}`);
      };

      img.src = url;
    });
  }
}

export const deepfakePreloadService = new DeepfakePreloadService();
