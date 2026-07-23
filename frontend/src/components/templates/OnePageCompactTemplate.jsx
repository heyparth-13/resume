import React from 'react';

export const OnePageCompactTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#059669';

  return (
    <div className="w-full bg-white text-gray-900 p-6 shadow-sm min-h-[1050px] font-sans text-[11px] leading-tight">
      <div className="flex justify-between items-center border-b pb-2 mb-3">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-tight" style={{ color: primaryColor }}>{data.full_name || 'Your Name'}</h1>
          <p className="text-[10px] text-gray-600 font-medium">{data.experience?.[0]?.title}</p>
        </div>
        <div className="text-right text-[10px] text-gray-600 space-x-1.5">
          <span>{data.email}</span>|
          <span>{data.phone}</span>|
          <span>{data.address}</span>
        </div>
      </div>

      {data.summary && (
        <p className="text-gray-700 mb-3 text-[10.5px] leading-snug">{data.summary}</p>
      )}

      {data.skills && (
        <div className="mb-3 bg-gray-50 p-2 rounded">
          <span className="font-bold text-gray-900 mr-2">Skills:</span>
          <span className="text-gray-700">{Object.values(data.skills).flat().join(' • ')}</span>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-3">
          <h2 className="text-[11px] font-bold uppercase border-b pb-0.5 mb-1.5" style={{ color: primaryColor }}>Experience</h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between font-bold text-gray-900">
                <span>{exp.title} — {exp.company}</span>
                <span className="text-gray-500 font-normal text-[10px]">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
              </div>
              <ul className="list-disc list-inside text-gray-700 ml-1 space-y-0.5">
                {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.projects && data.projects.length > 0 && (
        <div className="mb-3">
          <h2 className="text-[11px] font-bold uppercase border-b pb-0.5 mb-1.5" style={{ color: primaryColor }}>Key Projects</h2>
          {data.projects.map((proj, idx) => (
            <div key={idx} className="mb-1.5">
              <div className="font-bold text-gray-900">{proj.title} <span className="font-normal text-gray-500">({proj.tech_stack})</span></div>
              <p className="text-gray-700">{proj.description}</p>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase border-b pb-0.5 mb-1" style={{ color: primaryColor }}>Education</h2>
          {data.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between text-gray-800">
              <span><b>{edu.degree}</b>, {edu.institution}</span>
              <span className="text-gray-500">{edu.start_date} – {edu.end_date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
