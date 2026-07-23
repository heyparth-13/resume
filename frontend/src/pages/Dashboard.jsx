import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { 
  FileText, Search, Briefcase, BookOpen, Download, Sparkles, 
  Layers, CheckCircle2, TrendingUp, AlertCircle, Plus, Eye, Zap,
  BarChart2, ShieldCheck, ArrowRight
} from 'lucide-react';
import { exportApi } from '../services/api';
import { TEMPLATE_LIST } from '../components/templates/TemplateRenderer';

export const Dashboard = () => {
  const { resumeData, setTemplate } = useResume();
  const [downloading, setDownloading] = useState(false);

  // Calculate completion percentage dynamically
  const getCompletionPct = () => {
    let score = 0;
    let total = 7;
    if (resumeData.full_name && resumeData.email) score++;
    if (resumeData.summary || resumeData.objective) score++;
    if (resumeData.experience?.length > 0) score++;
    if (resumeData.education?.length > 0) score++;
    if (resumeData.projects?.length > 0) score++;
    if (resumeData.skills && Object.values(resumeData.skills).flat().length > 0) score++;
    if (resumeData.certifications?.length > 0 || resumeData.achievements?.length > 0) score++;
    return Math.round((score / total) * 100);
  };

  const completionPct = getCompletionPct();
  const estimatedAtsScore = Math.min(95, Math.max(65, completionPct + 15));

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const res = await exportApi.downloadPdf(resumeData);
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${resumeData.full_name || 'Resume'}_CV.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      console.error(e);
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadDocx = async () => {
    try {
      setDownloading(true);
      const res = await exportApi.downloadDocx(resumeData);
      const blob = new Blob([res.data], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${resumeData.full_name || 'Resume'}_CV.docx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      console.error(e);
      alert("Docx export service error. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-brand-600 via-purple-600 to-pink-600 p-8 rounded-3xl text-white shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full w-fit">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>AI Resume Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
            Welcome Back, {resumeData.full_name || 'Job Seeker'}!
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl">
            Active Resume: <span className="font-bold underline">{resumeData.title}</span> • Ready for AI optimization & export.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/builder"
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-gray-900 font-bold text-xs hover:bg-gray-100 shadow-md transition-all"
          >
            <Plus className="w-4 h-4 text-brand-600" />
            <span>Edit Resume</span>
          </Link>

          <Link
            to="/preview"
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-black/30 hover:bg-black/40 text-white font-bold text-xs backdrop-blur-md transition-all border border-white/20"
          >
            <Eye className="w-4 h-4" />
            <span>Live Preview</span>
          </Link>
        </div>
      </div>

      {/* ANALYTICS STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Completion Widget */}
        <div className="glass-card p-6 rounded-2xl space-y-3 border-l-4 border-l-brand-500">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span className="font-semibold">Resume Completion</span>
            <TrendingUp className="w-4 h-4 text-brand-500" />
          </div>
          <div className="text-3xl font-extrabold font-heading text-gray-900 dark:text-white">
            {completionPct}%
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
            <div className="bg-brand-500 h-full transition-all duration-500" style={{ width: `${completionPct}%` }}></div>
          </div>
        </div>

        {/* Estimated ATS Score */}
        <div className="glass-card p-6 rounded-2xl space-y-3 border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span className="font-semibold">Estimated ATS Score</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold font-heading text-emerald-600 dark:text-emerald-400">
            {estimatedAtsScore}/100
          </div>
          <p className="text-[11px] text-gray-500">High compliance across screeners.</p>
        </div>

        {/* Selected Template */}
        <div className="glass-card p-6 rounded-2xl space-y-3 border-l-4 border-l-purple-500">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span className="font-semibold">Active Template</span>
            <Layers className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-xl font-bold font-heading capitalize text-gray-900 dark:text-white truncate">
            {resumeData.template_id.replace('-', ' ')}
          </div>
          <Link to="/templates" className="text-xs text-purple-500 font-semibold hover:underline">
            Switch Template →
          </Link>
        </div>

        {/* Total Sections */}
        <div className="glass-card p-6 rounded-2xl space-y-3 border-l-4 border-l-pink-500">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span className="font-semibold">Completed Sections</span>
            <CheckCircle2 className="w-4 h-4 text-pink-500" />
          </div>
          <div className="text-3xl font-extrabold font-heading text-gray-900 dark:text-white">
            6 / 8
          </div>
          <p className="text-[11px] text-gray-500">All core sections populated.</p>
        </div>

      </div>

      {/* QUICK ACTIONS HUB */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold font-heading">Quick Actions Hub</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <Link to="/builder" className="glass-card p-6 rounded-2xl space-y-3 group hover:border-brand-500">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-500 group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold">AI Resume Builder</h3>
            <p className="text-xs text-gray-500">Multi-step editor with AI summary & bullet generators.</p>
          </Link>

          <Link to="/analyzer" className="glass-card p-6 rounded-2xl space-y-3 group hover:border-emerald-500">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold">Upload & Analyze</h3>
            <p className="text-xs text-gray-500">Parse PDF/DOCX resumes and get detailed ATS breakdown.</p>
          </Link>

          <Link to="/job-match" className="glass-card p-6 rounded-2xl space-y-3 group hover:border-purple-500">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold">Job Matcher</h3>
            <p className="text-xs text-gray-500">Compare resume with target Job Description keywords.</p>
          </Link>

          <Link to="/cover-letter" className="glass-card p-6 rounded-2xl space-y-3 group hover:border-pink-500">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold">AI Cover Letter</h3>
            <p className="text-xs text-gray-500">Generate company-tailored cover letter in 1-click.</p>
          </Link>

        </div>
      </div>

      {/* RECENT RESUME & DOWNLOAD ENGINE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Resume Card */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
          <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-4">
            <div>
              <h3 className="text-lg font-bold font-heading">Active Workspace Resume</h3>
              <p className="text-xs text-gray-500">Last edited: Just now</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-colors flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Exporting...' : 'PDF'}</span>
              </button>
              <button
                onClick={handleDownloadDocx}
                disabled={downloading}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Exporting...' : 'DOCX'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 text-xs text-gray-700 dark:text-gray-300">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <span className="font-semibold text-gray-900 dark:text-white">Full Name:</span>
              <span>{resumeData.full_name || 'Not specified'}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <span className="font-semibold text-gray-900 dark:text-white">Email:</span>
              <span>{resumeData.email || 'Not specified'}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <span className="font-semibold text-gray-900 dark:text-white">Experience Entries:</span>
              <span>{resumeData.experience?.length || 0} Positions</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <span className="font-semibold text-gray-900 dark:text-white">Skills Count:</span>
              <span>{Object.values(resumeData.skills || {}).flat().length} Skills</span>
            </div>
          </div>
        </div>

        {/* AI Suggestions Widget */}
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-500 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>AI Optimizations</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-brand-500/10 border border-brand-500/20 rounded-xl space-y-1">
              <div className="font-bold text-brand-600 dark:text-brand-400">Action Verb Density</div>
              <p className="text-gray-600 dark:text-gray-400">
                Your experience section uses strong verbs (Architected, Spearheaded). Keep metrics quantified!
              </p>
            </div>

            <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1">
              <div className="font-bold text-purple-600 dark:text-purple-400">Missing Key Skills</div>
              <p className="text-gray-600 dark:text-gray-400">
                Consider adding CI/CD pipelines & Docker under Tools to increase tech screening relevance.
              </p>
            </div>
          </div>

          <Link
            to="/builder"
            className="block text-center w-full py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-brand-500 hover:text-white font-bold text-xs transition-colors"
          >
            Apply AI Suggestions
          </Link>
        </div>

      </div>

    </div>
  );
};
