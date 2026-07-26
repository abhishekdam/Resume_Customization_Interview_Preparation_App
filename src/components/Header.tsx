import React from 'react';
import { Sparkles, FileText, Cpu, CheckCircle2, Zap } from 'lucide-react';

interface HeaderProps {
  isRealAI: boolean | null;
  onSelectPreset: (presetId: string) => void;
  activePresetId: string | null;
}

export const Header: React.FC<HeaderProps> = ({ isRealAI, onSelectPreset, activePresetId }) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-900/30 border-b border-zinc-800/50 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400 tracking-tight">
                ResumeTailor{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-emerald-300">
                  & Portfolio AI
                </span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded">
                AI PRO
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              ATS Keyword Alignment & Strategic Interview Prep
            </p>
          </div>
        </div>

        {/* Engine status & presets */}
        <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-end">
          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 backdrop-blur-sm text-xs">
            {isRealAI === true ? (
              <>
                <Cpu
                  className="w-3.5 h-3.5 text-emerald-400 animate-spin"
                  style={{ animationDuration: "6s" }}
                />
                <span className="text-emerald-300 font-medium">
                  Gemini AI Active
                </span>
              </>
            ) : isRealAI === false ? (
              <>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300 font-medium">
                  Fast Simulation Engine
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-zinc-300 font-medium">Ready</span>
              </>
            )}
          </div>

          {/* Quick Presets Pills */}
          {/* <div className="hidden md:flex items-center gap-1.5 bg-zinc-900/50 p-1 rounded-xl border border-zinc-800/80 backdrop-blur-sm">
            <span className="text-[11px] font-medium text-zinc-400 px-2">Samples:</span>
            <button
              onClick={() => onSelectPreset('fullstack-dev')}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all ${
                activePresetId === 'fullstack-dev'
                  ? 'bg-indigo-600 text-white font-medium shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
            >
              Full Stack Dev
            </button>
            <button
              onClick={() => onSelectPreset('product-designer')}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all ${
                activePresetId === 'product-designer'
                  ? 'bg-emerald-600 text-white font-medium shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
            >
              UX Designer
            </button>
            <button
              onClick={() => onSelectPreset('ai-engineer')}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all ${
                activePresetId === 'ai-engineer'
                  ? 'bg-purple-600 text-white font-medium shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
            >
              AI Engineer
            </button>
          </div> */}
        </div>
      </div>
    </header>
  );
};
