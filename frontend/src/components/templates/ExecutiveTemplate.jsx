import React from 'react';

export const ExecutiveTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#1e3a8a';

  return (
    <div className="w-full bg-white text-gray-900 p-8 shadow-sm min-h-[1050px] font-sans text-xs">
      <div className="p-6 text-white rounded-lg mb-6 shadow-md" style={{ backgroundColor: primaryColor }}>
        <h1 className="text-3xl font-bold tracking-wide uppercase">{data.full_name || 'Executive Name'}</h1>
        <p className="text-sm opacity-90 tracking-wider mt-1">{data.experience?.[0]?.title || 'Senior Executive Leader'}</p>
        <div className="flex flex-wrap gap-4 text-xs opacity-80 mt-4 pt-3 border-t border-white/20">
          {data.email && <span>📧 {data.email}</span>}
          {data.phone && <span>📞 {data.phone}</span>}
          {data.address && <span>📍 {data.address}</span>}
          {data.linkedin && <span>🔗 {data.linkedin}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Executive Overview</h2>
          <p className="text-gray-800 leading-relaxed font-serif text-sm italic">{data.summary}</p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 border-b pb-1">Leadership Experience</h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between items-baseline font-bold text-sm text-gray-900">
                <span>{exp.title} — <span className="text-gray-600 font-medium">{exp.company}</span></span>
                <span className="text-xs text-gray-500 font-semibold">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-1">
                {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 border-b pb-1">Core Competencies</h2>
          <div className="flex flex-wrap gap-2">
            {Object.values(data.skills || {}).flat().map((skill, i) => (
              <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-800 rounded font-semibold text-[11px]">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 border-b pb-1">Education & Credentials</h2>
          {data.education?.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="font-bold text-gray-900">{edu.degree}</div>
              <div className="text-gray-600">{edu.institution}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
