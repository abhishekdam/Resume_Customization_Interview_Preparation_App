import React from 'react';
import { Award, CheckCircle, TrendingUp, Percent, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { AtsBreakdown } from '../types';

interface AtsScoreCardProps {
  score: number;
  breakdown: AtsBreakdown;
}

export const AtsScoreCard: React.FC<AtsScoreCardProps> = ({ score, breakdown }) => {
  // Determine color theme based on score
  const getScoreColor = (val: number) => {
    if (val >= 85) return 'text-emerald-400 stroke-emerald-500 bg-emerald-500/10 border-emerald-500/30';
    if (val >= 70) return 'text-indigo-400 stroke-indigo-500 bg-indigo-500/10 border-indigo-500/30';
    return 'text-amber-400 stroke-amber-500 bg-amber-500/10 border-amber-500/30';
  };

  const getScoreLabel = (val: number) => {
    if (val >= 88) return 'Excellent Match';
    if (val >= 78) return 'Strong Alignment';
    if (val >= 65) return 'Moderate Match';
    return 'Needs Optimization';
  };

  const circumference = 2 * Math.PI * 42; // r = 42
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-2xl backdrop-blur-md">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* CIRCULAR DIAL GAUGE */}
        <div className="flex flex-col items-center justify-center p-3 relative">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="42"
                className="stroke-zinc-800"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="42"
                className={`transition-all duration-1000 ease-out ${getScoreColor(score).split(' ')[0]}`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold text-zinc-100 tracking-tight">
                {score}%
              </span>
              <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                ATS Score
              </span>
            </div>
          </div>
          <span className={`mt-2 px-3 py-0.5 rounded-full text-xs font-semibold border ${getScoreColor(score)}`}>
            {getScoreLabel(score)}
          </span>
        </div>

        {/* BREAKDOWN METRICS GRID */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>ATS Alignment Breakdown</span>
            </h4>
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" /> Auto-Optimized
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Keyword Match */}
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-1">
              <div className="flex justify-between items-center font-medium">
                <span className="text-zinc-300">Target Keyword Match</span>
                <span className="text-emerald-400 font-bold">{breakdown.keywordMatch}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${breakdown.keywordMatch}%` }}
                />
              </div>
            </div>

            {/* Formatting & Parsing */}
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-1">
              <div className="flex justify-between items-center font-medium">
                <span className="text-zinc-300">Parser Format Quality</span>
                <span className="text-indigo-400 font-bold">{breakdown.formattingScore}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${breakdown.formattingScore}%` }}
                />
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-1">
              <div className="flex justify-between items-center font-medium">
                <span className="text-zinc-300">Quantified Metrics</span>
                <span className="text-emerald-300 font-bold">{breakdown.impactMetricsScore}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all duration-700"
                  style={{ width: `${breakdown.impactMetricsScore}%` }}
                />
              </div>
            </div>

            {/* Role Alignment */}
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-1">
              <div className="flex justify-between items-center font-medium">
                <span className="text-zinc-300">Role & Seniority Fit</span>
                <span className="text-indigo-300 font-bold">{breakdown.roleAlignmentScore}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-400 h-full rounded-full transition-all duration-700"
                  style={{ width: `${breakdown.roleAlignmentScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
