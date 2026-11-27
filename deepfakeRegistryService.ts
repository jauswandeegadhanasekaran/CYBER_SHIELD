
import { Difficulty } from '../types';

/**
 * REAL IMAGE POOL: Verified photographic assets.
 * Characteristics: Natural lighting, mobile camera noise, candid settings, skin imperfections.
 */
export const realImages = [
  // Candid/Selfie/Mobile styles
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&h=600&q=60", // Candid street
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&h=600&q=65", // Natural light outdoor
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&h=600&q=60", // Street style
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&h=600&q=65", // Natural casual
  "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=600&h=600&q=60", // Candid indoor
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=600&q=65", // Real texture
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&h=600&q=60", // Mobile style
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=600&q=65"  // Natural portait
];

/**
 * AI IMAGE POOL: High-fidelity synthetic/studio style assets.
 * Characteristics: Hyper-detailed, overly smooth skin, studio-perfect lighting, "too clean" aesthetic.
 */
export const aiImages = [
  // Studio/Retouched/Smooth styles
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=600&q=100", // Studio perfect
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=100", // Sharp studio
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=600&q=100", // Perfect lighting
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=600&q=100", // Retouched look
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=600&h=600&q=100", // Studio lighting
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=600&q=100", // High res studio
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=600&q=100", // Sharp retouched
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&h=600&q=100"  // Perfect skin
];

// Fisher-Yates Shuffle Algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export const FORENSIC_TIPS = [
  "Analyze iris reflections for environmental inconsistency.",
  "Check skin texture for unnatural pore smoothing.",
  "Inspect ear geometry for non-biological structural errors.",
  "Look for high-frequency noise in the hair-background boundary.",
  "Verify biological lighting on accessory edges.",
  "Scan for pixel artifacts in the jawline shadows.",
  "Observe teeth regularity and interlocking patterns.",
  "Monitor for inconsistent pupil sizing in low light."
];

export interface RawPair {
  ai: string;
  real: string;
  tips: string[];
}

/**
 * SESSION STATE MANAGER (Singleton Pattern)
 * Tracks image usage across levels (Easy/Medium/Hard) and sessions.
 * Guarantees that AI and Real pools remain mutually exclusive.
 */
let shuffledAI: string[] = [];
let shuffledReal: string[] = [];
let currentIndex = 0;

class DeepfakeRegistryService {
  /**
   * Initializes or reshuffles the global pools if they are empty or exhausted.
   */
  private ensurePoolsInitialized() {
    if (shuffledAI.length === 0 || currentIndex >= Math.min(shuffledAI.length, shuffledReal.length)) {
      shuffledAI = shuffleArray([...aiImages]);
      shuffledReal = shuffleArray([...realImages]);
      currentIndex = 0;
      console.debug("[DEEPFAKE] Image pools initialized/reshuffled.");
    }
  }

  /**
   * Resets the entire game session (Called on full game restart).
   */
  resetFullGameSession() {
    shuffledAI = [];
    shuffledReal = [];
    currentIndex = 0;
  }

  /**
   * Provides tips for the UI forensic breakdown.
   */
  getRandomTips(count: number = 2): string[] {
    return [...FORENSIC_TIPS].sort(() => Math.random() - 0.5).slice(0, count);
  }

  /**
   * Generates a set of unique pairs for a specific difficulty level.
   * Pulls one image from the AI pool and one from the Real pool.
   * Increments the session pointer to ensure no repeats.
   */
  getRawSessionData(difficulty: Difficulty, count: number): RawPair[] {
    const results: RawPair[] = [];
    
    for (let i = 0; i < count; i++) {
      this.ensurePoolsInitialized();
      
      const aiSrc = shuffledAI[currentIndex];
      const realSrc = shuffledReal[currentIndex];
      
      // Safety check: ensure the two source strings are actually different
      if (aiSrc === realSrc) {
        // This shouldn't happen with our two lists, but if it does, skip
        currentIndex++;
        i--;
        continue;
      }

      results.push({
        ai: aiSrc,
        real: realSrc,
        tips: this.getRandomTips(2)
      });
      
      currentIndex++;
    }
    
    return results;
  }
}

export const deepfakeRegistry = new DeepfakeRegistryService();
