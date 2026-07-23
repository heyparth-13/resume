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
  { id: 'ats-professional', name: 'ATS Professional', category: 'ATS Friendly', desc: 'Single & dual column optimized for 100% ATS parser compatibility.' },
  { id: 'modern-minimal', name: 'Modern Minimal', category: 'Clean', desc: 'Sleek header with vibrant accent borders for technology and design.' },
  { id: 'executive', name: 'Executive Leadership', category: 'Corporate', desc: 'Prominent header banner built for senior directors and executives.' },
  { id: 'creative', name: 'Creative Portfolio', category: 'Creative', desc: 'Sidebar layout with prominent avatar and skill badge highlights.' },
  { id: 'corporate-classic', name: 'Corporate Classic', category: 'Traditional', desc: 'High-density corporate serif layout for law, finance, and consulting.' },
  { id: 'tech-minimal', name: 'Tech Minimal', category: 'Engineering', desc: 'Monospace accent layout with developer code-style tags.' },
  { id: 'elegant-serif', name: 'Elegant Serif', category: 'Publishing', desc: 'Classic publishing typography for research, academia, and journalism.' },
  { id: 'one-page-compact', name: 'One-Page Compact', category: 'Compact', desc: 'High-density space optimization designed for single-page presentation.' }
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
