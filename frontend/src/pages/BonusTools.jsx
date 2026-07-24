import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { bonusApi } from '../services/api';
import { Rocket, Sparkles, MessageSquare, Linkedin, MapPin, RefreshCw, CheckCircle2, Target, Briefcase } from 'lucide-react';

export const BonusTools = () => {
  const { resumeData } = useResume();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'interview';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);
  
  // Custom Inputs
  const [interviewRole, setInterviewRole] = useState(resumeData.experience?.[0]?.title || 'Software Engineer');
  const [linkedinHeadline, setLinkedinHeadline] = useState(resumeData.experience?.[0]?.title || 'Full Stack Software Engineer');
  const [targetRole, setTargetRole] = useState('Engineering Director / Principal Architect');
  const [portfolioRole, setPortfolioRole] = useState(resumeData.experience?.[0]?.title || 'Full Stack Developer');

  // Results (Pre-populated with rich defaults for instant user value)
  const [interviewResult, setInterviewResult] = useState(defaultInterview);
  const [linkedinResult, setLinkedinResult] = useState(defaultLinkedin);
  const [roadmapResult, setRoadmapResult] = useState(defaultRoadmap);
  const [portfolioResult, setPortfolioResult] = useState(defaultPortfolio);

  // Handlers
  const handleInterviewPrep = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.interviewPrep({
        job_title: interviewRole,
        skills: Object.values(resumeData.skills || {}).flat()
      });
      const data = res.data?.content || res.data;
      const questions = data?.questions || (Array.isArray(data) ? data : null);
      if (questions && questions.length > 0) {
        setInterviewResult(questions);
      } else {
        setInterviewResult(defaultInterview);
      }
    } catch (e) {
      console.warn("Backend interview prep error, using default:", e);
      setInterviewResult(defaultInterview);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkedInOpt = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.linkedInOpt({
        summary: resumeData.summary || 'Senior Engineer building scalable web solutions.',
        headline: linkedinHeadline
      });
      const data = res.data?.content || res.data;
      if (data?.optimized_headline) {
        setLinkedinResult(data);
      } else {
        setLinkedinResult(defaultLinkedin);
      }
    } catch (e) {
      console.warn("Backend linkedin optimizer error, using default:", e);
      setLinkedinResult(defaultLinkedin);
    } finally {
      setLoading(false);
    }
  };

  const handleCareerRoadmap = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.careerRoadmap({
        current_role: resumeData.experience?.[0]?.title || 'Software Developer',
        target_role: targetRole
      });
      const data = res.data?.content || res.data;
      const roadmap = data?.roadmap || (Array.isArray(data) ? data : null);
      if (roadmap && roadmap.length > 0) {
        setRoadmapResult(roadmap);
      } else {
        setRoadmapResult(defaultRoadmap);
      }
    } catch (e) {
      console.warn("Backend roadmap error, using default:", e);
      setRoadmapResult(defaultRoadmap);
    } finally {
      setLoading(false);
    }
  };

  const handlePortfolioGen = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.portfolioGenerator({
        job_title: portfolioRole,
        skills: Object.values(resumeData.skills || {}).flat()
      });
      const data = res.data?.content || res.data;
      const projects = data?.projects || (Array.isArray(data) ? data : null);
      if (projects && projects.length > 0) {
        setPortfolioResult(projects);
      } else {
        setPortfolioResult(defaultPortfolio);
      }
    } catch (e) {
      console.warn("Backend portfolio generator error, using default:", e);
      setPortfolioResult(defaultPortfolio);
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
      <div className="flex flex-wrap justify-center gap-3">
        {[
          { id: 'interview', name: 'AI Interview Questions', icon: MessageSquare },
          { id: 'linkedin', name: 'LinkedIn Optimizer', icon: Linkedin },
          { id: 'roadmap', name: 'Career Roadmap Generator', icon: MapPin },
          { id: 'portfolio', name: 'Portfolio Generator', icon: Briefcase }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'glass-card text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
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
        <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 max-w-4xl mx-auto border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
            <div className="space-y-1 w-full sm:w-auto">
              <h3 className="text-lg font-bold font-heading">AI Technical & Behavioral Questions</h3>
              <div className="flex items-center space-x-2">
                <label className="text-xs text-gray-500">Target Role:</label>
                <input
                  type="text"
                  value={interviewRole}
                  onChange={(e) => setInterviewRole(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none"
                />
              </div>
            </div>
            <button
              onClick={handleInterviewPrep}
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Generating...' : 'Generate Questions'}</span>
            </button>
          </div>

          {interviewResult ? (
            <div className="space-y-4">
              {interviewResult.map((q, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border border-gray-200 dark:border-gray-700/80">
                  <div className="font-bold text-xs text-indigo-600 dark:text-indigo-400">Q{i + 1}: {q.question}</div>
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">💡 <b>Answer Tip:</b> {q.tip}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <MessageSquare className="w-10 h-10 text-indigo-500 mx-auto animate-bounce" />
              <p className="text-xs text-gray-500">Click 'Generate Questions' to receive tailored technical & behavioral interview prep.</p>
            </div>
          )}
        </div>
      )}

      {/* CONTENT TAB 2: LinkedIn Optimizer */}
      {activeTab === 'linkedin' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 max-w-4xl mx-auto border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
            <div className="space-y-1 w-full sm:w-auto">
              <h3 className="text-lg font-bold font-heading">LinkedIn Profile Optimization</h3>
              <div className="flex items-center space-x-2">
                <label className="text-xs text-gray-500">Headline Title:</label>
                <input
                  type="text"
                  value={linkedinHeadline}
                  onChange={(e) => setLinkedinHeadline(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none"
                />
              </div>
            </div>
            <button
              onClick={handleLinkedInOpt}
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Optimizing...' : 'Optimize Profile'}</span>
            </button>
          </div>

          {linkedinResult ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-1 border border-gray-200 dark:border-gray-700">
                <span className="font-bold text-indigo-500 block">Optimized LinkedIn Headline:</span>
                <p className="font-semibold text-gray-900 dark:text-white">{linkedinResult.optimized_headline}</p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-1 border border-gray-200 dark:border-gray-700">
                <span className="font-bold text-indigo-500 block">Optimized About Section:</span>
                <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed">{linkedinResult.optimized_about}</p>
              </div>

              {linkedinResult.search_keywords && (
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border border-gray-200 dark:border-gray-700">
                  <span className="font-bold text-indigo-500 block">Recruiter Search Keywords:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {linkedinResult.search_keywords.map((kw, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 font-semibold text-[10px]">
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Linkedin className="w-10 h-10 text-indigo-500 mx-auto" />
              <p className="text-xs text-gray-500">Click 'Optimize Profile' to rewrite your headline and summary for recruiter search visibility.</p>
            </div>
          )}
        </div>
      )}

      {/* CONTENT TAB 3: Career Roadmap */}
      {activeTab === 'roadmap' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 max-w-4xl mx-auto border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
            <div className="space-y-1.5 w-full sm:w-auto">
              <h3 className="text-lg font-bold font-heading">12-Month Executive Career Roadmap</h3>
              <div className="flex items-center space-x-2">
                <label className="text-xs text-gray-500">Target Role Goal:</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior Principal Architect"
                  className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none w-64"
                />
              </div>
            </div>
            <button
              onClick={handleCareerRoadmap}
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Building Roadmap...' : 'Generate Roadmap'}</span>
            </button>
          </div>

          {roadmapResult ? (
            <div className="space-y-4">
              {roadmapResult.map((phase, i) => (
                <div key={i} className="p-5 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border-l-4 border-l-indigo-500 border-gray-200 dark:border-gray-700/60 shadow-sm">
                  <div className="font-bold text-sm text-indigo-600 dark:text-indigo-400">{phase.phase || `Phase ${i+1}`}: {phase.focus}</div>
                  <ul className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300 pt-1">
                    {phase.action_items?.map((item, j) => (
                      <li key={j} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <MapPin className="w-10 h-10 text-indigo-500 mx-auto" />
              <p className="text-xs text-gray-500">Click 'Generate Roadmap' to create your customized 12-month engineering transition plan.</p>
            </div>
          )}
        </div>
      )}

      {/* CONTENT TAB 4: Portfolio Generator */}
      {activeTab === 'portfolio' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 max-w-4xl mx-auto border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
            <div className="space-y-1.5 w-full sm:w-auto">
              <h3 className="text-lg font-bold font-heading">AI Portfolio Project Generator</h3>
              <div className="flex items-center space-x-2">
                <label className="text-xs text-gray-500">Target Tech Role:</label>
                <input
                  type="text"
                  value={portfolioRole}
                  onChange={(e) => setPortfolioRole(e.target.value)}
                  placeholder="e.g. Full Stack Engineer"
                  className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none w-60"
                />
              </div>
            </div>
            <button
              onClick={handlePortfolioGen}
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Generating...' : 'Generate Projects'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(portfolioResult || defaultPortfolio).map((proj, i) => (
              <div key={i} className="p-5 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-3 border border-gray-200 dark:border-gray-700/80 hover:border-indigo-500/50 transition-colors">
                <h4 className="font-bold text-sm text-indigo-600 dark:text-indigo-400">{proj.title}</h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{proj.description}</p>
                
                {proj.features && (
                  <div className="space-y-1.5 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Key Features</span>
                    <ul className="space-y-1">
                      {proj.features.map((feat, j) => (
                        <li key={j} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-[11px] text-gray-600 dark:text-gray-400">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {proj.tech_stack && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tech_stack.map((tech, j) => (
                      <span key={j} className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-semibold text-[10px]">
                        #{tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
