import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { bonusApi } from '../services/api';
import { Rocket, Sparkles, MessageSquare, Linkedin, MapPin, RefreshCw, CheckCircle2, Briefcase } from 'lucide-react';

// Dynamic Fallback Generators
const getInterviewPrep = (role = 'Software Engineer', skills = []) => {
  const skillsText = skills.length > 0 ? skills.slice(0, 4).join(', ') : 'core domain skills';
  return [
    {
      question: `Describe a complex architectural or technical challenge you faced as a ${role} and how you solved it.`,
      tip: `Use the STAR method (Situation, Task, Action, Result). Highlight your direct role as a ${role}, key technical choices with ${skillsText}, and quantifiable metrics (e.g. 35% latency drop, 99.9% uptime).`
    },
    {
      question: `How do you approach performance diagnostics, code profiling, and bottleneck resolution in ${role} applications?`,
      tip: `Detail diagnostic APM tools, query profiling, caching strategies (Redis/CDN), and system architectural trade-offs specific to ${role} workflows.`
    },
    {
      question: `Tell me about a technical disagreement or trade-off decision you managed with stakeholders while working as a ${role}.`,
      tip: "Focus on active listening, benchmark testing, data-driven decisions, and maintaining team alignment under tight deadlines."
    },
    {
      question: `How do you enforce code quality, automated testing, and zero-downtime CI/CD deployments in a ${role} team?`,
      tip: "Discuss unit/integration test coverage, blue-green or canary deployment strategies, automated rollback criteria, and security checks."
    },
    {
      question: `How do you evaluate and integrate new AI models or technical frameworks into a ${role} tech stack?`,
      tip: "Explain proof-of-concept validation, risk mitigation, developer documentation, backward compatibility, and incremental rollout."
    }
  ];
};

const getLinkedInOpt = (headline = 'Full Stack Engineer', summary = '') => {
  const cleanTitle = headline.trim() || 'Software Engineer';
  return {
    optimized_headline: `Senior ${cleanTitle} | Building Scalable High-Performance Systems | Tech Innovator & Speaker`,
    optimized_about: `🚀 Results-driven ${cleanTitle} with a proven track record of architecting modern applications, optimizing system throughput, and delivering high-value business impact.\n\n${summary ? `Background Highlights:\n${summary.slice(0, 200)}...\n\n` : ''}Key Technical Focus & Strengths:\n• ${cleanTitle} System Design & API Architecture\n• High-Availability Infrastructure & Performance Optimization\n• Technical Leadership & Agile Execution\n\nContact me to connect on exciting engineering and product initiatives!`,
    search_keywords: [cleanTitle, "System Architecture", "Full Stack", "Cloud Infrastructure", "Performance Optimization", "Agile Leadership", "API Design"]
  };
};

const getCareerRoadmap = (currentRole = 'Software Developer', targetRole = 'Engineering Leader') => {
  const current = currentRole.trim() || 'Software Developer';
  const target = targetRole.trim() || 'Principal Architect';

  return [
    {
      phase: `Months 1-3: Technical Mastery & Core Transition from ${current} to ${target}`,
      focus: `Master high-level architectural patterns and domain competencies required for ${target}`,
      action_items: [
        `Deep-dive into advanced system design and infrastructure standards expected of a ${target}`,
        `Lead technical design reviews and mentor engineers in your current ${current} responsibilities`,
        `Complete key cloud architecture or enterprise certifications relevant to ${target}`
      ]
    },
    {
      phase: `Months 4-6: Cross-Functional Leadership & Standards Enforcement`,
      focus: `Expand technical influence across teams and establish engineering best practices`,
      action_items: [
        `Institute automated testing pipelines, CI/CD automation, and RFC code review standards`,
        `Collaborate closely with Product and Business leaders to align technical roadmaps for ${target}`,
        `Author technical design docs and present 2 internal architecture tech talks`
      ]
    },
    {
      phase: `Months 7-9: Operational Excellence & Strategic Innovation`,
      focus: `Drive organizational performance optimizations and infrastructure scale`,
      action_items: [
        `Lead major cloud cost optimization or latency reduction initiative with measurable KPI gains`,
        `Represent engineering in executive resource planning and technological roadmap sessions`,
        `Engage with the tech community via open-source contributions or tech conference talks`
      ]
    },
    {
      phase: `Months 10-12: Strategic Positioning & Transition to ${target}`,
      focus: `Final interview preparation and securing high-visibility ${target} roles`,
      action_items: [
        `Optimize resume, portfolio, and executive LinkedIn profile highlighting readiness for ${target}`,
        `Connect with executive search recruiters and target high-growth opportunities for ${target}`,
        `Execute high-leverage technical and behavioral leadership interviews`
      ]
    }
  ];
};

