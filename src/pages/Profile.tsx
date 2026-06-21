import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { KeyRound, Mail } from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser, login, navigateTo } = useApp();

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Redirect to admin dashboard if already logged in as admin
  useEffect(() => {
    if (currentUser?.role === 'admin') {
      navigateTo('admin');
    }
  }, [currentUser, navigateTo]);

  // Submit login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!email || !password) {
      setAuthError('Please fill in all fields');
      return;
    }
    const res = login(email, password);
    if (res.success) {
      setEmail('');
      setPassword('');
      navigateTo('admin');
    } else {
      setAuthError(res.error || 'Invalid email or password');
    }
  };

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        <div className="mx-auto max-w-md bg-white border border-[#E2D4C5]/30 rounded-3xl overflow-hidden shadow-sm mt-8 text-left">
          
          <div className="border-b border-[#E2D4C5]/30 bg-[#FAF7F2]/60 px-6 py-4 text-center">
            <h2 className="font-serif text-xl font-bold text-earth-dark">Admin Access Portal</h2>
            <p className="text-xs text-earth/60 mt-1">Authorized store administrators only</p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 font-semibold">
                {authError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-earth block mb-1">Admin Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4.5 w-4.5 text-earth/50" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@stitchandbloom.com"
                    className="w-full rounded-xl border border-[#E2D4C5] pl-10 pr-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-earth block mb-1">Password</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-3.5 h-4.5 w-4.5 text-earth/50" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#E2D4C5] pl-10 pr-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary hover:bg-primary-dark text-white py-3 text-sm font-semibold tracking-wider transition shadow-md"
              >
                Enter Dashboard
              </button>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mt-6 text-[11px] text-earth/80 space-y-1">
                <p className="font-bold text-primary-dark">Admin Credentials:</p>
                <p>• <strong>Email:</strong> admin@stitchandbloom.com</p>
                <p>• <strong>Password:</strong> admin123</p>
              </div>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
};
