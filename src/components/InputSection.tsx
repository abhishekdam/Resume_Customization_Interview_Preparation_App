import React, { useRef, useState } from 'react';
import { FileText, Briefcase, Building2, Upload, Trash2, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';

interface InputSectionProps {
  resumeText: string;
  setResumeText: (text: string) => void;
  jobDescription: string;
  setJobDescription: (text: string) => void;
  targetRole: string;
  setTargetRole: (role: string) => void;
  companyName: string;
  setCompanyName: (company: string) => void;
  onClearAll: () => void;
}

export const InputSection: React.FC<InputSectionProps> = ({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  targetRole,
  setTargetRole,
  companyName,
  setCompanyName,
  onClearAll
}) => {
  const resumeFileRef = useRef<HTMLInputElement>(null);
  const jdFileRef = useRef<HTMLInputElement>(null);
  const [copiedResume, setCopiedResume] = useState(false);
  const [copiedJd, setCopiedJd] = useState(false);

  // Simple text file upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isResume: boolean) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        if (isResume) setResumeText(content);
        else setJobDescription(content);
      }
    };
    reader.readAsText(file);
  };

  const getWordCount = (text: string) => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  return (
    <div className="space-y-4">
      {/* Target Metadata Bar (Role & Company) */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-1.5 ml-0.5">
              <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
              <span>Target Role / Position Title</span>
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Senior Full Stack Engineer, Lead Product Designer"
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          <div className="flex-1 w-full space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-1.5 ml-0.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target Company / Organization</span>
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Stripe, Figma, Anthropic, Tech Corp"
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="sm:self-end pt-1 sm:pt-0">
            <button
              onClick={onClearAll}
              className="px-3 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all flex items-center gap-1.5"
              title="Clear form inputs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Inputs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Dual Inputs Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* BASE RESUME CONTAINER */}
        <div className="flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md group hover:border-indigo-500/50 transition-colors">
          {/* Header */}
          <div className="px-4 py-3 bg-zinc-950/60 border-b border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold text-zinc-400">1. Base Resume (Source)</h3>
                <p className="text-[11px] text-zinc-500">Paste your work experience, accomplishments & skills</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => resumeFileRef.current?.click()}
                className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-zinc-700/80 flex items-center gap-1 transition-all"
                title="Upload text file"
              >
                <Upload className="w-3 h-3 text-zinc-400" />
                <span>Upload</span>
              </button>
              <input
                ref={resumeFileRef}
                type="file"
                accept=".txt,.md,.rtf,.doc,.docx"
                onChange={(e) => handleFileUpload(e, true)}
                className="hidden"
              />

              {resumeText && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(resumeText);
                    setCopiedResume(true);
                    setTimeout(() => setCopiedResume(false), 2000);
                  }}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
                  title="Copy text"
                >
                  {copiedResume ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          </div>

          {/* Text Area Body */}
          <div className="relative flex-1 p-3">
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your work experience, summary, achievements, and technical skills here..."
              className="w-full h-80 lg:h-96 bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-3.5 text-xs sm:text-sm font-mono text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/80 resize-none leading-relaxed transition-all"
            />
          </div>

          {/* Footer stats */}
          <div className="px-4 py-2.5 bg-zinc-950/80 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
            <span>{getWordCount(resumeText)} words | {resumeText.length} chars</span>
            {resumeText.length < 100 && (
              <span className="text-amber-400 flex items-center gap-1 text-[10px]">
                <AlertCircle className="w-3 h-3" /> Minimum 100 chars recommended
              </span>
            )}
          </div>
        </div>

        {/* TARGET JOB DESCRIPTION CONTAINER */}
        <div className="flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md group hover:border-emerald-500/50 transition-colors">
          {/* Header */}
          <div className="px-4 py-3 bg-zinc-950/60 border-b border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold text-zinc-400">2. Target Job Description</h3>
                <p className="text-[11px] text-zinc-500">Paste job requirements, qualifications & key tech</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => jdFileRef.current?.click()}
                className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-zinc-700/80 flex items-center gap-1 transition-all"
                title="Upload text file"
              >
                <Upload className="w-3 h-3 text-zinc-400" />
                <span>Upload</span>
              </button>
              <input
                ref={jdFileRef}
                type="file"
                accept=".txt,.md,.rtf,.doc,.docx"
                onChange={(e) => handleFileUpload(e, false)}
                className="hidden"
              />

              {jobDescription && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(jobDescription);
                    setCopiedJd(true);
                    setTimeout(() => setCopiedJd(false), 2000);
                  }}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
                  title="Copy text"
                >
                  {copiedJd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          </div>

          {/* Text Area Body */}
          <div className="relative flex-1 p-3">
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the target job description, responsibilities, technical keywords, and requirements here..."
              className="w-full h-80 lg:h-96 bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-3.5 text-xs sm:text-sm font-mono text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/80 resize-none leading-relaxed transition-all"
            />
          </div>

          {/* Footer stats */}
          <div className="px-4 py-2.5 bg-zinc-950/80 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
            <span>{getWordCount(jobDescription)} words | {jobDescription.length} chars</span>
            {jobDescription.length < 100 && (
              <span className="text-amber-400 flex items-center gap-1 text-[10px]">
                <AlertCircle className="w-3 h-3" /> Minimum 100 chars recommended
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
