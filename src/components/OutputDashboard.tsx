import React, { useState } from 'react';
import {
  FileText, Mail, Tag, HelpCircle, Copy, Check, Download, Edit3, Save, Sparkles, CheckCircle2, AlertCircle, RefreshCw, Eye, Code, ChevronRight
} from 'lucide-react';
import { TailoredResponseData, KeywordMatchItem } from '../types';
import { AtsScoreCard } from './AtsScoreCard';
import { InterviewPrepSection } from './InterviewPrepSection';

interface OutputDashboardProps {
  data: TailoredResponseData;
  targetRole: string;
  companyName: string;
}

export const OutputDashboard: React.FC<OutputDashboardProps> = ({ data, targetRole, companyName }) => {
  const [activeTab, setActiveTab] = useState<'resume' | 'coverLetter' | 'keywords' | 'interview'>('resume');
  const [isEditingResume, setIsEditingResume] = useState(false);
  const [isEditingLetter, setIsEditingLetter] = useState(false);

  const [editedSummary, setEditedSummary] = useState(data.tailoredSummary);
  const [editedLetter, setEditedLetter] = useState(data.coverLetter);

  const [copiedResume, setCopiedResume] = useState(false);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [keywordCategoryFilter, setKeywordCategoryFilter] = useState<'all' | 'matched' | 'recommended'>('all');
  const [selectedKeywordDetail, setSelectedKeywordDetail] = useState<KeywordMatchItem | null>(null);

  // Sync edits when data prop updates
  React.useEffect(() => {
    setEditedSummary(data.tailoredSummary);
    setEditedLetter(data.coverLetter);
  }, [data]);

  const handleCopyResume = () => {
    let fullText = `${targetRole || 'Tailored Resume'}\n\nPROFESSIONAL SUMMARY:\n${editedSummary}\n\nEXPERIENCE:\n`;
    data.experience.forEach((exp) => {
      fullText += `${exp.role} @ ${exp.company} (${exp.period})\n`;
      exp.keyAchievements.forEach((bullet) => {
        fullText += `• ${bullet}\n`;
      });
      fullText += `\n`;
    });
    fullText += `SKILLS:\nTechnical: ${data.skills.technical.join(', ')}\nSoft: ${data.skills.soft.join(', ')}`;

    navigator.clipboard.writeText(fullText);
    setCopiedResume(true);
    setTimeout(() => setCopiedResume(false), 2000);
  };

  const handleCopyLetter = () => {
    navigator.clipboard.writeText(editedLetter);
    setCopiedLetter(true);
    setTimeout(() => setCopiedLetter(false), 2000);
  };

  const handleDownloadTxt = (filename: string, content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const filteredKeywords = data.keywordMatches?.filter((kw) => {
    if (keywordCategoryFilter === 'matched') return kw.status === 'matched';
    if (keywordCategoryFilter === 'recommended') return kw.status === 'missing' || kw.status === 'recommended';
    return true;
  });

  return (
    <div className="space-y-6 pt-4">
      {/* ATS SCORE TOP BANNER */}
      <AtsScoreCard score={data.atsScore} breakdown={data.atsBreakdown} />

      {/* DASHBOARD NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-md rounded-2xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('resume')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'resume'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Tailored Resume Preview</span>
        </button>

        <button
          onClick={() => setActiveTab('coverLetter')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'coverLetter'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Cover Letter</span>
        </button>

        <button
          onClick={() => setActiveTab('keywords')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'keywords'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>ATS Keyword Matches ({data.keywordMatches?.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('interview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'interview'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Interview Prep & Strategy</span>
        </button>
      </div>

      {/* TAB CONTENT 1: TAILORED RESUME PREVIEW */}
      {activeTab === 'resume' && (
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <span>Tailored Resume Preview</span>
                <span className="text-xs font-normal text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  ATS Score: {data.atsScore}%
                </span>
              </h3>
              <p className="text-xs text-zinc-400">
                Optimized keywords are embedded seamlessly into bullet points & summary
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setIsEditingResume(!isEditingResume)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-all"
              >
                {isEditingResume ? <Save className="w-3.5 h-3.5 text-emerald-400" /> : <Edit3 className="w-3.5 h-3.5 text-indigo-400" />}
                <span>{isEditingResume ? 'Done Editing' : 'Edit Summary'}</span>
              </button>

              <button
                onClick={handleCopyResume}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/20"
              >
                {copiedResume ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedResume ? 'Copied!' : 'Copy Full Text'}</span>
              </button>

              <button
                onClick={() => handleDownloadTxt('Tailored_Resume.txt', editedSummary)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-zinc-400" />
                <span>Export TXT</span>
              </button>
            </div>
          </div>

          {/* HIGH CONTRAST WHITE RESUME PREVIEW (FROSTED GLASS THEME ASSET) */}
          <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 text-zinc-800 font-sans space-y-6 leading-relaxed border-t-4 border-indigo-600">
            {/* Header / Target Role Title */}
            <div className="border-b border-zinc-200 pb-3 space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">
                {targetRole || 'ALEX RIVERS'}
              </h2>
              <p className="text-xs text-zinc-500 font-medium">
                Tailored Position @ {companyName || 'TechNova Solutions'} • ATS Match Alignment: {data.atsScore}%
              </p>
            </div>

            {/* Professional Summary Section */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-zinc-200 pb-1">
                Professional Profile
              </h4>
              {isEditingResume ? (
                <textarea
                  value={editedSummary}
                  onChange={(e) => setEditedSummary(e.target.value)}
                  className="w-full h-32 bg-zinc-50 border border-indigo-400 rounded-xl p-3 text-xs sm:text-sm text-zinc-800 focus:outline-none"
                />
              ) : (
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed bg-zinc-50/80 p-3.5 rounded-xl border border-zinc-200">
                  {editedSummary}
                </p>
              )}
            </div>

            {/* Work Experience Section */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-zinc-200 pb-1">
                Key Experience & High-Impact Bullets
              </h4>

              <div className="space-y-5">
                {data.experience?.map((exp, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-sm font-bold text-zinc-900">{exp.role}</span>
                      <div className="text-xs text-indigo-600 font-mono font-bold">
                        {exp.company} | {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 pl-4 list-disc">
                      {exp.keyAchievements?.map((bullet, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Matched Keywords Tags */}
                    {exp.matchedKeywords && exp.matchedKeywords.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] text-zinc-500 font-medium">Keywords Embedded:</span>
                        {exp.matchedKeywords.map((kw, kIdx) => (
                          <span
                            key={kIdx}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono font-medium"
                          >
                            ✓ {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Section */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-zinc-200 pb-1">
                Core Competencies & Technical Skills
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1.5">
                  <span className="font-bold text-indigo-800">Technical Stack:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {data.skills?.technical?.map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-white text-zinc-800 border border-zinc-300 font-mono">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1.5">
                  <span className="font-bold text-emerald-800">Soft Skills & Leadership:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {data.skills?.soft?.map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-white text-zinc-800 border border-zinc-300 font-mono">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: GENERATED COVER LETTER */}
      {activeTab === 'coverLetter' && (
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <span>Customized Cover Letter</span>
                <span className="text-xs font-normal text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  Targeted to {companyName || 'Company'}
                </span>
              </h3>
              <p className="text-xs text-zinc-400">
                Crafted to connect your past achievements directly to the role requirements
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditingLetter(!isEditingLetter)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-all"
              >
                {isEditingLetter ? <Save className="w-3.5 h-3.5 text-emerald-400" /> : <Edit3 className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{isEditingLetter ? 'Save Edit' : 'Edit Letter'}</span>
              </button>

              <button
                onClick={handleCopyLetter}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
              >
                {copiedLetter ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLetter ? 'Copied!' : 'Copy Letter'}</span>
              </button>

              <button
                onClick={() => handleDownloadTxt('Cover_Letter.txt', editedLetter)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-zinc-400" />
                <span>Export TXT</span>
              </button>
            </div>
          </div>

          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4">
            {isEditingLetter ? (
              <textarea
                value={editedLetter}
                onChange={(e) => setEditedLetter(e.target.value)}
                className="w-full h-96 bg-zinc-900 border border-emerald-500/50 rounded-xl p-4 text-xs sm:text-sm font-sans text-zinc-200 focus:outline-none leading-relaxed"
              />
            ) : (
              <div className="space-y-4 text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed whitespace-pre-line">
                {editedLetter}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: ATS KEYWORD MATCHES */}
      {activeTab === 'keywords' && (
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-zinc-100">ATS Keyword Optimization Analysis</h3>
              <p className="text-xs text-zinc-400">
                Key terms extracted from the Job Description and their alignment in your tailored resume
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800">
              <button
                onClick={() => setKeywordCategoryFilter('all')}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                  keywordCategoryFilter === 'all'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                All ({data.keywordMatches?.length || 0})
              </button>
              <button
                onClick={() => setKeywordCategoryFilter('matched')}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                  keywordCategoryFilter === 'matched'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Matched
              </button>
              <button
                onClick={() => setKeywordCategoryFilter('recommended')}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                  keywordCategoryFilter === 'recommended'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Recommended
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredKeywords?.map((kw, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedKeywordDetail(kw)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all space-y-1.5 hover:scale-[1.01] ${
                  kw.status === 'matched'
                    ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500/60'
                    : 'bg-amber-500/10 border-amber-500/30 hover:border-amber-500/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs text-zinc-100 flex items-center gap-1.5">
                    {kw.status === 'matched' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    <span>{kw.keyword}</span>
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      kw.status === 'matched'
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                        : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                    }`}
                  >
                    {kw.status}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 line-clamp-2">
                  {kw.relevance}
                </p>
              </div>
            ))}
          </div>

          {/* Keyword Detail Modal / Drawer Popup */}
          {selectedKeywordDetail && (
            <div className="p-4 rounded-xl bg-zinc-950 border border-indigo-500/30 flex items-start justify-between gap-4 text-xs backdrop-blur-md">
              <div className="space-y-1">
                <span className="font-bold text-indigo-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Keyword Insights: {selectedKeywordDetail.keyword}
                </span>
                <p className="text-zinc-300">{selectedKeywordDetail.relevance}</p>
              </div>
              <button
                onClick={() => setSelectedKeywordDetail(null)}
                className="text-zinc-500 hover:text-zinc-300 font-bold text-sm"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 4: INTERVIEW PREP & STRATEGY */}
      {activeTab === 'interview' && (
        <InterviewPrepSection
          data={data.interviewPrep}
          targetRole={targetRole}
          companyName={companyName}
        />
      )}
    </div>
  );
};
