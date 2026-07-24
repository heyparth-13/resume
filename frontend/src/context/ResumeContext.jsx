import React, { createContext, useContext, useState, useEffect } from 'react';

export const sampleResumeData = {
  title: "Senior Full Stack Resume",
  template_id: "ats-professional",
  full_name: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "+1 (555) 019-2834",
  address: "San Francisco, CA",
  linkedin: "linkedin.com/in/alexmorgan",
  github: "github.com/alexmorgan",
  portfolio: "alexmorgan.dev",
  photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  summary: "Innovative Senior Full Stack Developer and AI Specialist with 6+ years of experience engineering high-throughput microservices, cloud native architectures, and user-centric web applications. Proven track record of scaling systems to 1M+ daily active users while lowering infrastructure overhead by 35%.",
  objective: "To leverage expertise in distributed systems, FastAPI, React, and generative AI integrations to lead transformative engineering initiatives at a high-growth tech organization.",
  experience: [
    {
      id: "exp-1",
      title: "Senior Full Stack Engineer",
      company: "Apex Tech Innovations",
      location: "San Francisco, CA",
      start_date: "2022-03",
      end_date: "",
      current: true,
      description: "Spearheaded core architectural redesign of real-time analytics engine processing 50M+ daily events.",
      highlights: [
        "Architected scalable backend microservices using Python FastAPI, PostgreSQL, and Redis, improving P99 API latencies by 45%.",
        "Led cross-functional frontend migration to React, TypeScript, and Tailwind CSS, increasing Lighthouse performance score from 62 to 98.",
        "Integrated Google Gemini API pipelines to automate intelligent customer data extraction and workflow automation."
      ]
    },
    {
      id: "exp-2",
      title: "Software Engineer",
      company: "Nexus Software Solutions",
      location: "Austin, TX",
      start_date: "2019-06",
      end_date: "2022-02",
      current: false,
      description: "Developed enterprise cloud applications and developer toolchains.",
      highlights: [
        "Built automated CI/CD deployment pipelines using Docker, Kubernetes, and GitHub Actions, reducing release cycle time by 60%.",
        "Designed and maintained RESTful and GraphQL APIs consumed by over 100,000 mobile and web client installations."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science & Artificial Intelligence",
      institution: "University of California, Berkeley",
      location: "Berkeley, CA",
      start_date: "2015-08",
      end_date: "2019-05",
      gpa: "3.85 / 4.0",
      highlights: ["Dean's Honor List (6 Semesters)", "President of Software Engineering Society"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "AI Resume & ATS Optimizer",
      tech_stack: "FastAPI, Python, React, Tailwind CSS, ReportLab",
      link: "https://github.com/example/resume-ai",
      description: "Full-stack web application for parsing, building, and scoring ATS-optimized resumes using LLM integrations.",
      highlights: [
        "Implemented PyMuPDF parsing engine extracting structure from PDFs with 99% accuracy.",
        "Built custom ReportLab canvas renderer generating high-resolution downloadable PDFs matching browser preview."
      ]
    }
  ],
  skills: {
    technical: ["Python", "FastAPI", "React.js", "TypeScript", "SQLAlchemy", "PostgreSQL"],
    soft: ["Technical Leadership", "Agile/Scrum", "System Architecture", "Cross-Functional Collaboration"],
    languages: ["English (Native)", "Spanish (Fluent)"],
    frameworks: ["React", "FastAPI", "Next.js", "Tailwind CSS"],
    databases: ["PostgreSQL", "SQLite", "Redis", "MongoDB"],
    tools: ["Docker", "Kubernetes", "Git", "GitHub Actions", "Google Gemini API"]
  },
  certifications: [
    { id: "cert-1", name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", date: "2023", link: "" }
  ],
  achievements: [
    { id: "ach-1", title: "1st Place Winner - Global AI Hackathon 2023", description: "Built real-time document summarizer using Google Gemini API.", date: "2023" }
  ],
  languages: [
    { language: "English", proficiency: "Native" },
    { language: "Spanish", proficiency: "Fluent" }
  ],
  custom_sections: [],
  theme_config: {
    primaryColor: "#2563eb",
    secondaryColor: "#475569",
    fontFamily: "Inter",
    fontSize: "medium",
    spacing: "normal"
  }
};

export const initialResumeData = {
  title: "My Resume",
  template_id: "ats-professional",
  full_name: "",
  email: "",
  phone: "",
  address: "",
  linkedin: "",
  github: "",
  portfolio: "",
  photo_url: "",
  summary: "",
  objective: "",
  experience: [],
  education: [],
  projects: [],
  skills: {
    technical: [],
    soft: [],
    languages: [],
    frameworks: [],
    databases: [],
    tools: []
  },
  certifications: [],
  achievements: [],
  languages: [],
  custom_sections: [],
  theme_config: {
    primaryColor: "#2563eb",
    secondaryColor: "#475569",
    fontFamily: "Inter",
    fontSize: "medium",
    spacing: "normal"
  }
};

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('active_resume');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        // If parsed data matches default sample name, reset to blank
        if (parsed.full_name === "Alex Morgan") {
          return initialResumeData;
        }
        return parsed;
      } catch (e) { console.error(e); }
    }
    return initialResumeData;
  });

  useEffect(() => {
    localStorage.setItem('active_resume', JSON.stringify(resumeData));
  }, [resumeData]);

  const updateResumeData = (fields) => {
    setResumeData(prev => ({ ...prev, ...fields }));
  };

  const updateThemeConfig = (config) => {
    setResumeData(prev => ({
      ...prev,
      theme_config: { ...prev.theme_config, ...config }
    }));
  };

  const setTemplate = (template_id) => {
    setResumeData(prev => ({ ...prev, template_id }));
  };

  const resetToDefault = () => {
    setResumeData(initialResumeData);
  };

  const loadSampleData = () => {
    setResumeData(sampleResumeData);
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      updateResumeData,
      updateThemeConfig,
      setTemplate,
      resetToDefault,
      loadSampleData,
      sampleResumeData
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