const getPortfolioGen = (role = 'Full Stack Developer', skills = []) => {
  const cleanRole = role.trim() || 'Full Stack Engineer';
  const skillList = skills.length > 0 ? skills.slice(0, 3) : ['React', 'FastAPI', 'PostgreSQL'];

  return [
    {
      title: `Real-time ${cleanRole} Analytics Workspace`,
      description: `A high-throughput interactive dashboard and workspace tailored for ${cleanRole} operations with real-time data streaming.`,
      tech_stack: [...skillList, 'WebSockets', 'Redis'],
      features: ['Live data sync and stream processing', 'Interactive canvas visualizer', 'Session recording & SVG export']
    },
    {
      title: `AI-Powered Automated ${cleanRole} Workflow Assistant`,
      description: `An intelligent automation pipeline that processes unstructured inputs and generates tailored insights for ${cleanRole} tasks.`,
      tech_stack: ['Python', 'FastAPI', 'Elasticsearch', 'Docker'],
      features: ['High-performance async API processing', 'Real-time anomaly & insights detection', 'Instant Slack & Webhook integrations']
    },
    {
      title: `Decoupled Microservices Platform for ${cleanRole} Teams`,
      description: `A distributed microservices architecture demonstrating enterprise-grade queue management, resilience, and API gateway routing.`,
      tech_stack: ['Kubernetes', 'Docker', 'PostgreSQL', 'RabbitMQ'],
      features: ['Distributed transaction management', 'Real-time inventory/resource queue', 'OAuth2 & API Gateway security']
    }
  ];
};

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
  const userRole = resumeData.experience?.[0]?.title || 'Software Engineer';
  const userSkills = Object.values(resumeData.skills || {}).flat();

  const [interviewRole, setInterviewRole] = useState(userRole);
  const [linkedinHeadline, setLinkedinHeadline] = useState(userRole);
  const [targetRole, setTargetRole] = useState('Engineering Director / Principal Architect');
  const [portfolioRole, setPortfolioRole] = useState(userRole);

  // Dynamic initial states
  const [interviewResult, setInterviewResult] = useState(() => getInterviewPrep(userRole, userSkills));
  const [linkedinResult, setLinkedinResult] = useState(() => getLinkedInOpt(userRole, resumeData.summary));
  const [roadmapResult, setRoadmapResult] = useState(() => getCareerRoadmap(userRole, 'Engineering Director / Principal Architect'));
  const [portfolioResult, setPortfolioResult] = useState(() => getPortfolioGen(userRole, userSkills));

  // Handlers
  const handleInterviewPrep = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.interviewPrep({
        job_title: interviewRole,
        skills: userSkills
      });
      const data = res.data?.content || res.data;
      const questions = data?.questions || (Array.isArray(data) ? data : null);
      if (questions && questions.length > 0) {
        setInterviewResult(questions);
      } else {
        setInterviewResult(getInterviewPrep(interviewRole, userSkills));
      }
    } catch (e) {
      console.warn("Backend interview prep error, generating dynamic fallback:", e);
      setInterviewResult(getInterviewPrep(interviewRole, userSkills));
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
        setLinkedinResult(getLinkedInOpt(linkedinHeadline, resumeData.summary));
      }
    } catch (e) {
      console.warn("Backend linkedin optimizer error, generating dynamic fallback:", e);
      setLinkedinResult(getLinkedInOpt(linkedinHeadline, resumeData.summary));
    } finally {
      setLoading(false);
    }
  };

  const handleCareerRoadmap = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.careerRoadmap({
        current_role: userRole,
        target_role: targetRole
      });
      const data = res.data?.content || res.data;
      const roadmap = data?.roadmap || (Array.isArray(data) ? data : null);
      if (roadmap && roadmap.length > 0) {
        setRoadmapResult(roadmap);
      } else {
        setRoadmapResult(getCareerRoadmap(userRole, targetRole));
      }
    } catch (e) {
      console.warn("Backend roadmap error, generating dynamic fallback:", e);
      setRoadmapResult(getCareerRoadmap(userRole, targetRole));
    } finally {
      setLoading(false);
    }
  };

  const handlePortfolioGen = async () => {
    try {
      setLoading(true);
      const res = await bonusApi.portfolioGenerator({
        job_title: portfolioRole,
        skills: userSkills
      });
      const data = res.data?.content || res.data;
      const projects = data?.projects || (Array.isArray(data) ? data : null);
      if (projects && projects.length > 0) {
        setPortfolioResult(projects);
      } else {
        setPortfolioResult(getPortfolioGen(portfolioRole, userSkills));
      }
    } catch (e) {
      console.warn("Backend portfolio generator error, generating dynamic fallback:", e);
      setPortfolioResult(getPortfolioGen(portfolioRole, userSkills));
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
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none w-64"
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

          <div className="space-y-4">
            {interviewResult.map((q, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl space-y-2 border border-gray-200 dark:border-gray-700/80">
                <div className="font-bold text-xs text-indigo-600 dark:text-indigo-400">Q{i + 1}: {q.question}</div>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">💡 <b>Answer Tip:</b> {q.tip}</p>
              </div>
            ))}
          </div>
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
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none w-64"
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
                  className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold border border-gray-300 dark:border-gray-700 outline-none w-64"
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
            {portfolioResult.map((proj, i) => (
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
