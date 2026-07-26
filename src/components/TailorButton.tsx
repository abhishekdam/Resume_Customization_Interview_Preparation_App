import React, { useEffect, useState } from 'react';
import { Sparkles, Loader2, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

interface TailorButtonProps {
  onTailor: () => void;
  isLoading: boolean;
  disabled: boolean;
}

const LOADING_STEPS = [
  'Parsing Target Job Requirements...',
  'Extracting Critical Hard & Soft Keywords...',
  'Rewriting Bullet Points for Impact & Metrics...',
  'Drafting Customized Cover Letter...',
  'Synthesizing Technical Interview Questions & STAR Hints...'
];

export const TailorButton: React.FC<TailorButtonProps> = ({ onTailor, isLoading, disabled }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setCurrentStepIndex(0);
      interval = setInterval(() => {
        setCurrentStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 900);
    } else {
      setCurrentStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  return (
    <div className="flex flex-col items-center justify-center py-6 space-y-3">
      <button
        onClick={onTailor}
        disabled={disabled || isLoading}
        className={`relative group px-10 py-3.5 rounded-full font-bold text-sm sm:text-base tracking-wide transition-all duration-300 shadow-xl overflow-hidden flex items-center justify-center gap-2.5 ${
          disabled
            ? 'bg-zinc-800/80 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
            : isLoading
            ? 'bg-zinc-900/90 text-indigo-200 border border-indigo-500/50 cursor-wait backdrop-blur-md'
            : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] hover:scale-[1.02] active:scale-[0.98]'
        }`}
      >
        {/* Ambient light glow */}
        {!disabled && !isLoading && (
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        )}

        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin text-emerald-300" />
            <span className="text-zinc-100 font-medium">
              Tailoring & Generating Interview Strategy...
            </span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 text-emerald-300 group-hover:rotate-12 transition-transform" />
            <span>Tailor & Generate Interview Strategy</span>
            <ArrowRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      {/* Animated Loading Progress Step Indicator */}
      {isLoading && (
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-indigo-500/30 text-xs text-indigo-300 backdrop-blur-md animate-pulse">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span>{LOADING_STEPS[currentStepIndex]}</span>
        </div>
      )}

      {disabled && !isLoading && (
        <p className="text-xs text-zinc-500 font-medium">
          Please enter both a Base Resume and Target Job Description to begin tailoring.
        </p>
      )}
    </div>
  );
};
