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
            <span>Best AI Resume Builder & Analyzer • No Login Required</span>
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
            <div key={tpl.id} className="glass-card p-5 rounded-2xl space-y-3 group hover:border-brand-500/50 transition-all duration-300 hover:shadow-xl flex flex-col justify-between">
              
              <div className="space-y-3">
                {/* Visual Mini Resume Mockup Box */}
                <div className="h-48 bg-white dark:bg-gray-900 rounded-xl overflow-hidden relative border border-gray-200 dark:border-gray-700/80 p-2.5 shadow-inner group-hover:border-brand-500/60 transition-all">
                  
                  {tpl.id === 'ats-professional' && (
                    <div className="h-full flex flex-col justify-between text-[5px] text-gray-700 dark:text-gray-300 font-sans">
                      <div className="text-center border-b border-blue-600 pb-1 space-y-0.5">
                        <div className="h-1.5 w-16 bg-blue-600 rounded mx-auto"></div>
                        <div className="h-1 w-20 bg-gray-400 rounded mx-auto"></div>
                      </div>
                      <div className="space-y-1 my-1">
                        <div className="h-1 w-10 bg-blue-600 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-1 w-4/5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1 w-12 bg-blue-600 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="flex gap-1 mt-0.5">
                        <span className="h-1.5 px-1 bg-blue-50 text-blue-600 rounded text-[4px] font-bold">ATS 100%</span>
                      </div>
                    </div>
                  )}

                  {tpl.id === 'modern-minimal' && (
                    <div className="h-full flex flex-col justify-between border-l-2 border-teal-500 pl-1.5 text-[5px]">
                      <div className="space-y-0.5">
                        <div className="h-2 w-20 bg-teal-500 rounded"></div>
                        <div className="h-1 w-12 bg-gray-400 rounded"></div>
                      </div>
                      <div className="grid grid-cols-3 gap-1 my-1">
                        <div className="col-span-2 space-y-1">
                          <div className="h-1 w-8 bg-teal-600 rounded"></div>
                          <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                        <div className="space-y-1 border-l border-gray-200 dark:border-gray-700 pl-1">
                          <div className="h-1 w-5 bg-gray-500 rounded"></div>
                          <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <div className="h-1 w-5 bg-teal-100 text-teal-700 rounded text-[4px]">Clean</div>
                      </div>
                    </div>
                  )}

                  {tpl.id === 'executive' && (
                    <div className="h-full flex flex-col justify-between text-[5px]">
                      <div className="bg-slate-900 text-white p-1 -mx-2.5 -mt-2.5 rounded-t-lg space-y-0.5">
                        <div className="h-1.5 w-20 bg-amber-400 rounded"></div>
                        <div className="h-1 w-12 bg-slate-400 rounded"></div>
                      </div>
                      <div className="space-y-1 my-1">
                        <div className="h-1 w-12 bg-slate-900 dark:bg-slate-300 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="grid grid-cols-2 gap-1 bg-amber-500/10 p-0.5 rounded">
                        <div className="h-1 bg-amber-500/40 rounded"></div>
                        <div className="h-1 bg-amber-500/40 rounded"></div>
                      </div>
                    </div>
                  )}

                  {tpl.id === 'creative' && (
                    <div className="h-full flex text-[5px] -m-2.5">
                      <div className="w-1/3 bg-purple-600 text-white p-1.5 flex flex-col justify-between">
                        <div className="w-4 h-4 rounded-full bg-white/20 mx-auto mb-0.5"></div>
                        <div className="h-0.5 w-full bg-white/40 rounded"></div>
                        <div className="h-0.5 w-3/4 bg-white/40 rounded"></div>
                      </div>
                      <div className="w-2/3 p-1.5 flex flex-col justify-between bg-white dark:bg-gray-900">
                        <div className="h-1.5 w-12 bg-purple-600 rounded"></div>
                        <div className="space-y-0.5">
                          <div className="h-0.5 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                          <div className="h-0.5 w-4/5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  <span className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur-md text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                    {tpl.category}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold group-hover:text-brand-500 transition-colors">{tpl.name}</h4>
                  <p className="text-[11px] text-gray-500 leading-snug mt-0.5">{tpl.desc}</p>
                </div>
              </div>

              <Link to="/builder" className="block text-center w-full py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-sm">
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
