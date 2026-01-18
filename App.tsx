
import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { WelcomeOverlay } from './components/WelcomeOverlay';

const App: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return <WelcomeOverlay onReset={() => setIsSuccess(false)} />;
  }

  return (
    <div className="glass rounded-3xl p-8 md:p-12 transition-all duration-500 ease-in-out transform hover:scale-[1.01]">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-indigo-500/20 border border-indigo-500/30">
          <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0015 7.411c0-1.258-.232-2.46-.657-3.571m-3.273 11.126A13.047 13.047 0 005.493 8.5M12 11a13.047 13.047 0 01-5.753-4.5M12 11a13.047 13.047 0 015.753 4.5M12 11V3m0 8l4.553 2.276A1 1 0 0117 14.17V19a2 2 0 01-2 2h-1"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="mt-2 text-slate-400 font-light">
          {isLogin ? 'Enter your credentials to access your dashboard' : 'Join our premium community today'}
        </p>
      </div>

      {isLogin ? (
        <LoginForm onSubmit={handleSubmit} isLoading={isLoading} />
      ) : (
        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />
      )}

      <div className="mt-8 text-center">
        <button 
          onClick={toggleMode}
          className="text-sm text-slate-400 hover:text-indigo-400 transition-colors duration-300"
        >
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
        </button>
      </div>
    </div>
  );
};

export default App;
