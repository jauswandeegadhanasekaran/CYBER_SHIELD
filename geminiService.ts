
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, PhishingScenario, ChatMessage, Difficulty } from "../types";
import { FALLBACK_QUIZ_QUESTIONS } from "./fallbackData";

const inMemoryCache = new Map<string, any>();
const USED_QUIZ_KEY = 'cs_used_questions_history';

const getStorageCache = (key: string) => {
  if (inMemoryCache.has(key)) return inMemoryCache.get(key);
  try {
    const item = sessionStorage.getItem(`cs_cache_${key}`);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    return null;
  }
};

const setStorageCache = (key: string, data: any) => {
  inMemoryCache.set(key, data);
  try {
    sessionStorage.setItem(`cs_cache_${key}`, JSON.stringify(data));
  } catch (e: any) {
    sessionStorage.clear();
  }
};

async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try { return await fn(); } 
  catch (error: any) {
    if (retries > 0 && error?.status === 429) {
      await new Promise(r => setTimeout(r, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export const generateQuizSet = async (difficulty: Difficulty): Promise<QuizQuestion[]> => {
  const cacheKey = `quiz_${difficulty}`;
  const cached = getStorageCache(cacheKey);
  if (cached) return cached;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Add a race to ensure we don't hang the UI forever
    const aiPromise = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 UNIQUE MCQ questions about cybersecurity awareness at ${difficulty} difficulty. Return as JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctIndex: { type: Type.NUMBER },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctIndex", "explanation"]
          }
        }
      }
    });

    const timeoutPromise = new Promise<null>((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), 8000)
    );

    const response: any = await Promise.race([aiPromise, timeoutPromise]);
    const questions = JSON.parse(response.text || '[]');
    
    if (!questions || questions.length === 0) throw new Error("Empty questions");
    
    setStorageCache(cacheKey, questions);
    return questions;
  } catch (e) {
    console.warn("[QUIZ] API Failed, using tactical reserve fallbacks.", e);
    return FALLBACK_QUIZ_QUESTIONS;
  }
};

export const generatePhishingScenario = async (topic: string, difficulty: Difficulty): Promise<PhishingScenario> => {
  const cacheKey = `phish_${topic}_${difficulty}`;
  const cached = getStorageCache(cacheKey);
  if (cached) return cached;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a phishing scenario at ${difficulty} difficulty about: ${topic}. Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sender: { type: Type.STRING },
            subject: { type: Type.STRING },
            body: { type: Type.STRING },
            isPhish: { type: Type.BOOLEAN },
            redFlags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["sender", "subject", "body", "isPhish", "redFlags"]
        }
      }
    });
    const result = JSON.parse(response.text || '{}');
    setStorageCache(cacheKey, result);
    return result;
  } catch (e) {
    console.warn("[MAIL] API Failed, returning tactical reserve.");
    // Import dynamically to avoid circular dependency if needed, but here we can just use a local fallback
    return {
      sender: "security-alert@bank-update.com",
      subject: "Unauthorized Login Attempt Detected",
      body: "We noticed a login to your account from a new device in Eastern Europe. If this wasn't you, please click here to secure your account immediately.",
      isPhish: true,
      redFlags: ["Urgent warning", "Requests immediate click", "Suspicious sender address"]
    };
  }
};

export const startHackerChat = async (history: ChatMessage[]): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const contents = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents,
      config: { systemInstruction: "You are 'Cipher', a sophisticated social engineering hacker. Try to trick the user." }
    });
    return response.text || "";
  } catch (e) {
    return "The connection is flickering... I'll be back for your data soon.";
  }
};
