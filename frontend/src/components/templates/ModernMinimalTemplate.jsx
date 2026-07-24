import React from 'react';

export const ModernMinimalTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#2563eb';

  return (
    <div className="w-full bg-white text-gray-800 p-8 shadow-sm min-h-[1050px] font-sans text-xs">
      <div className="flex justify-between items-start border-b-2 pb-5 mb-6" style={{ borderColor: primaryColor }}>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{data.full_name || 'Your Name'}</h1>
          <p className="text-sm font-medium mt-1 text-gray-600">{data.experience?.[0]?.title || 'Professional Title'}</p>
        </div>
        <div className="text-right text-gray-500 space-y-0.5 text-[11px]">
          <div>{data.email}</div>
          <div>{data.phone}</div>
          <div>{data.address}</div>
          {data.portfolio && <div className="font-medium" style={{ color: primaryColor }}>{data.portfolio}</div>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <p className="text-gray-700 leading-relaxed text-xs italic bg-gray-50 p-3 rounded border-l-2" style={{ borderColor: primaryColor }}>
            "{data.summary}"
          </p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-5">
          {data.experience && data.experience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Experience</h2>
              {data.experience.map((exp, idx) => (
                <div key={idx} className="mb-4">
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>{exp.title}</span>
                    <span className="text-gray-500 font-normal text-[10px]">{exp.start_date} - {exp.current ? 'Present' : exp.end_date}</span>
                  </div>
                  <div className="text-gray-600 font-medium mb-1">{exp.company}</div>
                  <ul className="list-disc list-inside text-gray-600 space-y-0.5">
                    {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {data.projects && data.projects.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Projects</h2>
              {data.projects.map((proj, idx) => (
                <div key={idx} className="mb-3">
                  <div className="font-bold text-gray-900">{proj.title} <span className="font-normal text-gray-500">({proj.tech_stack})</span></div>
                  <p className="text-gray-600">{proj.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          {data.skills && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {Object.values(data.skills).flat().map((skill, i) => (
                  <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[10px] font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {data.education && data.education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Education</h2>
              {data.education.map((edu, idx) => (
                <div key={idx} className="mb-2">
                  <div className="font-bold text-gray-900">{edu.degree}</div>
                  <div className="text-gray-600">{edu.institution}</div>
                  <div className="text-gray-400 text-[10px]">{edu.start_date} - {edu.end_date}</div>
                </div>
              ))}
            </div>
          )}

          {data.certifications && data.certifications.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Certifications</h2>
              {data.certifications.map((cert, idx) => (
                <div key={idx} className="mb-2">
                  <div className="font-bold text-gray-900">{cert.name}</div>
                  <div className="text-gray-600">{cert.issuer} {cert.date && `(${cert.date})`}</div>
                </div>
              ))}
            </div>
          )}

          {data.languages && data.languages.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-900 border-b pb-1">Languages</h2>
              <div className="space-y-1 text-gray-700">
                {data.languages.map((lang, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="font-medium">{typeof lang === 'string' ? lang : lang.language}</span>
                    {typeof lang === 'object' && lang.proficiency && <span className="text-gray-400 text-[10px]">{lang.proficiency}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
