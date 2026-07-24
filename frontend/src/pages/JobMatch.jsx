import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { aiApi } from '../services/api';
import { Briefcase, Sparkles, CheckCircle2, AlertCircle, ArrowRight, RefreshCw, Award } from 'lucide-react';

export const JobMatch = () => {
  const { resumeData } = useResume();
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [matchResult, setMatchResult] = useState(null);

  const [errorMsg, setErrorMsg] = useState('');

  const handleRunMatch = async (e) => {
    e.preventDefault();
    if (!jobDescription || jobDescription.trim().length < 5) {
      setErrorMsg("Please paste a valid job description (at least 5 characters).");
      return;
    }
    setErrorMsg('');

    try {
      setLoading(true);
      const resText = `${resumeData.summary || ''} ${resumeData.objective || ''} ` +
        (resumeData.experience?.map(e => `${e.title} ${e.company} ${e.description} ${e.highlights?.join(' ')}`).join(' ') || '') +
        ` ` + Object.values(resumeData.skills || {}).flat().join(' ');

      const res = await aiApi.matchJob({
        resume_text: resText,
        job_description: jobDescription
      });

      const data = res.data?.content || res.data;
      if (data && data.match_percentage !== undefined) {
        setMatchResult(data);
        return;
      }
      throw new Error("Unexpected response structure");
    } catch (e) {
      console.warn("Backend match unavailable or error encountered, calculating client fallback:", e);
      const resText = `${resumeData.summary || ''} ${resumeData.objective || ''} ` +
        (resumeData.experience?.map(e => `${e.title} ${e.company} ${e.description} ${e.highlights?.join(' ')}`).join(' ') || '') +
        ` ` + Object.values(resumeData.skills || {}).flat().join(' ');
      
      const wordsInResume = new Set((resText.toLowerCase().match(/\w+/g) || []));
      const wordsInJd = (jobDescription.toLowerCase().match(/\w+/g) || []);
      const stopwords = new Set(["with", "from", "that", "this", "have", "will", "your", "they", "must", "work", "team", "about", "using", "into", "and", "the", "for", "with", "this", "that"]);
      const jdKeywords = Array.from(new Set(wordsInJd.filter(w => w.length > 3 && !stopwords.has(w))));
      const matching = jdKeywords.filter(w => wordsInResume.has(w));
      const missing = jdKeywords.filter(w => !wordsInResume.has(w));
      const score = Math.min(95, Math.max(45, Math.round((matching.length / Math.max(1, jdKeywords.length)) * 100 + 35)));

      setMatchResult({
        match_percentage: score,
        matching_keywords: matching.slice(0, 12).map(w => w.toUpperCase()),
        missing_keywords: missing.slice(0, 12).map(w => w.toUpperCase()),
        summary: `Your resume has a ${score}% overall match with the target job description.`,
        tailored_suggestions: [
          missing.length > 0 ? `Incorporate key target keywords: ${missing.slice(0, 5).join(', ')}.` : "Strong keyword alignment detected throughout your resume.",
          "Tailor your Professional Summary to explicitly mention the target job title.",
          "Ensure top technical skills requested in the job post are listed near the top of your skills section."
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-bold">
          <Briefcase className="w-4 h-4" />
          <span>Job Description Match Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading">
          Match Your Resume with Any Job Post
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          Paste target job requirement text to compare missing keywords, missing skills, and receive instant tailoring advice.
        </p>
      </div>

      {/* Input Form */}
      <div className="max-w-3xl mx-auto glass-panel p-6 rounded-3xl space-y-4">
        <form onSubmit={handleRunMatch} className="space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
              Paste Target Job Description
            </label>
            <textarea
              rows={8}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job title, responsibilities, required technologies, and qualifications..."
              className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-xs focus:ring-2 focus:ring-purple-500 outline-none leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !jobDescription}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-purple-500/25 disabled:opacity-50 transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Comparing Resume & Job Requirements...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Calculate Job Match %</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* MATCH RESULTS DASHBOARD */}
      {matchResult && (
        <div className="space-y-8 pt-4">
          
          {/* Match Score Card */}
          <div className="glass-card p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-purple-500">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold text-purple-500 uppercase tracking-wider">Overall Match Breakdown</span>
              <h3 className="text-2xl font-extrabold font-heading">{matchResult.summary}</h3>
              <p className="text-xs text-gray-500 max-w-lg">
                Higher match scores indicate strong keyword alignment with automated screening filters.
              </p>
            </div>

            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 p-1 flex items-center justify-center shadow-xl">
              <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
                  {matchResult.match_percentage}%
                </span>
                <span className="text-[10px] text-gray-400">Match Rate</span>
              </div>
            </div>
          </div>

          {/* Keywords & Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Matching Keywords */}
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <div className="flex items-center space-x-2 text-emerald-500 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Matching Keywords ({matchResult.matching_keywords?.length || 0})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {matchResult.matching_keywords?.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-semibold">
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <div className="flex items-center space-x-2 text-rose-500 font-bold text-sm">
                <AlertCircle className="w-5 h-5" />
                <span>Missing Keywords to Add ({matchResult.missing_keywords?.length || 0})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {matchResult.missing_keywords?.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl text-xs font-semibold">
                    + {kw}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Tailored Action Plan */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold font-heading">Tailored Resume Suggestions</h3>
            <div className="space-y-3 text-xs">
              {matchResult.tailored_suggestions?.map((sug, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                  <span className="font-bold text-purple-500">{i + 1}.</span>
                  <span className="text-gray-700 dark:text-gray-300">{sug}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
