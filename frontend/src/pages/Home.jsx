import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, FileText, Search, Briefcase, BookOpen, Layers, 
  CheckCircle2, ArrowRight, ShieldCheck, Zap, Award, Star, 
  ChevronDown, Cpu, Download, Eye
} from 'lucide-react';
import { TEMPLATE_LIST } from '../components/templates/TemplateRenderer';

export const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const features = [
    {
      icon: Sparkles,
      title: "AI Executive Content Generator",
      desc: "Instant Google Gemini API integration writes bullet points with action verbs and metric quantifiable outcomes."
    },
    {
      icon: Search,
      title: "ATS Parser & Score Engine",
      desc: "PyMuPDF text extraction checks section structure, keyword density, and formatting against automated screeners."
    },
    {
      icon: Briefcase,
      title: "Job Description Matcher",
      desc: "Compare your resume against target job posts to extract missing keywords and receive tailored suggestions."
    },
    {
      icon: BookOpen,
      title: "AI Cover Letter Writer",
      desc: "Generate company-specific cover letters aligned with your resume experience and target job requirements."
    },
    {
      icon: Layers,
      title: "8 Production Templates",
      desc: "Switch between ATS Pro, Modern Minimal, Executive, Creative, Corporate, Tech Minimal, and Elegant Serif layouts."
    },
    {
      icon: Download,
      title: "High-Res PDF & DOCX Export",
      desc: "Export ReportLab pixel-perfect PDFs and python-docx Word documents retaining fonts, margins, and styling."
    }
  ];

  const faqs = [
    {
      q: "Do I need to sign up or log in to use ResumAI Pro?",
      a: "No! ResumAI Pro runs completely authentication-free. You can immediately create, analyze, edit, and download your resumes."
    },
    {
      q: "Are the downloaded PDF resumes ATS friendly?",
      a: "Yes. All 8 templates and PDF generation algorithms are structured to comply with standard ATS parsing systems like Greenhouse, Lever, and Workday."
    },
    {
      q: "How does the AI Resume Content generation work?",
      a: "Our backend connects to the Google Gemini API to analyze your job title, skills, and industry context, generating tailored executive bullets and summaries."
    },
    {
      q: "Can I download my resume in Word (.docx) format?",
      a: "Yes, both high-resolution PDF and fully editable Microsoft Word (.docx) formats are supported for instant download."
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        {/* Ambient Gradient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-600/30 via-purple-600/30 to-pink-500/20 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 animate-spin text-brand-500" />
            <span>Next-Gen AI Resume & ATS Engine • No Login Required</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading tracking-tight max-w-5xl mx-auto leading-tight"
          >
            Craft ATS-Winning Resumes with <span className="bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Gemini AI Precision</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Build professional resumes, analyze ATS compliance, match job descriptions, and export high-resolution PDFs & Word documents in seconds.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center items-center gap-4 pt-4"
          >
            <Link
              to="/builder"
              className="flex items-center space-x-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-purple-600 to-pink-600 hover:from-brand-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-brand-500/25 hover:scale-105 transition-all"
            >
              <FileText className="w-5 h-5" />
              <span>Create Resume Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/analyzer"
              className="flex items-center space-x-2 px-8 py-4 rounded-2xl glass-panel text-gray-900 dark:text-white font-bold text-sm hover:bg-gray-100 dark:hover:bg-gray-800/80 transition-all border border-gray-300 dark:border-gray-700"
            >
              <Search className="w-5 h-5 text-brand-500" />
              <span>Upload & Analyze Resume</span>
            </Link>
          </motion.div>

          {/* Social Proof badges */}
          <div className="pt-8 flex flex-wrap justify-center items-center gap-8 text-xs font-semibold text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Free & No Sign-up</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Google Gemini AI</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>ATS Parser Compliant</span>
            </div>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Resumes Generated", val: "50,000+" },
            { label: "Average ATS Score Bump", val: "+42%" },
            { label: "ATS Templates", val: "8 Layouts" },
            { label: "AI Bullet Optimization", val: "< 2 Seconds" }
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading bg-gradient-to-r from-brand-500 to-purple-500 bg-clip-text text-transparent">
                {stat.val}
              </div>
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold font-heading">Everything You Need to Land Your Next Role</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive suite of AI tools designed for modern software engineers, product managers, designers, and executives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="glass-card p-8 rounded-3xl space-y-4 hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-500">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-heading">{feat.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* TEMPLATE SHOWCASE preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 dark:border-gray-800 pb-4">
          <div>
            <h2 className="text-2xl font-bold font-heading">8 Professional ATS-Friendly Templates</h2>
            <p className="text-xs text-gray-500">Instant layout switching preserving all your content.</p>
          </div>
          <Link to="/templates" className="text-xs font-bold text-brand-500 flex items-center space-x-1 hover:underline mt-2 md:mt-0">
            <span>Explore All 8 Templates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEMPLATE_LIST.slice(0, 4).map((tpl) => (
            <div key={tpl.id} className="glass-card p-5 rounded-2xl space-y-3 group">
              <div className="h-44 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center p-4 border border-dashed border-gray-300 dark:border-gray-700">
                <FileText className="w-10 h-10 text-brand-500 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-sm font-bold">{tpl.name}</h4>
                <p className="text-[11px] text-gray-500">{tpl.desc}</p>
              </div>
              <Link to="/builder" className="block text-center w-full py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-brand-500 hover:text-white text-xs font-semibold transition-colors">
                Use Template
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold font-heading">Frequently Asked Questions</h2>
          <p className="text-xs text-gray-500">Everything you need to know about using ResumAI Pro.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="glass-card rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 cursor-pointer"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="p-5 flex justify-between items-center font-bold text-sm">
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </div>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-10 md:p-16 text-center space-y-6 bg-gradient-to-r from-brand-900/40 via-purple-900/40 to-pink-900/40 border border-brand-500/30">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
            Ready to Build Your Winning Resume?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Get started immediately without credit cards, registration, or logins.
          </p>
          <div className="pt-2">
            <Link
              to="/builder"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-pink-500 hover:from-brand-600 hover:to-pink-600 text-white font-bold text-sm shadow-xl shadow-brand-500/30 hover:scale-105 transition-all"
            >
              <Sparkles className="w-5 h-5" />
              <span>Launch AI Resume Builder</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
