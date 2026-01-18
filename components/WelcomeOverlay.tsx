
import React from 'react';

interface WelcomeOverlayProps {
  onReset: () => void;
}

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({ onReset }) => {
  return (
    <div className="glass rounded-3xl p-12 text-center transition-all duration-700 animate-in fade-in zoom-in slide-in-from-bottom-8">
      <div className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
      
      <h2 className="text-4xl font-bold text-white mb-4">Authentication Successful</h2>
      <p className="text-slate-400 text-lg mb-10 max-w-xs mx-auto leading-relaxed">
        You've successfully accessed the ethereal realm. Redirecting to your dashboard...
      </p>

      <div className="flex flex-col gap-4">
        <button 
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition-all duration-300"
          onClick={() => window.location.reload()}
        >
          Go to Dashboard
        </button>
        <button 
          onClick={onReset}
          className="text-sm text-slate-500 hover:text-slate-300 transition-colors py-2"
        >
          Sign out of this session
        </button>
      </div>
    </div>
  );
};
