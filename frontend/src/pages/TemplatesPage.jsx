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
          <div key={tpl.id} className="glass-card p-6 rounded-3xl space-y-4 flex flex-col justify-between group">
            
            <div className="space-y-4">
              <div className="h-52 bg-gray-100 dark:bg-gray-800/80 rounded-2xl flex flex-col items-center justify-center p-4 border border-dashed border-gray-300 dark:border-gray-700 group-hover:border-brand-500 transition-colors">
                <FileText className="w-12 h-12 text-brand-500 group-hover:scale-110 transition-transform mb-2" />
                <span className="text-[11px] font-bold text-gray-500 uppercase">{tpl.category}</span>
              </div>

              <div>
                <h3 className="text-base font-bold font-heading">{tpl.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mt-1">{tpl.desc}</p>
              </div>
            </div>

            <button
              onClick={() => handleSelectTemplate(tpl.id)}
              className="w-full py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-brand-600 hover:text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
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
