import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { aiApi, exportApi } from '../services/api';
import { TemplateRenderer, TEMPLATE_LIST } from '../components/templates/TemplateRenderer';
import { 
  Sparkles, Plus, Trash2, Download, Printer, Eye, ChevronRight, 
  ChevronLeft, CheckCircle2, User, FileText, Briefcase, GraduationCap, 
  FolderGit2, Wrench, Award, Globe, Layers, RefreshCw, Camera, Upload
} from 'lucide-react';

export const Builder = () => {
  const { resumeData, setResumeData, updateResumeData, setTemplate, resetToDefault, loadSampleData } = useResume();
  const [activeStep, setActiveStep] = useState(1);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const steps = [
    { id: 1, name: "Personal", icon: User },
    { id: 2, name: "Summary", icon: FileText },
    { id: 3, name: "Objective", icon: FileText },
    { id: 4, name: "Experience", icon: Briefcase },
    { id: 5, name: "Education", icon: GraduationCap },
    { id: 6, name: "Projects", icon: FolderGit2 },
    { id: 7, name: "Skills", icon: Wrench },
    { id: 8, name: "Certifications & Honors", icon: Award },
    { id: 9, name: "Languages", icon: Globe },
  ];

  // Helper change handlers
  const handlePersonalChange = (e) => {
    updateResumeData({ [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateResumeData({ photo_url: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // AI Generators
  const handleGenerateSummary = async () => {
    try {
      setAiLoading(true);
      const res = await aiApi.generateSummary({
        job_title: resumeData.experience?.[0]?.title || "Software Engineer",
        experience_level: "Senior",
        key_skills: Object.values(resumeData.skills || {}).flat().slice(0, 5)
      });
      if (res.data?.content?.summary) {
        updateResumeData({ summary: res.data.content.summary });
      }
    } catch (e) {
      console.error(e);
      alert("AI Service temporarily busy. Default executive summary applied.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateObjective = async () => {
    try {
      setAiLoading(true);
      const res = await aiApi.generateObjective({
        job_title: resumeData.experience?.[0]?.title || "Software Engineer",
        target_industry: "Technology",
        key_strengths: ["System Architecture", "AI Integrations"]
      });
      if (res.data?.content?.objective) {
        updateResumeData({ objective: res.data.content.objective });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  // Experience array handlers
  const handleAddExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      title: "",
      company: "",
      location: "",
      start_date: "",
      end_date: "",
      current: false,
      description: "",
      highlights: [""]
    };
    updateResumeData({ experience: [...(resumeData.experience || []), newExp] });
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...resumeData.experience];
    updated[index][field] = value;
    updateResumeData({ experience: updated });
  };

  const handleRemoveExperience = (index) => {
    const updated = [...resumeData.experience];
    updated.splice(index, 1);
    updateResumeData({ experience: updated });
  };

  const handleImproveExperience = async (index) => {
    const exp = resumeData.experience[index];
    if (!exp.title) return alert("Please enter job title first.");
    try {
      setAiLoading(true);
      const res = await aiApi.improveExperience({
        title: exp.title,
        company: exp.company || "Company",
        raw_description: exp.description || exp.highlights?.join(' ') || "Developed scalable applications"
      });
      if (res.data?.content?.bullets) {
        const updated = [...resumeData.experience];
        updated[index].highlights = res.data.content.bullets;
        updateResumeData({ experience: updated });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  // Education array handlers
  const handleAddEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
      degree: "",
      institution: "",
      location: "",
      start_date: "",
      end_date: "",
      gpa: ""
    };
    updateResumeData({ education: [...(resumeData.education || []), newEdu] });
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...resumeData.education];
    updated[index][field] = value;
    updateResumeData({ education: updated });
  };

  const handleRemoveEducation = (index) => {
    const updated = [...resumeData.education];
    updated.splice(index, 1);
    updateResumeData({ education: updated });
  };

  // Projects array handlers
  const handleAddProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: "",
      tech_stack: "",
      link: "",
      description: "",
      highlights: [""]
    };
    updateResumeData({ projects: [...(resumeData.projects || []), newProj] });
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...resumeData.projects];
    updated[index][field] = value;
    updateResumeData({ projects: updated });
  };

  const handleRemoveProject = (index) => {
    const updated = [...resumeData.projects];
    updated.splice(index, 1);
    updateResumeData({ projects: updated });
  };

  // Skills handlers
  const handleSkillChange = (category, commaSeparatedText) => {
    const arr = commaSeparatedText.split(',').map(s => s.trim()).filter(Boolean);
    updateResumeData({
      skills: {
        ...(resumeData.skills || {}),
        [category]: arr
      }
    });
  };

  const handleRecommendSkills = async () => {
    try {
      setAiLoading(true);
      const res = await aiApi.recommendSkills({
        job_title: resumeData.experience?.[0]?.title || "Developer",
        existing_skills: Object.values(resumeData.skills || {}).flat()
      });
      if (res.data?.content) {
        updateResumeData({
          skills: {
            ...resumeData.skills,
            technical: Array.from(new Set([...(resumeData.skills?.technical || []), ...(res.data.content.technical || [])])),
            soft: Array.from(new Set([...(resumeData.skills?.soft || []), ...(res.data.content.soft || [])])),
            tools: Array.from(new Set([...(resumeData.skills?.tools || []), ...(res.data.content.tools || [])])),
            frameworks: Array.from(new Set([...(resumeData.skills?.frameworks || []), ...(res.data.content.frameworks || [])]))
          }
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  // Certifications handlers
  const handleAddCertification = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      name: "",
      issuer: "",
      date: "",
      url: ""
    };
    updateResumeData({ certifications: [...(resumeData.certifications || []), newCert] });
  };

  const handleCertificationChange = (index, field, value) => {
    const updated = [...(resumeData.certifications || [])];
    updated[index] = { ...updated[index], [field]: value };
    updateResumeData({ certifications: updated });
  };

  const handleRemoveCertification = (index) => {
    const updated = [...(resumeData.certifications || [])];
    updated.splice(index, 1);
    updateResumeData({ certifications: updated });
  };

  // Languages handlers
  const handleAddLanguage = () => {
    const newLang = {
      id: `lang-${Date.now()}`,
      language: "",
      proficiency: "Fluent"
    };
    updateResumeData({ languages: [...(resumeData.languages || []), newLang] });
  };

  const handleLanguageChange = (index, field, value) => {
    const updated = [...(resumeData.languages || [])];
    updated[index] = { ...updated[index], [field]: value };
    updateResumeData({ languages: updated });
  };

  const handleRemoveLanguage = (index) => {
    const updated = [...(resumeData.languages || [])];
    updated.splice(index, 1);
    updateResumeData({ languages: updated });
  };

  // Downloads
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
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 glass-panel p-4 rounded-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-500">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold font-heading">AI Resume Builder</h1>
            <p className="text-xs text-gray-500">Editing: <span className="font-semibold text-brand-500">{resumeData.title}</span></p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <select
            value={resumeData.template_id}
            onChange={(e) => setTemplate(e.target.value)}
            className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs font-semibold rounded-xl px-3 py-2 text-gray-800 dark:text-gray-200 outline-none"
          >
            {TEMPLATE_LIST.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <button
            onClick={resetToDefault}
            title="Clear all fields and start fresh"
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-bold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Form</span>
          </button>

          <button
            onClick={loadSampleData}
            title="Load demo sample resume data"
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 text-xs font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample Data</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? 'Exporting...' : 'PDF'}</span>
          </button>

          <button
            onClick={handleDownloadDocx}
            disabled={downloading}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? 'Exporting...' : 'DOCX'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-xs font-bold transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            onClick={() => setShowPreviewMobile(!showPreviewMobile)}
            className="xl:hidden flex items-center space-x-1 px-3 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showPreviewMobile ? 'Form' : 'Preview'}</span>
          </button>
        </div>
      </div>

      {/* Step Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
        {steps.map((step) => {
          const Icon = step.icon;
          const active = activeStep === step.id;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                active 
                  ? 'bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-md' 
                  : 'glass-card text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{step.id}. {step.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Form Panel (Left) */}
        <div className={`xl:col-span-6 glass-panel p-6 rounded-3xl space-y-6 ${showPreviewMobile ? 'hidden xl:block' : 'block'}`}>
          
          {/* STEP 1: Personal Info */}
          {activeStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold font-heading border-b border-gray-200 dark:border-gray-800 pb-2">
                1. Personal Details
              </h3>

              {/* Profile Photo Uploader (Only for Creative Portfolio Template) */}
              {resumeData.template_id === 'creative' && (
                <div className="p-4 bg-purple-500/10 dark:bg-purple-900/20 rounded-2xl border border-purple-500/30 flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-purple-500 bg-gray-200 dark:bg-gray-700 shrink-0 shadow-md">
                    {resumeData.photo_url ? (
                      <img src={resumeData.photo_url} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-8 h-8 text-gray-400 absolute inset-0 m-auto" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2 text-center sm:text-left w-full">
                    <span className="block text-xs font-bold text-purple-600 dark:text-purple-300">
                      Profile Photo (Creative Portfolio Template)
                    </span>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs inline-flex items-center space-x-1.5 shadow-sm transition-all">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Upload Photo</span>
                        <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                      </label>
                      {resumeData.photo_url && (
                        <button
                          type="button"
                          onClick={() => updateResumeData({ photo_url: '' })}
                          className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-500 font-bold text-xs hover:bg-red-500/20 transition-all"
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      name="photo_url"
                      value={resumeData.photo_url || ''}
                      onChange={handlePersonalChange}
                      placeholder="Or paste image URL (https://...)"
                      className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    value={resumeData.full_name || ''}
                    onChange={handlePersonalChange}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={resumeData.email || ''}
                    onChange={handlePersonalChange}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={resumeData.phone || ''}
                    onChange={handlePersonalChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">City, State / Country</label>
                  <input
                    type="text"
                    name="address"
                    value={resumeData.address || ''}
                    onChange={handlePersonalChange}
                    placeholder="San Francisco, CA"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    name="linkedin"
                    value={resumeData.linkedin || ''}
                    onChange={handlePersonalChange}
                    placeholder="linkedin.com/in/username"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">GitHub / Portfolio</label>
                  <input
                    type="text"
                    name="github"
                    value={resumeData.github || ''}
                    onChange={handlePersonalChange}
                    placeholder="github.com/username"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Summary */}
          {activeStep === 2 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">2. Professional Summary</h3>
                <button
                  onClick={handleGenerateSummary}
                  disabled={aiLoading}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-bold text-xs shadow-md hover:scale-105 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{aiLoading ? "Generating..." : "AI Auto Generator"}</span>
                </button>
              </div>

              <textarea
                rows={6}
                value={resumeData.summary || ''}
                onChange={(e) => updateResumeData({ summary: e.target.value })}
                placeholder="Results-driven Senior Engineer with expertise in..."
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none leading-relaxed"
              />
            </div>
          )}

          {/* STEP 3: Career Objective */}
          {activeStep === 3 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">3. Career Objective</h3>
                <button
                  onClick={handleGenerateObjective}
                  disabled={aiLoading}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-bold text-xs shadow-md hover:scale-105 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{aiLoading ? "Generating..." : "AI Generate Objective"}</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={resumeData.objective || ''}
                onChange={(e) => updateResumeData({ objective: e.target.value })}
                placeholder="Seeking to leverage deep technical skills..."
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none leading-relaxed"
              />
            </div>
          )}

          {/* STEP 4: Experience */}
          {activeStep === 4 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">4. Work Experience</h3>
                <button
                  onClick={handleAddExperience}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-500 text-white font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Experience</span>
                </button>
              </div>

              {resumeData.experience?.map((exp, idx) => (
                <div key={exp.id || idx} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-500">Position #{idx + 1}</span>
                    <button
                      onClick={() => handleRemoveExperience(idx)}
                      className="text-red-500 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Job Title (e.g. Senior Developer)"
                      value={exp.title || ''}
                      onChange={(e) => handleExperienceChange(idx, 'title', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company || ''}
                      onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Start Date (e.g. 2022-03)"
                      value={exp.start_date || ''}
                      onChange={(e) => handleExperienceChange(idx, 'start_date', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="End Date (or Leave empty if current)"
                      value={exp.end_date || ''}
                      onChange={(e) => handleExperienceChange(idx, 'end_date', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Brief description or raw achievement details..."
                    value={exp.description || ''}
                    onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                  />

                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[11px] text-gray-500">Need strong bullet points?</span>
                    <button
                      onClick={() => handleImproveExperience(idx)}
                      disabled={aiLoading}
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{aiLoading ? "Optimizing..." : "AI Improve Bullets"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 5: Education */}
          {activeStep === 5 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">5. Education</h3>
                <button
                  onClick={handleAddEducation}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-500 text-white font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Degree</span>
                </button>
              </div>

              {resumeData.education?.map((edu, idx) => (
                <div key={edu.id || idx} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-500">Education #{idx + 1}</span>
                    <button onClick={() => handleRemoveEducation(idx)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Degree / Field of Study"
                      value={edu.degree || ''}
                      onChange={(e) => handleEducationChange(idx, 'degree', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="University / School"
                      value={edu.institution || ''}
                      onChange={(e) => handleEducationChange(idx, 'institution', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Start Date"
                      value={edu.start_date || ''}
                      onChange={(e) => handleEducationChange(idx, 'start_date', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                    <input
                      type="text"
                      placeholder="End Date"
                      value={edu.end_date || ''}
                      onChange={(e) => handleEducationChange(idx, 'end_date', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 6: Projects */}
          {activeStep === 6 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">6. Key Projects</h3>
                <button
                  onClick={handleAddProject}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-500 text-white font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {resumeData.projects?.map((proj, idx) => (
                <div key={proj.id || idx} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-500">Project #{idx + 1}</span>
                    <button onClick={() => handleRemoveProject(idx)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    placeholder="Project Title"
                    value={proj.title || ''}
                    onChange={(e) => handleProjectChange(idx, 'title', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                  />

                  <input
                    type="text"
                    placeholder="Tech Stack (e.g. React, Python, FastAPI)"
                    value={proj.tech_stack || ''}
                    onChange={(e) => handleProjectChange(idx, 'tech_stack', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                  />

                  <textarea
                    rows={2}
                    placeholder="Description of deliverables..."
                    value={proj.description || ''}
                    onChange={(e) => handleProjectChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border text-xs"
                  />
                </div>
              ))}
            </div>
          )}

          {/* STEP 7: Skills */}
          {activeStep === 7 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">7. Skills & Tech Stack</h3>
                <button
                  onClick={handleRecommendSkills}
                  disabled={aiLoading}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{aiLoading ? "Analyzing..." : "AI Recommend Skills"}</span>
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Technical Languages & Core Skills (Comma-separated)</label>
                  <input
                    type="text"
                    value={resumeData.skills?.technical?.join(', ') || ''}
                    onChange={(e) => handleSkillChange('technical', e.target.value)}
                    placeholder="Python, JavaScript, React, FastAPI"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Soft Skills (Comma-separated)</label>
                  <input
                    type="text"
                    value={resumeData.skills?.soft?.join(', ') || ''}
                    onChange={(e) => handleSkillChange('soft', e.target.value)}
                    placeholder="Leadership, Problem Solving, Teamwork"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Tools & Infrastructure (Comma-separated)</label>
                  <input
                    type="text"
                    value={resumeData.skills?.tools?.join(', ') || ''}
                    onChange={(e) => handleSkillChange('tools', e.target.value)}
                    placeholder="Docker, Kubernetes, Git, AWS"
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: Certifications & Honors */}
          {activeStep === 8 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">8. Certifications & Honors</h3>
                <button
                  onClick={handleAddCertification}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-500 text-white font-bold text-xs hover:bg-brand-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Certification</span>
                </button>
              </div>

              {(!resumeData.certifications || resumeData.certifications.length === 0) && (
                <div className="text-center py-6 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl">
                  <p className="text-xs text-gray-500">No certifications added yet. Click "Add Certification" above.</p>
                </div>
              )}

              {resumeData.certifications?.map((cert, idx) => (
                <div key={cert.id || idx} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-500">Certification #{idx + 1}</span>
                    <button
                      onClick={() => handleRemoveCertification(idx)}
                      className="text-red-500 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Certification Name (e.g. AWS Certified Developer)"
                      value={cert.name || ''}
                      onChange={(e) => handleCertificationChange(idx, 'name', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Issuing Organization (e.g. Amazon Web Services)"
                      value={cert.issuer || ''}
                      onChange={(e) => handleCertificationChange(idx, 'issuer', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Date Obtained (e.g. 2023)"
                      value={cert.date || ''}
                      onChange={(e) => handleCertificationChange(idx, 'date', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Credential URL / ID (Optional)"
                      value={cert.url || cert.link || ''}
                      onChange={(e) => handleCertificationChange(idx, 'url', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 9: Spoken Languages */}
          {activeStep === 9 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-2">
                <h3 className="text-base font-bold font-heading">9. Spoken Languages</h3>
                <button
                  onClick={handleAddLanguage}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-500 text-white font-bold text-xs hover:bg-brand-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Language</span>
                </button>
              </div>

              {(!resumeData.languages || resumeData.languages.length === 0) && (
                <div className="text-center py-6 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl">
                  <p className="text-xs text-gray-500">No languages added yet. Click "Add Language" above.</p>
                </div>
              )}

              {resumeData.languages?.map((lang, idx) => (
                <div key={lang.id || idx} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-500">Language #{idx + 1}</span>
                    <button
                      onClick={() => handleRemoveLanguage(idx)}
                      className="text-red-500 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Language Name (e.g. English, French, Spanish)"
                      value={lang.language || ''}
                      onChange={(e) => handleLanguageChange(idx, 'language', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                    <select
                      value={lang.proficiency || 'Fluent'}
                      onChange={(e) => handleLanguageChange(idx, 'proficiency', e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-brand-500 outline-none text-gray-800 dark:text-gray-200"
                    >
                      <option value="Native / Bilingual">Native / Bilingual</option>
                      <option value="Fluent">Fluent</option>
                      <option value="Professional Working">Professional Working</option>
                      <option value="Conversational">Conversational</option>
                      <option value="Elementary">Elementary</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Next/Prev Bar */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
            <button
              disabled={activeStep === 1}
              onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
              className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-xs font-bold disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              disabled={activeStep === steps.length}
              onClick={() => setActiveStep(prev => Math.min(steps.length, prev + 1))}
              className="flex items-center space-x-1 px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md"
            >
              <span>Next Section</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Live Preview Panel (Right) */}
        <div className={`xl:col-span-6 space-y-4 ${showPreviewMobile ? 'block' : 'hidden xl:block'}`}>
          <div className="flex justify-between items-center px-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Live Preview</span>
            <span className="text-[11px] text-gray-400">Updates instantly as you edit</span>
          </div>

          <div id="resume-preview-container" className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 bg-white">
            <TemplateRenderer data={resumeData} templateId={resumeData.template_id} />
          </div>
        </div>

      </div>

    </div>
  );
};
