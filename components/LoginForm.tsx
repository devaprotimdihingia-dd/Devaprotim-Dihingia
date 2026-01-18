
import React from 'react';

interface LoginFormProps {
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Email Address</label>
        <input 
          required
          type="email" 
          placeholder="name@example.com" 
          className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center px-1">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
          <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Forgot?</a>
        </div>
        <input 
          required
          type="password" 
          placeholder="••••••••" 
          className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none input-glow transition-all duration-300"
        />
      </div>

      <div className="flex items-center space-x-2 px-1">
        <input type="checkbox" id="remember" className="rounded border-white/10 bg-slate-900/40 text-indigo-500 focus:ring-indigo-500/50" />
        <label htmlFor="remember" className="text-sm text-slate-400 select-none">Remember me for 30 days</label>
      </div>

      <button 
        disabled={isLoading}
        type="submit" 
        className="w-full relative group overflow-hidden bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/20 active:scale-[0.98] disabled:opacity-70"
      >
        <span className={isLoading ? 'opacity-0' : 'opacity-100'}>Sign In</span>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        )}
      </button>

      <div className="relative flex items-center justify-center py-2">
        <div className="border-t border-white/10 w-full"></div>
        <span className="bg-slate-900/10 px-4 text-xs text-slate-500 uppercase tracking-widest whitespace-nowrap">Or continue with</span>
        <div className="border-t border-white/10 w-full"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button type="button" className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors py-3 rounded-xl text-sm font-medium">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
          Google
        </button>
        <button type="button" className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors py-3 rounded-xl text-sm font-medium">
          <img src="https://www.svgrepo.com/show/475647/github-color.svg" className="w-5 h-5 invert" alt="Github" />
          Github
        </button>
      </div>
    </form>
  );
};
