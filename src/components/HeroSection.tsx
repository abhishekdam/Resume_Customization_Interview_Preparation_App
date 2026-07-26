import React from 'react';
import { Target, FileSearch, Sparkles, HelpCircle, ShieldCheck, Trophy } from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/presets';

interface HeroSectionProps {
  onSelectPreset: (presetId: string) => void;
  activePresetId: string | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectPreset, activePresetId }) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-4 px-4">
      {/* Mesh Glow Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-56 bg-gradient-to-tr from-indigo-900/20 via-emerald-900/15 to-indigo-900/10 blur-[100px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto text-center space-y-4">
        {/* Badge tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Next-Gen Career Intelligence Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 tracking-tight leading-tight">
          Tailor Your Resume & Cover Letter to <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-emerald-300 to-indigo-300">
            Pass ATS & Ace the Interview
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Align your base resume with target job descriptions in seconds. Get instant ATS match scoring, tailored bullet points, customized cover letters, and AI-powered interview prep strategy.
        </p>

        {/* Quick Features List */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-300 font-medium">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>90%+ ATS Keyword Alignment</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FileSearch className="w-4 h-4 text-indigo-400" />
            <span>Smart Bullet Point Rewriter</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Top 3 Interview Questions & STAR Hints</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Target className="w-4 h-4 text-indigo-300" />
            <span>Portfolio Project Highlights</span>
          </div>
        </div>

        {/* Sample Load Buttons */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="text-xs text-zinc-500 font-medium">Load sample job role:</span>
          <div className="flex flex-wrap justify-center gap-2">
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onSelectPreset(preset.id)}
                className={`text-xs px-3 py-1.5 rounded-xl border backdrop-blur-sm transition-all flex items-center gap-1.5 ${
                  activePresetId === preset.id
                    ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 font-medium shadow-lg shadow-indigo-500/10'
                    : 'bg-zinc-900/50 border-zinc-800 text-zinc-300 hover:bg-zinc-800/60 hover:border-zinc-700'
                }`}
              >
                <span>{preset.title}</span>
                <span className="text-[10px] text-zinc-400 bg-zinc-950/60 px-1.5 py-0.5 rounded">@{preset.company}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
