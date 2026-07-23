import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 text-center">
      <div className="glass-panel p-12 rounded-3xl space-y-6 max-w-md w-full">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 text-brand-500 mx-auto flex items-center justify-center font-extrabold text-2xl font-heading">
          404
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold font-heading">Page Not Found</h1>
          <p className="text-xs text-gray-500">The page you are looking for does not exist or has been moved.</p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};
