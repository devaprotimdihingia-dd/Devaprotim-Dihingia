
import React from 'react';

interface RegisterFormProps {
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">First Name</label>
          <input 
            required
            type="text" 
            placeholder="Jane" 
            className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Last Name</label>
          <input 
            required
            type="text" 
            placeholder="Doe" 
            className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Email Address</label>
        <input 
          required
          type="email" 
          placeholder="jane@example.com" 
          className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
        />
      </div>
      
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Password</label>
        <input 
          required
          type="password" 
          placeholder="••••••••" 
          className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
        />
      </div>

      <div className="text-[11px] text-slate-500 px-1 italic">
        By signing up, you agree to our Terms of Service and Privacy Policy.
      </div>

      <button 
        disabled={isLoading}
        type="submit" 
        className="w-full relative group overflow-hidden bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/20 active:scale-[0.98] disabled:opacity-70 mt-2"
      >
        <span className={isLoading ? 'opacity-0' : 'opacity-100'}>Create Account</span>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        )}
      </button>
    </form>
  );
};
