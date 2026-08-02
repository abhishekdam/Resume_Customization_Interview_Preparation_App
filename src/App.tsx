import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InputSection } from './components/InputSection';
import { TailorButton } from './components/TailorButton';
import { OutputDashboard } from './components/OutputDashboard';
import { SAMPLE_PRESETS } from './data/presets';
import { TailoredResponseData } from './types';
import { AlertCircle, RefreshCcw, Sparkles } from 'lucide-react';

export default function App() {
  const [activePresetId, setActivePresetId] = useState<string | null>('fullstack-dev');
  const defaultPreset = SAMPLE_PRESETS[0];

  const [resumeText, setResumeText] = useState<string>(defaultPreset.resumeText);
  const [jobDescription, setJobDescription] = useState<string>(defaultPreset.jobDescriptionText);
  const [targetRole, setTargetRole] = useState<string>(defaultPreset.role);
  const [companyName, setCompanyName] = useState<string>(defaultPreset.company);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRealAI, setIsRealAI] = useState<boolean | null>(null);
  const [outputData, setOutputData] = useState<TailoredResponseData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectPreset = (presetId: string) => {
    const found = SAMPLE_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setActivePresetId(presetId);
      setResumeText(found.resumeText);
      setJobDescription(found.jobDescriptionText);
      setTargetRole(found.role);
      setCompanyName(found.company);
      setError(null);
    }
  };

  const handleClearAll = () => {
    setActivePresetId(null);
    setResumeText('');
    setJobDescription('');
    setTargetRole('');
    setCompanyName('');
    setOutputData(null);
    setError(null);
  };

  const handleTailor = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError('Please provide both Base Resume text and Target Job Description.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/tailor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          resumeText,
          jobDescription,
          targetRole,
          companyName
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to analyze and tailor resume');
      }

      setOutputData(result.data);
      setIsRealAI(result.isRealAI);

      // Smooth scroll to output dashboard
      setTimeout(() => {
        const dashboard = document.getElementById('output-dashboard');
        dashboard?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err: any) {
      console.error('Tailoring error:', err);
      setError(err?.message || 'An unexpected error occurred while processing. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 antialiased flex flex-col relative overflow-x-hidden">
      {/* Frosted Glass Mesh Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-900/20 blur-[130px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-emerald-900/15 blur-[130px] rounded-full" />
      </div>

      {/* Top Header */}
      <Header
        isRealAI={isRealAI}
        onSelectPreset={handleSelectPreset}
        activePresetId={activePresetId}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Hero Banner */}
        <HeroSection
          onSelectPreset={handleSelectPreset}
          activePresetId={activePresetId}
        />

        {/* Error Alert Box */}
        {error && (
          <div className="p-4 rounded-2xl bg-red-950/40 border border-red-500/30 text-red-200 flex items-start gap-3 shadow-lg backdrop-blur-md">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1 space-y-0.5">
              <h4 className="text-sm font-bold text-red-300">
                Processing Issue
              </h4>
              <p className="text-xs text-red-200/90">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-xs text-red-400 hover:text-red-200 font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Input Form Section */}
        <InputSection
          resumeText={resumeText}
          setResumeText={setResumeText}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          targetRole={targetRole}
          setTargetRole={setTargetRole}
          companyName={companyName}
          setCompanyName={setCompanyName}
          onClearAll={handleClearAll}
        />

        {/* Action Trigger Button */}
        <TailorButton
          onTailor={handleTailor}
          isLoading={isLoading}
          disabled={!resumeText.trim() || !jobDescription.trim()}
        />

        {/* Output Dashboard Section */}
        {outputData && (
          <section id="output-dashboard" className="pt-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">
                  Tailored Optimization Results
                </h2>
              </div>
              <button
                onClick={handleTailor}
                disabled={isLoading}
                className="text-xs text-indigo-300 hover:text-white font-medium flex items-center gap-1.5 bg-zinc-900/60 border border-zinc-800 px-3.5 py-2 rounded-xl backdrop-blur-sm transition-all hover:border-indigo-500/40"
              >
                <RefreshCcw className="w-3.5 h-3.5 text-indigo-400" />
                <span>Re-generate Analysis</span>
              </button>
            </div>

            <OutputDashboard
              data={outputData}
              targetRole={targetRole}
              companyName={companyName}
            />
          </section>
        )}
      </main>

      {/* Footer Bar */}
      <footer className="relative z-10 mt-12 border-t border-zinc-800/50 py-5 px-6 bg-zinc-900/20 backdrop-blur-md flex flex-col sm:flex-row justify-between items-center text-[11px] text-zinc-500 font-medium gap-2">
        <div className="flex items-center gap-3">
          <span>AI Resume & Portfolio Tailor</span>
          <span className="text-zinc-700">|</span>
          <span>
            Auto-ATS Keyword Match:{" "}
            <span className="text-emerald-400">Active</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>Made By Abhishek Dam with ❤️ from Antigravity</span>
        </div>
      </footer>
    </div>
  );
}
