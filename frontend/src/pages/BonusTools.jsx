import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { bonusApi } from '../services/api';
import { Rocket, Sparkles, MessageSquare, Linkedin, MapPin, RefreshCw, CheckCircle2 } from 'lucide-react';

export const BonusTools = () => {
  const { resumeData } = useResume();
  const [activeTab, setActiveTab] = useState('interview');
  const [loading, setLoading] = useState(false);
  
  // States
  const [interviewResult, setInterviewResult] = useState(null);
  const [linkedinResult, setLinkedinResult] = useState(null);
  const [roadmapResult, setRoadmapResult] = useState(null);

  // Handlers
  const handleInterviewPrep = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.interviewPrep({
        job_title: resumeData.experience?.[0]?.title || 'Software Engineer',
        skills: Object.values(resumeData.skills || {}).flat()
      });
      setInterviewResult(res.data?.questions || res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkedInOpt = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.linkedInOpt({
        summary: resumeData.summary || 'Senior Engineer building scalable web solutions.',
        headline: resumeData.experience?.[0]?.title || 'Full Stack Engineer'
      });
      setLinkedinResult(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCareerRoadmap = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.careerRoadmap({
        current_role: resumeData.experience?.[0]?.title || 'Software Developer',
        target_role: 'Engineering Director / Principal Architect'
      });
      setRoadmapResult(res.data?.roadmap || res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
          <Rocket className="w-4 h-4" />
          <span>Bonus Career AI Suite</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading">
          AI Interview Prep, LinkedIn & Career Tools
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          Accelerate your career trajectory with specialized AI utilities powered by your resume profile.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-3">
        {[
          { id: 'interview', name: 'AI Interview Questions', icon: MessageSquare },
          { id: 'linkedin', name: 'LinkedIn Optimizer', icon: Linkedin },
          { id: 'roadmap', name: 'Career Roadmap Generator', icon: MapPin }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'glass-card text-gray-600 dark:text-gray-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* CONTENT TAB 1: Interview Prep */}
      {activeTab === 'interview' && (
        <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <h3 className="text-lg font-bold font-heading">AI Technical & Behavioral Questions</h3>
              <p className="text-xs text-gray-500">Target role: {resumeData.experience?.[0]?.title || 'Software Engineer'}</p>
            </div>
            <button
              onClick={handleInterviewPrep}
              disabled={loading}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Generating...' : 'Generate Questions'}</span>
            </button>
          </div>

          {interviewResult ? (
            <div className="space-y-4">
              {interviewResult.map((q, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border border-gray-200 dark:border-gray-800">
                  <div className="font-bold text-xs text-indigo-500">Q{i + 1}: {q.question}</div>
                  <p className="text-xs text-gray-700 dark:text-gray-300">💡 <b>Answer Tip:</b> {q.tip}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 text-center py-12">Click 'Generate Questions' to get tailored technical & STAR method interview prep.</p>
          )}
        </div>
      )}

      {/* CONTENT TAB 2: LinkedIn Optimizer */}
      {activeTab === 'linkedin' && (
        <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <h3 className="text-lg font-bold font-heading">LinkedIn Profile Optimization</h3>
              <p className="text-xs text-gray-500">Boost search visibility for tech recruiters.</p>
            </div>
            <button
              onClick={handleLinkedInOpt}
              disabled={loading}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Optimizing...' : 'Optimize Profile'}</span>
            </button>
          </div>

          {linkedinResult ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-1">
                <span className="font-bold text-indigo-500 block">Optimized LinkedIn Headline:</span>
                <p className="font-semibold text-gray-900 dark:text-white">{linkedinResult.optimized_headline}</p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-1">
                <span className="font-bold text-indigo-500 block">Optimized About Section:</span>
                <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed">{linkedinResult.optimized_about}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-500 text-center py-12">Click 'Optimize Profile' to rewrite your headline and summary for LinkedIn.</p>
          )}
        </div>
      )}

      {/* CONTENT TAB 3: Career Roadmap */}
      {activeTab === 'roadmap' && (
        <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <h3 className="text-lg font-bold font-heading">12-Month Executive Career Roadmap</h3>
              <p className="text-xs text-gray-500">Path to Senior Principal Architect / Director</p>
            </div>
            <button
              onClick={handleCareerRoadmap}
              disabled={loading}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Building Roadmap...' : 'Generate Roadmap'}</span>
            </button>
          </div>

          {roadmapResult ? (
            <div className="space-y-4">
              {roadmapResult.map((phase, i) => (
                <div key={i} className="p-5 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border-l-4 border-l-indigo-500">
                  <div className="font-bold text-sm text-indigo-600 dark:text-indigo-400">{phase.phase}: {phase.focus}</div>
                  <ul className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
                    {phase.action_items?.map((item, j) => (
                      <li key={j}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 text-center py-12">Click 'Generate Roadmap' to create your customized 12-month engineering transition plan.</p>
          )}
        </div>
      )}

    </div>
  );
};
