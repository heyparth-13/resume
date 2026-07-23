import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { TEMPLATE_LIST } from '../components/templates/TemplateRenderer';
import { Layers, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export const TemplatesPage = () => {
  const { setTemplate } = useResume();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'ATS Friendly', 'Clean', 'Corporate', 'Creative', 'Engineering'];

  const filteredTemplates = filter === 'All' 
    ? TEMPLATE_LIST 
    : TEMPLATE_LIST.filter(t => t.category === filter || filter === 'All');

  const handleSelectTemplate = (id) => {
    setTemplate(id);
    navigate('/builder');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 text-xs font-bold">
          <Layers className="w-4 h-4" />
          <span>8 Production Design Templates</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading">
          Choose Your Professional Resume Template
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          All templates are 100% responsive, custom-styled, and built to pass automated ATS parsers.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === cat
                ? 'bg-brand-600 text-white shadow-md'
                : 'glass-card text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTemplates.map((tpl) => (
          <div key={tpl.id} className="glass-card p-5 rounded-3xl space-y-4 flex flex-col justify-between group hover:border-brand-500/50 transition-all duration-300 hover:shadow-2xl">
            
            <div className="space-y-3">
              {/* Visual Mini Resume Mockup Box */}
              <div className="h-64 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden relative border border-gray-200 dark:border-gray-700/80 p-3 shadow-inner group-hover:border-brand-500/60 transition-all">
                
                {/* Dynamic Mini Template Visual Representation */}
                {tpl.id === 'ats-professional' && (
                  <div className="h-full flex flex-col justify-between text-[6px] text-gray-700 dark:text-gray-300 font-sans">
                    <div className="text-center border-b border-blue-600 pb-1.5 space-y-0.5">
                      <div className="h-2 w-20 bg-blue-600 rounded mx-auto"></div>
                      <div className="h-1 w-28 bg-gray-400 rounded mx-auto"></div>
                    </div>
                    <div className="space-y-1.5 my-1">
                      <div className="h-1.5 w-12 bg-blue-600 rounded"></div>
                      <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-1 w-4/5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-14 bg-blue-600 rounded"></div>
                      <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-1 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                    <div className="flex gap-1 mt-1">
                      <span className="h-2 px-1 bg-blue-50 text-blue-600 rounded text-[5px] font-bold">ATS 100%</span>
                      <span className="h-2 px-1 bg-gray-100 dark:bg-gray-800 rounded text-[5px]">Single Col</span>
                    </div>
                  </div>
                )}

                {tpl.id === 'modern-minimal' && (
                  <div className="h-full flex flex-col justify-between border-l-2 border-teal-500 pl-2 text-[6px]">
                    <div className="space-y-1">
                      <div className="h-2.5 w-24 bg-teal-500 rounded"></div>
                      <div className="h-1 w-16 bg-gray-400 rounded"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 my-1">
                      <div className="col-span-2 space-y-1">
                        <div className="h-1.5 w-10 bg-teal-600 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-1 w-5/6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="space-y-1 border-l border-gray-200 dark:border-gray-700 pl-1">
                        <div className="h-1.5 w-6 bg-gray-500 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <div className="h-1.5 w-6 bg-teal-100 text-teal-700 rounded text-[5px]">Clean</div>
                      <div className="h-1.5 w-6 bg-teal-100 text-teal-700 rounded text-[5px]">Minimal</div>
                    </div>
                  </div>
                )}

                {tpl.id === 'executive' && (
                  <div className="h-full flex flex-col justify-between text-[6px]">
                    <div className="bg-slate-900 text-white p-1.5 -mx-3 -mt-3 rounded-t-xl space-y-0.5">
                      <div className="h-2 w-24 bg-amber-400 rounded"></div>
                      <div className="h-1 w-16 bg-slate-400 rounded"></div>
                    </div>
                    <div className="space-y-1.5 my-1">
                      <div className="h-1.5 w-14 bg-slate-900 dark:bg-slate-300 rounded"></div>
                      <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-1 w-4/5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-1 bg-amber-500/10 p-1 rounded">
                      <div className="h-1 bg-amber-500/40 rounded"></div>
                      <div className="h-1 bg-amber-500/40 rounded"></div>
                    </div>
                  </div>
                )}

                {tpl.id === 'creative' && (
                  <div className="h-full flex text-[6px] -m-3">
                    <div className="w-1/3 bg-purple-600 text-white p-2 flex flex-col justify-between">
                      <div className="w-6 h-6 rounded-full bg-white/20 mx-auto mb-1"></div>
                      <div className="h-1 w-full bg-white/40 rounded"></div>
                      <div className="h-1 w-3/4 bg-white/40 rounded"></div>
                      <div className="space-y-0.5 mt-2">
                        <div className="h-1 bg-purple-400 rounded"></div>
                        <div className="h-1 bg-purple-400 rounded"></div>
                      </div>
                    </div>
                    <div className="w-2/3 p-2 flex flex-col justify-between bg-white dark:bg-gray-900">
                      <div className="h-2 w-16 bg-purple-600 rounded"></div>
                      <div className="space-y-1">
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-1 w-4/5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                  </div>
                )}

                {tpl.id === 'corporate-classic' && (
                  <div className="h-full flex flex-col justify-between text-[6px] font-serif">
                    <div className="text-center border-b-2 border-double border-gray-800 dark:border-gray-200 pb-1">
                      <div className="h-2 w-24 bg-gray-900 dark:bg-gray-100 rounded mx-auto"></div>
                      <div className="h-1 w-32 bg-gray-400 rounded mx-auto mt-0.5"></div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-16 bg-gray-800 dark:bg-gray-200 rounded"></div>
                      <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-16 bg-gray-800 dark:bg-gray-200 rounded"></div>
                      <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </div>
                )}

                {tpl.id === 'tech-minimal' && (
                  <div className="h-full flex flex-col justify-between text-[6px] font-mono bg-slate-950 text-emerald-400 p-2 -m-3">
                    <div>
                      <div className="text-emerald-500 font-bold">&lt;Developer /&gt;</div>
                      <div className="text-gray-400 text-[5px]">const skills = ["React", "FastAPI"];</div>
                    </div>
                    <div className="border-t border-slate-800 pt-1 space-y-1">
                      <div className="h-1 w-20 bg-emerald-500/40 rounded"></div>
                      <div className="h-1 w-full bg-slate-800 rounded"></div>
                    </div>
                    <div className="flex gap-1 text-[4px]">
                      <span className="border border-emerald-500/40 px-1 rounded">[Git]</span>
                      <span className="border border-emerald-500/40 px-1 rounded">[Python]</span>
                    </div>
                  </div>
                )}

                {tpl.id === 'elegant-serif' && (
                  <div className="h-full flex flex-col justify-between text-[6px] bg-amber-50/40 dark:bg-gray-900 p-1 font-serif">
                    <div className="text-center border-b border-amber-800/30 pb-1">
                      <div className="h-2 w-20 bg-amber-900 dark:bg-amber-200 rounded mx-auto"></div>
                      <div className="h-1 w-24 bg-amber-700/50 rounded mx-auto mt-0.5"></div>
                    </div>
                    <div className="italic text-gray-500 text-[5px]">"Passionate researcher and writer..."</div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-12 bg-amber-900 dark:bg-amber-300 rounded"></div>
                      <div className="h-1 w-full bg-amber-900/10 dark:bg-gray-700 rounded"></div>
                    </div>
                  </div>
                )}

                {tpl.id === 'one-page-compact' && (
                  <div className="h-full flex flex-col justify-between text-[5px]">
                    <div className="flex justify-between border-b border-gray-300 pb-1">
                      <div className="h-2 w-16 bg-indigo-600 rounded"></div>
                      <div className="h-1 w-12 bg-gray-400 rounded"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <div className="space-y-1">
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                    <div className="h-1 w-full bg-indigo-100 dark:bg-indigo-900/40 rounded"></div>
                  </div>
                )}

                {/* Overlay Badge */}
                <span className="absolute top-2 right-2 bg-black/70 backdrop-blur-md text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {tpl.category}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-white text-xs font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    Select & Customize
                  </span>
                </div>

              </div>

              <div>
                <h3 className="text-base font-bold font-heading group-hover:text-brand-500 transition-colors">{tpl.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-1">{tpl.desc}</p>
              </div>
            </div>

            <button
              onClick={() => handleSelectTemplate(tpl.id)}
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-md hover:shadow-brand-500/20 flex items-center justify-center space-x-1.5"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        ))}
      </div>

    </div>
  );
};
