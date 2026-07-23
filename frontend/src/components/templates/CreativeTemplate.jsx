import React from 'react';

export const CreativeTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#ec4899';

  return (
    <div className="w-full bg-white text-gray-800 shadow-sm min-h-[1050px] font-sans text-xs flex">
      {/* Sidebar */}
      <div className="w-1/3 p-6 text-white space-y-6" style={{ backgroundColor: primaryColor }}>
        {data.photo_url && (
          <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-white shadow-lg">
            <img src={data.photo_url} alt={data.full_name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-tight">{data.full_name || 'Creative Name'}</h1>
          <p className="text-xs opacity-90">{data.experience?.[0]?.title || 'Creative Professional'}</p>
        </div>

        <div className="space-y-2 text-[11px] opacity-90 border-t border-white/20 pt-4">
          <div>📧 {data.email}</div>
          <div>📞 {data.phone}</div>
          <div>📍 {data.address}</div>
          {data.portfolio && <div>🌐 {data.portfolio}</div>}
        </div>

        {data.skills && (
          <div className="border-t border-white/20 pt-4 space-y-2">
            <h3 className="font-bold text-xs uppercase tracking-wider">Top Skills</h3>
            <div className="flex flex-wrap gap-1">
              {Object.values(data.skills).flat().map((skill, i) => (
                <span key={i} className="px-2 py-0.5 bg-white/20 rounded text-[10px]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Body */}
      <div className="w-2/3 p-6 space-y-6">
        {data.summary && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience && data.experience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Work History</h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mb-4">
                <div className="font-bold text-gray-900">{exp.title}</div>
                <div className="text-xs text-pink-600 font-medium">{exp.company} | {exp.start_date} - {exp.current ? 'Present' : exp.end_date}</div>
                <ul className="list-disc list-inside text-gray-600 mt-1">
                  {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
