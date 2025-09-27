import React, { useState } from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('enthusiast@manifest.build');
  const [password, setPassword] = useState('password');

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">Welcome to GrapeNotes</h1>
        <p className="text-xl text-gray-300 mb-8">
          Your personal journal for exploring the world of grapes and wine. Discover varieties, log your tasting experiences, and refine your palate.
        </p>
        <div className="bg-gray-800 rounded-lg p-8 shadow-2xl max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-6">Sign In or Try the Demo</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 text-left">Email</label>
              <input 
                id="email"
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md mt-1 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="password" class="block text-sm font-medium text-gray-400 text-left">Password</label>
              <input 
                id="password"
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md mt-1 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition duration-300 transform hover:scale-105 shadow-lg"
            >
              Login / Demo
            </button>
          </form>
          <div className="mt-6 text-center">
             <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-purple-400 transition"
            >
              Access Admin Panel
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
