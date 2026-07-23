import React from 'react';

export const ElegantSerifTemplate = ({ data }) => {
  const primaryColor = data.theme_config?.primaryColor || '#7c2d12';

  return (
    <div className="w-full bg-white text-gray-900 p-10 shadow-sm min-h-[1050px] font-serif text-xs leading-relaxed">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-normal tracking-widest uppercase mb-1" style={{ color: primaryColor }}>
          {data.full_name || 'Full Name'}
        </h1>
        <p className="text-xs text-gray-500 uppercase tracking-widest">{data.experience?.[0]?.title}</p>
        <div className="w-12 h-0.5 mx-auto my-3" style={{ backgroundColor: primaryColor }}></div>
        <div className="text-[11px] text-gray-600 space-x-3">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>• {data.phone}</span>}
          {data.address && <span>• {data.address}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6 text-center max-w-xl mx-auto italic text-gray-700">
          <p>{data.summary}</p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-center mb-4 text-gray-800">
            — Experience —
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between font-bold text-gray-900">
                <span>{exp.title}</span>
                <span className="font-normal text-gray-500">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
              </div>
              <div className="text-gray-600 italic mb-1">{exp.company}</div>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {exp.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-center mb-3 text-gray-800">
            — Education & Credentials —
          </h2>
          {data.education.map((edu, idx) => (
            <div key={idx} className="text-center mb-2">
              <span className="font-bold">{edu.degree}</span>, {edu.institution} ({edu.start_date} - {edu.end_date})
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
