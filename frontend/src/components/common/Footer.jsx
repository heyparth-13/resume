import React from 'react';
import { Sparkles, Heart, Github, Twitter, Linkedin, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-950/50 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-purple-600 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-white dark:bg-gray-950 rounded-[6px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                </div>
              </div>
              <span className="text-lg font-bold font-heading bg-gradient-to-r from-brand-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                ResumAI Pro
              </span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              Production-ready AI-powered resume builder, ATS analyzer, and career acceleration platform. Built with Python FastAPI & React.
            </p>
            <div className="flex items-center space-x-3 text-gray-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors"><Github className="w-4 h-4" /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 mb-4">Core Platform</h4>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
              <li><Link to="/builder" className="hover:text-brand-500 transition-colors">AI Resume Builder</Link></li>
              <li><Link to="/analyzer" className="hover:text-brand-500 transition-colors">ATS Resume Analyzer</Link></li>
              <li><Link to="/job-match" className="hover:text-brand-500 transition-colors">Job Description Matcher</Link></li>
              <li><Link to="/cover-letter" className="hover:text-brand-500 transition-colors">AI Cover Letter Generator</Link></li>
              <li><Link to="/templates" className="hover:text-brand-500 transition-colors">8 Premium Templates</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 mb-4">Bonus Tools</h4>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
              <li><Link to="/bonus-tools?tab=interview" className="hover:text-brand-500 transition-colors">AI Interview Prep</Link></li>
              <li><Link to="/bonus-tools?tab=linkedin" className="hover:text-brand-500 transition-colors">LinkedIn Optimizer</Link></li>
              <li><Link to="/bonus-tools?tab=roadmap" className="hover:text-brand-500 transition-colors">Career Roadmap Generator</Link></li>
              <li><Link to="/bonus-tools?tab=portfolio" className="hover:text-brand-500 transition-colors">Portfolio Generator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 mb-4">Architecture</h4>
            <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-yellow-500" />
                <span>Backend: FastAPI + Python 3.12</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-3.5 h-3.5 text-brand-500" />
                <span>AI: Google Gemini API Integration</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                <span>Frontend: React + Vite + Tailwind</span>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200/40 dark:border-gray-800/40 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ResumAI Pro. Open Source Production Suite. No authentication required.</p>
          <div className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for Developers & Job Seekers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
