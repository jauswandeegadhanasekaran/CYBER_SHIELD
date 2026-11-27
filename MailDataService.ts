
import { generatePhishingScenario } from './geminiService';
import { LOCAL_PHISHING_DATA } from './localDataService';
import { PhishingScenario, Difficulty } from '../types';

const CACHE_BASE_KEY = 'cs_mail_cache_v4';

class MailDataService {
  private queue: Map<Difficulty, PhishingScenario[]> = new Map();
  private topics = [
    'Netflix billing', 'Microsoft password', 'Bank alert', 
    'Pizza party', 'Package failed', 'Zoom link', 
    'Payroll update', 'HR Policy', 'Tax Refund'
  ];

  /**
   * Gets exactly 4 unique scenarios for the mission.
   */
  async getNextScenario(difficulty: Difficulty): Promise<PhishingScenario> {
    const dQueue = this.queue.get(difficulty) || [];

    // Check memory queue first
    if (dQueue.length > 0) {
      const scenario = dQueue.shift()!;
      this.queue.set(difficulty, dQueue);
      return scenario;
    }

    // If empty, replenish from local + background AI
    const localSet = LOCAL_PHISHING_DATA[difficulty] || LOCAL_PHISHING_DATA.Medium;
    
    // Fisher-Yates local set
    const shuffled = [...localSet];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    this.queue.set(difficulty, shuffled.slice(1));
    
    // Attempt background replenishment for next game
    this.refillQueue(difficulty);
    
    return shuffled[0];
  }

  private async refillQueue(difficulty: Difficulty) {
    try {
      const topic = this.topics[Math.floor(Math.random() * this.topics.length)];
      const aiScenario = await generatePhishingScenario(topic, difficulty);
      const current = this.queue.get(difficulty) || [];
      this.queue.set(difficulty, [aiScenario, ...current]);
    } catch (e) {
      // Silent fail
    }
  }

  resetSession() {
    this.queue.clear();
  }
}

export const mailDataService = new MailDataService();
