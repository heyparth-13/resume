import React from 'react';

export const ATSProfessionalTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#2563eb';
  const fontFamily = data.theme_config?.fontFamily || 'Inter';

  return (
    <div 
      className="w-full bg-white text-gray-900 p-8 shadow-sm min-h-[1050px] leading-relaxed text-sm"
      style={{ fontFamily: fontFamily }}
    >
      {/* Header */}
      <div className="text-center border-b pb-4 mb-4" style={{ borderColor: primaryColor }}>
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-1" style={{ color: primaryColor }}>
          {data.full_name || 'Your Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-3 text-xs text-gray-600">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>• {data.phone}</span>}
          {data.address && <span>• {data.address}</span>}
          {data.linkedin && <span>• {data.linkedin}</span>}
          {data.github && <span>• {data.github}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: primaryColor }}>
            Professional Summary
          </h2>
          <p className="text-xs text-gray-800 leading-normal">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Work Experience
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between items-baseline text-xs font-semibold">
                <span className="text-gray-900">{exp.title} — <span className="font-normal text-gray-700">{exp.company}</span></span>
                <span className="text-gray-500 font-normal">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
              </div>
              {exp.description && <p className="text-xs text-gray-700 my-1">{exp.description}</p>}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5 ml-1">
                  {exp.highlights.map((h, hIdx) => h.strip && h.strip() !== '' && (
                    <li key={hIdx}>{typeof h === 'string' ? h : h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Key Projects
          </h2>
          {data.projects.map((proj, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>{proj.title} {proj.tech_stack && <span className="font-normal text-gray-500">({proj.tech_stack})</span>}</span>
                {proj.link && <span className="text-xs text-gray-500 font-normal">{proj.link}</span>}
              </div>
              {proj.description && <p className="text-xs text-gray-700">{proj.description}</p>}
              {proj.highlights && (
                <ul className="list-disc list-inside text-xs text-gray-700 ml-1">
                  {proj.highlights.map((h, hIdx) => <li key={hIdx}>{h}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Education
          </h2>
          {data.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between text-xs mb-1">
              <div>
                <span className="font-semibold text-gray-900">{edu.degree}</span>, <span className="text-gray-700">{edu.institution}</span>
              </div>
              <span className="text-gray-500">{edu.start_date} – {edu.end_date} {edu.gpa && `(GPA: ${edu.gpa})`}</span>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills && Object.keys(data.skills).length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Skills & Competencies
          </h2>
          <div className="text-xs text-gray-800 space-y-1">
            {Object.entries(data.skills).map(([category, items]) => (
              items && items.length > 0 && (
                <div key={category} className="flex">
                  <span className="font-semibold capitalize w-28 text-gray-900">{category}:</span>
                  <span className="flex-1 text-gray-700">{items.join(', ')}</span>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Certifications & Achievements */}
      {((data.certifications && data.certifications.length > 0) || (data.achievements && data.achievements.length > 0)) && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Certifications & Honors
          </h2>
          <div className="text-xs text-gray-700 space-y-1">
            {data.certifications?.map((c, i) => (
              <div key={i}>• <span className="font-semibold">{c.name}</span> {c.issuer && `- ${c.issuer}`} {c.date && `(${c.date})`}</div>
            ))}
            {data.achievements?.map((a, i) => (
              <div key={i}>• <span className="font-semibold">{a.title}</span>: {a.description}</div>
            ))}
          </div>
        </div>
      )}

      {/* Spoken Languages */}
      {data.languages && data.languages.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>
            Languages
          </h2>
          <div className="text-xs text-gray-700 flex flex-wrap gap-x-4 gap-y-1">
            {data.languages.map((l, i) => (
              <div key={i}>
                <span className="font-semibold">{typeof l === 'string' ? l : l.language}</span>
                {typeof l === 'object' && l.proficiency && <span className="text-gray-500 font-normal"> ({l.proficiency})</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
