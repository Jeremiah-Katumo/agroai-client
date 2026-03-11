import React, { useState } from 'react';
import { Sprout, Mail, Lock, User, ArrowRight, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

export const Auth = ({ onLogin }: AuthProps) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'reset') {
      alert('Password reset link sent to ' + email);
      setMode('login');
      return;
    }
    // Simulate login
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-agro-light flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
      >
        <div className="bg-agro-green p-8 text-center text-white">
          <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sprout className="text-agro-green w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold">AgroAI Platform</h1>
          <p className="text-white/70 text-sm mt-1">
            {mode === 'login' && 'Welcome back to your farm'}
            {mode === 'signup' && 'Join the precision farming revolution'}
            {mode === 'reset' && 'Recover your account access'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/20 focus:border-agro-green transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/20 focus:border-agro-green transition-all"
                placeholder="farmer@agroai.com"
              />
            </div>
          </div>

          {mode !== 'reset' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/20 focus:border-agro-green transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          {mode !== 'reset' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Account Type (Demo Role)</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/20 focus:border-agro-green transition-all appearance-none"
              >
                <option value="customer">Customer (Marketplace)</option>
                <option value="farmer">Farmer (Management)</option>
                <option value="vendor">Vendor (Seller)</option>
                <option value="technician">Technician (IoT/Sensors)</option>
                <option value="admin">Administrator (Full Access)</option>
              </select>
            </div>
          )}

          {mode === 'login' && (
            <div className="flex justify-end">
              <button 
                type="button"
                onClick={() => setMode('reset')}
                className="text-xs font-bold text-agro-green hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-3 bg-agro-green text-white rounded-xl font-bold shadow-lg shadow-agro-green/20 hover:bg-agro-green/90 transition-all flex items-center justify-center gap-2 group"
          >
            {mode === 'login' && 'Sign In'}
            {mode === 'signup' && 'Create Account'}
            {mode === 'reset' && 'Send Reset Link'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="text-center pt-4">
            {mode === 'login' ? (
              <p className="text-sm text-slate-500">
                Don't have an account? {' '}
                <button type="button" onClick={() => setMode('signup')} className="text-agro-green font-bold hover:underline">Sign Up</button>
              </p>
            ) : (
              <p className="text-sm text-slate-500">
                Already have an account? {' '}
                <button type="button" onClick={() => setMode('login')} className="text-agro-green font-bold hover:underline">Sign In</button>
              </p>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
};
