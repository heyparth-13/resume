import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { aiApi } from '../services/api';
import { BookOpen, Sparkles, Copy, Download, RefreshCw, Check } from 'lucide-react';

export const CoverLetter = () => {
  const { resumeData } = useResume();
  const [jobTitle, setJobTitle] = useState(resumeData.experience?.[0]?.title || 'Software Engineer');
  const [companyName, setCompanyName] = useState('Tech Solutions Inc.');
  const [jobDescription, setJobDescription] = useState('');
  const [tone, setTone] = useState('Professional');
  const [recipient, setRecipient] = useState('Hiring Manager');
  const [loading, setLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const resText = `${resumeData.summary || ''} ` + (resumeData.experience?.map(e => e.highlights?.join(' ')).join(' ') || '');

      const res = await aiApi.generateCoverLetter({
        job_title: jobTitle,
        company_name: companyName,
        job_description: jobDescription || "High performance software engineering role focused on scalable web applications.",
        resume_text: resText,
        tone: tone,
        recipient: recipient
      });

      if (res.data?.content?.cover_letter) {
        setCoverLetter(res.data.content.cover_letter);
        return;
      }
      throw new Error("Invalid cover letter response structure");
    } catch (e) {
      console.warn("Backend cover letter generation error, generating client fallback:", e);
      const name = resumeData.personalInfo?.fullName || "Candidate";
      const fallback = `Dear ${recipient || 'Hiring Manager'},\n\nI am writing to express my enthusiastic interest in the ${jobTitle || 'Software Engineering'} position at ${companyName || 'your company'}. With a strong background in software development and technical problem solving, I am confident in my ability to make an immediate impact on your team.\n\nThroughout my career, I have consistently focused on delivering high-quality code and collaborating with cross-functional teams to build reliable systems. ${jobDescription ? `My experience directly aligns with your requirements for: ${jobDescription.slice(0, 150)}...` : 'I bring hands-on experience in software design, modern frameworks, and engineering best practices.'}\n\nI would welcome the opportunity to discuss how my technical skills and dedication align with ${companyName || 'your team'}'s goals. Thank you for your time and consideration.\n\nSincerely,\n${name}`;
      setCoverLetter(fallback);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-600 dark:text-pink-400 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          <span>AI Cover Letter Writer</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading">
          Generate Tailored Cover Letters in Seconds
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          Google Gemini AI combines your resume background with target role specs to write compelling, high-converting cover letters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Input Form Panel */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl space-y-4">
          <form onSubmit={handleGenerate} className="space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Target Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Full Stack Engineer"
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. OpenAI, Google, Stripe"
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Writing Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
                >
                  <option value="Professional">Professional</option>
                  <option value="Enthusiastic">Enthusiastic</option>
                  <option value="Executive">Executive</option>
                  <option value="Creative">Creative</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Recipient Name</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Hiring Manager"
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Job Description Snippet (Optional)</label>
              <textarea
                rows={4}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Key requirements or mission statement..."
                className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xs leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-xs shadow-xl shadow-pink-500/20 transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Drafting Cover Letter...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Cover Letter</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Output Preview Panel */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center px-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Generated Cover Letter</span>
            
            {coverLetter && (
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gray-200 dark:bg-gray-800 text-xs font-bold hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>
            )}
          </div>

          <div className="glass-panel p-8 rounded-3xl min-h-[450px] space-y-4">
            {coverLetter ? (
              <textarea
                rows={18}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="w-full h-full bg-transparent border-none outline-none font-sans text-xs sm:text-sm text-gray-800 dark:text-gray-200 leading-relaxed resize-none"
              />
            ) : (
              <div className="h-[400px] flex flex-col items-center justify-center text-center text-gray-400 space-y-3">
                <BookOpen className="w-12 h-12 stroke-[1.5]" />
                <p className="text-xs max-w-sm">Fill in the target job details on the left and click "Generate AI Cover Letter".</p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
