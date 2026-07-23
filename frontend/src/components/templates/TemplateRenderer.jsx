import React from 'react';
import { ATSProfessionalTemplate } from './ATSProfessionalTemplate';
import { ModernMinimalTemplate } from './ModernMinimalTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { CorporateClassicTemplate } from './CorporateClassicTemplate';
import { TechMinimalTemplate } from './TechMinimalTemplate';
import { ElegantSerifTemplate } from './ElegantSerifTemplate';
import { OnePageCompactTemplate } from './OnePageCompactTemplate';

export const TEMPLATE_LIST = [
  { 
    id: 'ats-professional', 
    name: 'ATS Professional', 
    category: 'ATS Friendly', 
    layoutType: 'Single Column',
    bestFor: 'General Job Applications',
    accentColor: '#2563eb',
    desc: 'Clean single-column structure designed for 100% ATS scanner compliance without formatting issues.',
    features: ['100% ATS Compatible', 'Clean Standard Fonts', 'High Scannability', 'Zero Formatting Errors'],
    image: '/templates/ats-professional.png' 
  },
  { 
    id: 'modern-minimal', 
    name: 'Modern Minimal', 
    category: 'Clean', 
    layoutType: 'Split Header',
    bestFor: 'Tech & Product Managers',
    accentColor: '#0d9488',
    desc: 'Sleek top header with vibrant accent borders, timeline icons, and clean skill chips.',
    features: ['Teal Accent Borders', 'Timeline Experience', 'Modern Sans-Serif', 'Sleek Skill Chips'],
    image: '/templates/modern-minimal.png' 
  },
  { 
    id: 'executive', 
    name: 'Executive Leadership', 
    category: 'Corporate', 
    layoutType: 'Top Banner',
    bestFor: 'Directors & VP Leadership',
    accentColor: '#1e293b',
    desc: 'Prominent dark header banner with gold/white typography for senior executives and C-suite.',
    features: ['Dark Header Banner', 'Executive Summary Box', 'Milestone Grid', 'Gold & Slate Styling'],
    image: '/templates/executive.png' 
  },
  { 
    id: 'creative', 
    name: 'Creative Portfolio', 
    category: 'Creative', 
    layoutType: 'Sidebar + Main',
    bestFor: 'Designers, Marketing & Visuals',
    accentColor: '#7c3aed',
    desc: 'Modern dual-column layout with profile avatar highlight, vibrant skill bars, and portfolio links.',
    features: ['Profile Avatar Display', 'Vibrant Skill Bars', 'Portfolio Showcase', 'Left Accent Sidebar'],
    image: '/templates/creative.png' 
  },
  { 
    id: 'corporate-classic', 
    name: 'Corporate Classic', 
    category: 'Traditional', 
    layoutType: 'Classic Serif',
    bestFor: 'Finance, Banking & Law',
    accentColor: '#334155',
    desc: 'High-density corporate serif layout built for traditional law, investment banking, and consulting.',
    features: ['Classic Serif Type', 'Horizontal Dividers', 'High Information Density', 'Traditional Format'],
    image: '/templates/corporate-classic.png' 
  },
  { 
    id: 'tech-minimal', 
    name: 'Tech Minimal', 
    category: 'Engineering', 
    layoutType: 'Monospace Code',
    bestFor: 'Software Engineers & DevOps',
    accentColor: '#10b981',
    desc: 'Developer-oriented theme featuring code block tags, monospace font accents, and GitHub badges.',
    features: ['Monospace Code Font', 'Terminal Style Badges', 'Tech Stack Breakdown', 'GitHub/GitLab Links'],
    image: '/templates/tech-minimal.png' 
  },
  { 
    id: 'elegant-serif', 
    name: 'Elegant Serif', 
    category: 'Publishing', 
    layoutType: 'Editorial',
    bestFor: 'Academia, Writing & Journalism',
    accentColor: '#9333ea',
    desc: 'Sophisticated publication typography with warm aesthetic, block quotes, and clean section flow.',
    features: ['Editorial Typography', 'Warm Cream Styling', 'Publication List', 'Academic Formatting'],
    image: '/templates/elegant-serif.png' 
  },
  { 
    id: 'one-page-compact', 
    name: 'One-Page Compact', 
    category: 'Compact', 
    layoutType: 'Ultra Dense Grid',
    bestFor: 'Fitting 10+ Years onto 1 Page',
    accentColor: '#ea580c',
    desc: 'Space-optimized 2-column compact grid designed to condense extensive history into a single page.',
    features: ['1-Page Max Density', 'Tight Spacing System', 'Compact Skill Matrix', 'Zero Wasted Margin'],
    image: '/templates/one-page-compact.png' 
  }
];

export const TemplateRenderer = ({ data, templateId }) => {
  const currentTemplate = templateId || data?.template_id || 'ats-professional';

  switch (currentTemplate) {
    case 'modern-minimal':
      return <ModernMinimalTemplate data={data} />;
    case 'executive':
      return <ExecutiveTemplate data={data} />;
    case 'creative':
      return <CreativeTemplate data={data} />;
    case 'corporate-classic':
      return <CorporateClassicTemplate data={data} />;
    case 'tech-minimal':
      return <TechMinimalTemplate data={data} />;
    case 'elegant-serif':
      return <ElegantSerifTemplate data={data} />;
    case 'one-page-compact':
      return <OnePageCompactTemplate data={data} />;
    case 'ats-professional':
    default:
      return <ATSProfessionalTemplate data={data} />;
  }
};
