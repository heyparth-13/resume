import React from 'react';

export const TechMinimalTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#0284c7';

  return (
    <div className="w-full bg-white text-gray-900 p-8 shadow-sm min-h-[1050px] font-mono text-xs">
      {/* Header */}
      <div className="bg-gray-900 text-white p-5 rounded-lg mb-6">
        <div className="text-emerald-400 text-[10px] mb-1">// RESUME_VERSION_3.12</div>
        <h1 className="text-2xl font-bold text-white">{data.full_name || 'Developer Name'}</h1>
        <p className="text-gray-400 text-xs">{data.experience?.[0]?.title || 'Software Architect'}</p>
        <div className="flex flex-wrap gap-3 text-[10px] text-gray-300 mt-3 pt-3 border-t border-gray-800">
          <span>email: "{data.email}"</span>
          <span>phone: "{data.phone}"</span>
          <span>github: "{data.github}"</span>
        </div>
      </div>

      {data.summary && (
        <div className="mb-5 bg-gray-50 p-3 border-l-4 rounded-r" style={{ borderColor: primaryColor }}>
          <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">&lt;Summary&gt;</div>
          <p className="text-gray-800 font-sans text-xs">{data.summary}</p>
          <div className="text-[10px] font-bold text-gray-400 uppercase mt-1">&lt;/Summary&gt;</div>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-5">
          <div className="text-xs font-bold text-gray-900 border-b pb-1 mb-3">// WORK_EXPERIENCE</div>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between font-bold text-gray-900">
                <span>const {exp.title.replace(/\s+/g, '_')} = "{exp.company}";</span>
                <span className="text-gray-500 font-normal">{exp.start_date}..{exp.current ? 'NOW' : exp.end_date}</span>
              </div>
              <ul className="list-disc list-inside text-gray-700 font-sans mt-1 space-y-0.5">
                {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.skills && (
        <div>
          <div className="text-xs font-bold text-gray-900 border-b pb-1 mb-2">// SKILL_STACK</div>
          <div className="flex flex-wrap gap-1.5">
            {Object.values(data.skills).flat().map((skill, i) => (
              <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-800 rounded font-semibold text-[10px]">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
