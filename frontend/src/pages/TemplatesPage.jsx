import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { TEMPLATE_LIST } from '../components/templates/TemplateRenderer';
import { Layers, FileText, CheckCircle2, ArrowRight, Eye, Sparkles, X, Target, Layout } from 'lucide-react';

export const TemplatesPage = () => {
  const { setTemplate } = useResume();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [selectedPreview, setSelectedPreview] = useState(null);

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
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 text-xs font-bold shadow-sm">
          <Sparkles className="w-4 h-4 text-brand-500" />
          <span>8 Visual Production Design Templates</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight">
          Choose Your Perfect Resume Template
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          Compare key features, layout structures, and target roles to pick the ideal template for your career goal.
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
                ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 scale-105'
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
              {/* Template Image Preview Container */}
              <div 
                onClick={() => setSelectedPreview(tpl)}
                className="h-60 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden relative border border-gray-200 dark:border-gray-700/60 group-hover:shadow-xl transition-all cursor-pointer"
              >
                <img 
                  src={tpl.image} 
                  alt={tpl.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&auto=format&fit=crop&q=80';
                  }}
                />
                
                {/* Dark Hover Overlay with Zoom Icon */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2 p-4">
                  <span className="bg-white/90 text-gray-900 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
                    <Eye className="w-3.5 h-3.5 text-brand-600" />
                    Quick Preview
                  </span>
                </div>

                {/* Category Pill */}
                <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {tpl.category}
                </span>

                {/* Layout Type Tag */}
                {tpl.layoutType && (
                  <span className="absolute bottom-3 left-3 bg-brand-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Layout className="w-3 h-3" />
                    {tpl.layoutType}
                  </span>
                )}
              </div>

              {/* Header & Best For */}
              <div className="space-y-1.5">
                <h3 className="text-base font-bold font-heading group-hover:text-brand-500 transition-colors">{tpl.name}</h3>
                
                {tpl.bestFor && (
                  <div className="flex items-center gap-1 text-[11px] text-brand-600 dark:text-brand-400 font-semibold bg-brand-500/10 px-2 py-0.5 rounded-md w-fit">
                    <Target className="w-3 h-3" />
                    <span>Best for: {tpl.bestFor}</span>
                  </div>
                )}

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pt-1">{tpl.desc}</p>
              </div>

              {/* What's Unique / Key Features List */}
              {tpl.features && (
                <div className="pt-2 border-t border-gray-100 dark:border-gray-800 space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">What's Unique</span>
                  <div className="grid grid-cols-1 gap-1">
                    {tpl.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-[11px] text-gray-700 dark:text-gray-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleSelectTemplate(tpl.id)}
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-md hover:shadow-brand-500/20 flex items-center justify-center space-x-1.5 mt-2"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        ))}
      </div>

      {/* Quick Preview Modal */}
      {selectedPreview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card bg-white dark:bg-gray-900 max-w-2xl w-full rounded-3xl p-6 relative space-y-6 shadow-2xl border border-gray-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            
            <button 
              onClick={() => setSelectedPreview(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading">{selectedPreview.name}</h3>
                <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">{selectedPreview.category} • {selectedPreview.layoutType}</span>
              </div>
            </div>

            <div className="h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <img 
                src={selectedPreview.image} 
                alt={selectedPreview.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&auto=format&fit=crop&q=80';
                }}
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Key Highlights & Design Features</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedPreview.features?.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-gray-700 dark:text-gray-300 p-2 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700/50">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedPreview(null)}
                className="flex-1 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-xs font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Close Preview
              </button>
              <button
                onClick={() => handleSelectTemplate(selectedPreview.id)}
                className="flex-1 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-md shadow-brand-500/20 flex items-center justify-center space-x-2"
              >
                <span>Select & Start Building</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
