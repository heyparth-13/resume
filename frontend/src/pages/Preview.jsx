import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { TemplateRenderer, TEMPLATE_LIST } from '../components/templates/TemplateRenderer';
import { exportApi } from '../services/api';
import { Download, Printer, Palette, Sparkles, Layers, Sliders, Check } from 'lucide-react';

export const Preview = () => {
  const { resumeData, setTemplate, updateThemeConfig } = useResume();
  const [downloading, setDownloading] = useState(false);

  const colors = [
    '#2563eb', '#059669', '#7c3aed', '#db2777', 
    '#d97706', '#0284c7', '#0f172a', '#dc2626'
  ];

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
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Customizer Header */}
      <div className="glass-panel p-6 rounded-3xl space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
          <div>
            <h1 className="text-xl font-bold font-heading">Resume Live Preview & Theme Customizer</h1>
            <p className="text-xs text-gray-500">Tailor color palette, typography, and layout template in real-time.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Generating...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={handleDownloadDocx}
              disabled={downloading}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Generating...' : 'Download DOCX'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-xs font-bold transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Customization controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          {/* Template Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Select Template</label>
            <select
              value={resumeData.template_id}
              onChange={(e) => setTemplate(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs font-semibold rounded-xl px-3 py-2 text-gray-800 dark:text-gray-200"
            >
              {TEMPLATE_LIST.map((t) => (
                <option key={t.id} value={t.id}>{t.name} ({t.category})</option>
              ))}
            </select>
          </div>

          {/* Accent Color Palette */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Primary Accent Color</label>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => updateThemeConfig({ primaryColor: c })}
                  className="w-6 h-6 rounded-full border-2 border-white shadow-sm flex items-center justify-center transition-transform hover:scale-110"
                  style={{ backgroundColor: c }}
                >
                  {resumeData.theme_config?.primaryColor === c && <Check className="w-3 h-3 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Typography</label>
            <select
              value={resumeData.theme_config?.fontFamily || 'Inter'}
              onChange={(e) => updateThemeConfig({ fontFamily: e.target.value })}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs font-semibold rounded-xl px-3 py-2 text-gray-800 dark:text-gray-200"
            >
              <option value="Inter">Inter (Clean Modern)</option>
              <option value="Roboto">Roboto (Standard)</option>
              <option value="Playfair Display">Playfair (Serif High-End)</option>
              <option value="Fira Code">Fira Code (Developer Monospace)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Main Document Preview Box */}
      <div className="max-w-4xl mx-auto shadow-2xl rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white">
        <div id="resume-preview-container">
          <TemplateRenderer data={resumeData} templateId={resumeData.template_id} />
        </div>
      </div>

    </div>
  );
};
