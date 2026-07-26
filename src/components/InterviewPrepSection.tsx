import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Star, Lightbulb, Target, AlertTriangle, ShieldCheck, CheckCircle2, BookmarkCheck, ArrowRight, MessageSquareCode } from 'lucide-react';
import { InterviewPrepData, TechnicalQuestion, PortfolioHighlight, RedFlagTalkingPoint } from '../types';

interface InterviewPrepSectionProps {
  data: InterviewPrepData;
  targetRole: string;
  companyName: string;
}

export const InterviewPrepSection: React.FC<InterviewPrepSectionProps> = ({ data, targetRole, companyName }) => {
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(0);
  const [activeStarStep, setActiveStarStep] = useState<{ [qIndex: number]: 'situation' | 'task' | 'action' | 'result' }>({
    0: 'action'
  });

  const toggleQuestion = (index: number) => {
    setOpenQuestionIndex(openQuestionIndex === index ? null : index);
  };

  const setStarStep = (qIndex: number, step: 'situation' | 'task' | 'action' | 'result') => {
    setActiveStarStep((prev) => ({ ...prev, [qIndex]: step }));
  };

  return (
    <div className="space-y-8 py-2">
      {/* SECTION INTRO BANNER */}
      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5 shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
              <MessageSquareCode className="w-3.5 h-3.5 text-indigo-400" />
              <span>AI Strategic Interview Intelligence</span>
            </div>
            <h3 className="text-xl font-bold text-zinc-100">
              Interview Strategy Dashboard for {companyName || 'Target Role'}
            </h3>
            <p className="text-xs text-zinc-400">
              Anticipate interview questions, highlight your top matching portfolio projects, and smoothly pivot around potential skill gaps.
            </p>
          </div>
        </div>
      </div>

      {/* TOP 3 TECHNICAL / ROLE QUESTIONS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-base font-bold text-zinc-100">Top Technical Questions & STAR Framework</h4>
            <p className="text-xs text-zinc-400">Role-tailored scenarios with collapsible hints & STAR response guides</p>
          </div>
        </div>

        <div className="space-y-3">
          {data?.technicalQuestions?.map((q: TechnicalQuestion, index: number) => {
            const isOpen = openQuestionIndex === index;
            const currentStep = activeStarStep[index] || 'action';

            return (
              <div
                key={index}
                className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg backdrop-blur-md transition-all"
              >
                {/* Question Header Bar */}
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-zinc-800/40 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold flex items-center justify-center">
                      Q{index + 1}
                    </span>
                    <div className="space-y-1">
                      <h5 className="text-sm font-semibold text-zinc-100 leading-snug">
                        {q.question}
                      </h5>
                      <p className="text-xs text-zinc-400 italic">
                        Why they ask: {q.rationale}
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 pt-0.5 text-zinc-400">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Question Collapsible Content */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-zinc-800/80 bg-zinc-950/40 space-y-4">
                    {/* Key Hint Card */}
                    <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-indigo-500/20 flex items-start gap-3 text-xs">
                      <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-indigo-300">View Hint / Pro Strategy:</span>
                        <p className="text-zinc-300 leading-relaxed">{q.hint}</p>
                      </div>
                    </div>

                    {/* STAR Framework Tabs */}
                    {q.starFramework && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span>STAR Method Answer Blueprint</span>
                          </span>
                        </div>

                        {/* Step selector tabs */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800">
                          {(['situation', 'task', 'action', 'result'] as const).map((step) => (
                            <button
                              key={step}
                              onClick={() => setStarStep(index, step)}
                              className={`py-1.5 px-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                                currentStep === step
                                  ? 'bg-indigo-600 text-white shadow-sm'
                                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                              }`}
                            >
                              {step}
                            </button>
                          ))}
                        </div>

                        {/* Active Step Content Box */}
                        <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs space-y-1">
                          <div className="flex items-center gap-2 text-indigo-300 font-bold capitalize">
                            <span className="w-2 h-2 rounded-full bg-indigo-400" />
                            <span>{currentStep}:</span>
                          </div>
                          <p className="text-zinc-300 leading-relaxed pl-4">
                            {q.starFramework[currentStep]}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* RECOMMENDED PORTFOLIO HIGHLIGHTS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-base font-bold text-zinc-100">Project to Highlight</h4>
            <p className="text-xs text-zinc-400">Emphasize these specific achievements during discussions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.portfolioHighlights?.map((item: PortfolioHighlight, idx: number) => (
            <div
              key={idx}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Project Highlight #{idx + 1}
                  </span>
                  <h5 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                    {item.projectName}
                  </h5>
                </div>
                <BookmarkCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed">
                {item.description}
              </p>

              {/* Key Metrics Banner */}
              <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-0.5">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">
                  Quantified Metrics to Cite:
                </span>
                <p className="text-xs font-medium text-zinc-200">
                  {item.keyMetrics}
                </p>
              </div>

              {/* Relevance to JD */}
              <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                <ArrowRight className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>{item.relevanceToJD}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RED FLAGS & TALKING POINTS TO ADDRESS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-base font-bold text-zinc-100">Potential Red Flag & Strategy</h4>
            <p className="text-xs text-zinc-400">Turn skill gaps into confident interview talking points</p>
          </div>
        </div>

        <div className="space-y-3">
          {data?.redFlagsAndTalkingPoints?.map((item: RedFlagTalkingPoint, idx: number) => (
            <div
              key={idx}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 flex-shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-sm font-semibold text-zinc-100">
                    Potential Gap / Talking Point: <span className="text-red-300">{item.point}</span>
                  </h5>
                  <p className="text-xs text-zinc-400">
                    Strategy: <span className="text-zinc-300 font-medium">{item.strategy}</span>
                  </p>
                </div>
              </div>

              {/* Recommended Response Template */}
              <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Recommended Answer Script:</span>
                </div>
                <p className="text-xs text-zinc-200 italic leading-relaxed pl-5">
                  "{item.responseTemplate}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
