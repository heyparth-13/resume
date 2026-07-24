import axios from 'axios';

// Smart Base URL resolution (local, env, Render auto-detection, custom override)
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    const customUrl = localStorage.getItem('RESUMAI_BACKEND_URL');
    if (customUrl) return customUrl.endsWith('/api/v1') ? customUrl : `${customUrl.replace(/\/$/, '')}/api/v1`;
  }
  
  const envUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL;
  if (envUrl) return envUrl;

  // Auto-detect Render production backend hostname matching frontend service name
  if (typeof window !== 'undefined' && window.location.hostname.includes('onrender.com')) {
    const host = window.location.hostname;
    const backendHost = host.replace('-frontend', '-backend').replace('frontend', 'backend');
    return `https://${backendHost}/api/v1`;
  }

  return '/api/v1';
};

const apiClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Resume CRUD
export const resumeApi = {
  getAll: () => apiClient.get('/resumes'),
  getById: (id) => apiClient.get(`/resumes/${id}`),
  create: (data) => apiClient.post('/resumes', data),
  update: (id, data) => apiClient.put(`/resumes/${id}`, data),
  delete: (id) => apiClient.delete(`/resumes/${id}`),
};

// AI Features API
export const aiApi = {
  generateSummary: (data) => apiClient.post('/ai/summary', data),
  generateObjective: (data) => apiClient.post('/ai/objective', data),
  improveExperience: (data) => apiClient.post('/ai/experience', data),
  improveProject: (data) => apiClient.post('/ai/project', data),
  improveText: (data) => apiClient.post('/ai/improve', data),
  recommendSkills: (data) => apiClient.post('/ai/skills', data),
  matchJob: (data) => apiClient.post('/ai/job-match', data),
  generateCoverLetter: (data) => apiClient.post('/ai/cover-letter', data),
};

// Analyzer API
export const analyzerApi = {
  uploadAndAnalyze: (formData) => apiClient.post('/analyzer/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

// Export Services API
export const exportApi = {
  downloadPdf: (resumeData) => apiClient.post('/export/pdf', resumeData, { responseType: 'blob' }),
  downloadDocx: (resumeData) => apiClient.post('/export/docx', resumeData, { responseType: 'blob' }),
};

// Bonus Tools API
export const bonusApi = {
  interviewPrep: (data) => apiClient.post('/bonus/interview-prep', data),
  linkedInOpt: (data) => apiClient.post('/bonus/linkedin-optimizer', data),
  careerRoadmap: (data) => apiClient.post('/bonus/career-roadmap', data),
  portfolioGenerator: (data) => apiClient.post('/bonus/portfolio-generator', data),
};

export default apiClient;
