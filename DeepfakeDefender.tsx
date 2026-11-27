
import React, { useState, useEffect, useCallback } from 'react';
import { deepfakePreloadService, DeepfakeRoundData } from '../services/deepfakePreloadService';
import { Eye, PartyPopper, Frown, ArrowRight, Zap } from 'lucide-react';
import Badge from '../components/Badge';
import DeepfakeLoader from '../components/DeepfakeLoader';
import { soundService } from '../services/soundService';
import { Difficulty } from '../types';

const DeepfakeDefender: React.FC<{ 
  onComplete: (xp: number) => void; 
  onExit: () => void; 
  difficulty: Difficulty; 
  isMuted?: boolean 
}> = ({ onComplete, onExit, difficulty, isMuted = false }) => {
  // 1. Session State
  const [rounds, setRounds] = useState<DeepfakeRoundData[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [selected, setSelected] = useState<'A' | null | 'B'>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  /**
   * Initializes the mission by pre-verifying and pre-loading the entire session's dataset.
   * Uses the persistent deepfakeRegistry to ensure no images repeat across levels.
   */
  const initMission = useCallback(async () => {
    setLoading(true);
    try {
      // The service now handles the 'no-repeat' logic globally
      const sessionData = await deepfakePreloadService.loadFullSession(difficulty);
      
      // Strict Validation: Ensure no round has duplicate images or invalid pairs
      const validatedData = sessionData.filter(round => {
        const isUniquePair = round.images.A !== round.images.B;
        const hasBothSrc = !!round.images.A && !!round.images.B;
        return isUniquePair && hasBothSrc;
      });

      if (validatedData.length > 0) {
        setRounds(validatedData);
      } else {
        throw new Error("VALIDATION_FAILED: No unique pairs generated.");
      }
    } catch (e) {
      console.error("[DEEPFAKE] Critical Mission Error:", e);
    } finally {
      // Ensure the loader stays visible until assets are memory-resident
      setTimeout(() => setLoading(false), 1200);
    }
  }, [difficulty]);

  useEffect(() => {
    initMission();
  }, [initMission]);

  const handleChoice = (choice: 'A' | 'B') => {
    const currentRound = rounds[roundIndex];
    if (loading || selected || !currentRound) return;
    
    setSelected(choice);
    const isCorrect = choice === currentRound.data.aiTarget;

    if (isCorrect) {
      soundService.playDeepfakeSuccess();
      const bonus = difficulty === 'Easy' ? 400 : difficulty === 'Medium' ? 600 : 900;
      setScore(s => s + bonus);
      setFeedback("SYNTHETIC ARTIFACT DETECTED");
    } else {
      soundService.playDeepfakeFail();
      setFeedback("AUTHENTICATION ERROR: MISSED THREAT");
    }
  };

  const nextRound = () => {
    if (roundIndex >= rounds.length - 1) {
      soundService.playDeepfakeRoundEnd();
      onComplete(score);
      return;
    }

    setRoundIndex(prev => prev + 1);
    setSelected(null);
    setFeedback(null);
    soundService.playDeepfakeAppear();
  };

  const currentRound = rounds[roundIndex];

  if (loading) {
    return <DeepfakeLoader message="Synchronizing Forensic Buffer" isMuted={isMuted} />;
  }

  if (showInstructions) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-scaleIn py-10">
        <div className="cartoon-card p-12 text-center space-y-10 bg-white relative overflow-hidden">
          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl border-4 border-white rotate-3">
              <Eye size={48} />
            </div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter text-indigo-950">Deepfake Defender</h2>
          </div>
          <p className="text-2xl font-bold text-indigo-900 leading-tight bg-indigo-50 p-6 rounded-[2rem] border-2 border-dashed border-indigo-200">
            Scanning session initiated. Each round presents one real operative and one synthetic ghost. 
            Identify the artificial neural signal to secure the sector.
          </p>
          <button 
            onClick={() => setShowInstructions(false)} 
            className="w-full bg-indigo-600 py-6 rounded-[2.5rem] text-3xl font-black uppercase tracking-widest text-white shadow-[0_12px_0_#312e81] btn-cartoon flex items-center justify-center gap-4"
          >
            Begin Analysis <ArrowRight size={32} />
          </button>
        </div>
      </div>
    );
  }

  if (!currentRound) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn mb-10">
      <div className="flex justify-between items-center bg-white p-6 rounded-[3rem] border-8 border-indigo-100 shadow-[0_15px_0_#e0e7ff] cartoon-card">
        <div className="flex items-center gap-6">
          <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg border-2 border-white rotate-3">
            <Eye className="text-white w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-indigo-950">Deepfake Defender</h2>
            <p className="font-bold uppercase text-xs text-muted tracking-widest">
              Protocol {roundIndex + 1}/{rounds.length} • Forensic XP: {score}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge text={difficulty} type="primary" />
          <button 
            onClick={onExit} 
            className="bg-rose-500 text-white px-6 py-2 rounded-2xl border-4 border-rose-600 btn-cartoon font-black uppercase text-xs"
          >
            Abort Mission
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[4rem] border-8 border-indigo-100 p-8 cartoon-card relative min-h-[600px] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-scaleIn">
          {(['A', 'B'] as const).map((key) => {
            const isTargetAI = currentRound.data.aiTarget === key;
            const isSelected = selected === key;
            const imgSrc = key === 'A' ? currentRound.images.A : currentRound.images.B;

            let cardClass = "border-white hover:border-indigo-400 cursor-pointer shadow-xl";
            if (selected) {
              if (isSelected) {
                cardClass = isTargetAI ? "border-emerald-500 scale-[1.02]" : "border-rose-500 animate-shake";
              } else {
                cardClass = isTargetAI ? "border-emerald-400 opacity-90 scale-95" : "opacity-20 grayscale pointer-events-none";
              }
            }

            return (
              <div 
                key={`${roundIndex}-${key}`}
                onClick={() => handleChoice(key)}
                className={`relative group rounded-[3.5rem] overflow-hidden border-8 transition-all h-[540px] bg-slate-900 flex items-center justify-center ${cardClass}`}
              >
                <img 
                  src={imgSrc} 
                  alt="Forensic Asset" 
                  className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6 w-14 h-14 rounded-3xl bg-indigo-950/90 backdrop-blur shadow-2xl flex items-center justify-center border-4 border-white font-black text-white text-xl italic">
                  {key}
                </div>
                {selected && isTargetAI && (
                  <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center pointer-events-none">
                     <div className="bg-white text-emerald-600 px-6 py-2 rounded-full font-black uppercase text-xs shadow-xl border-4 border-emerald-500 rotate-12">
                        SIGNAL MATCH: SYNTHETIC
                     </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {feedback && (
          <div className="mt-12 p-10 bg-indigo-950 rounded-[3.5rem] border-8 border-white text-white space-y-8 animate-scaleIn shadow-2xl relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className={`p-10 rounded-[2.5rem] bg-white shadow-2xl rotate-3 ${selected === currentRound.data.aiTarget ? 'text-emerald-500' : 'text-rose-500'}`}>
                {selected === currentRound.data.aiTarget ? <PartyPopper size={84} /> : <Frown size={84} />}
              </div>
              <div className="flex-1 space-y-6">
                <h3 className={`text-4xl font-black uppercase italic tracking-tighter leading-none ${selected === currentRound.data.aiTarget ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {feedback}
                </h3>
                <div className="flex flex-wrap gap-4">
                  {currentRound.data.detectionTips.map((tip, i) => (
                    <div key={i} className="bg-indigo-900/80 px-5 py-3 rounded-2xl text-[12px] font-black uppercase border border-white/20 text-indigo-50 flex items-center gap-2">
                      <Zap size={14} className="text-amber-400" /> {tip}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <button 
              onClick={nextRound} 
              className="w-full bg-emerald-500 hover:bg-emerald-400 px-6 py-8 rounded-[3rem] text-3xl font-black uppercase tracking-widest transition-all shadow-[0_15px_0_#047857] btn-cartoon flex items-center justify-center gap-4 text-white"
            >
              {roundIndex >= rounds.length - 1 ? 'Archive Results' : 'Next Capture'} <ArrowRight size={32} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeepfakeDefender;
