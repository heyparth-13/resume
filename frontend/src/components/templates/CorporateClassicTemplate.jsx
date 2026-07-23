import React from 'react';

export const CorporateClassicTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#0f172a';

  return (
    <div className="w-full bg-white text-gray-900 p-8 shadow-sm min-h-[1050px] font-serif text-xs">
      <div className="text-center border-b-2 border-gray-800 pb-4 mb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-gray-900">{data.full_name || 'Your Name'}</h1>
        <div className="text-xs text-gray-600 space-x-2 mt-1">
          <span>{data.email}</span>
          <span>•</span>
          <span>{data.phone}</span>
          <span>•</span>
          <span>{data.address}</span>
        </div>
      </div>

      {data.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-0.5 mb-1" style={{ color: primaryColor }}>Executive Profile</h2>
          <p className="text-gray-800 leading-normal">{data.summary}</p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-0.5 mb-2" style={{ color: primaryColor }}>Professional Experience</h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between font-bold">
                <span>{exp.title}, <span className="font-normal italic">{exp.company}</span></span>
                <span className="font-normal text-gray-600">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
              </div>
              <ul className="list-disc list-inside text-gray-700 mt-1 space-y-0.5">
                {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-0.5 mb-2" style={{ color: primaryColor }}>Education</h2>
          {data.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between font-medium">
              <span>{edu.degree} — {edu.institution}</span>
              <span className="text-gray-600">{edu.start_date} – {edu.end_date}</span>
            </div>
          ))}
        </div>
      )}

      {data.skills && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-0.5 mb-2" style={{ color: primaryColor }}>Technical Expertise</h2>
          <p className="text-gray-700">{Object.values(data.skills).flat().join(' • ')}</p>
        </div>
      )}
    </div>
  );
};
