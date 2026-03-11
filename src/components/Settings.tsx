import React from 'react';
import { User, Bell, Shield, CreditCard, Smartphone, Globe, Lock } from 'lucide-react';
import { UserRole } from '../types';

export const SettingsView = ({ role }: { role: UserRole }) => {
  const sections = [
    { title: 'Profile Information', icon: User, description: 'Update your personal details and farm location.' },
    { title: 'Security', icon: Lock, description: 'Manage your password and two-factor authentication.' },
    { title: 'Notifications', icon: Bell, description: 'Configure alerts for crop health and market updates.' },
    { title: 'Payment Methods', icon: CreditCard, description: 'Manage your billing information and store payouts.' },
    { title: 'Connected Devices', icon: Smartphone, description: 'Manage your IoT sensor nodes and drone connections.' },
    { title: 'Privacy', icon: Shield, description: 'Control how your farm data is shared with AI models.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500">Manage your account preferences and system configurations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section) => (
          <button 
            key={section.title}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-left flex gap-4 group"
          >
            <div className="w-12 h-12 bg-agro-light rounded-xl flex items-center justify-center shrink-0 group-hover:bg-agro-green/10 transition-colors">
              <section.icon className="w-6 h-6 text-agro-green" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">{section.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{section.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900">System Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-slate-50">
            <div>
              <p className="text-sm font-bold text-slate-900">Automatic Irrigation</p>
              <p className="text-xs text-slate-500">Allow AI to trigger irrigation based on soil moisture.</p>
            </div>
            <div className="w-12 h-6 bg-agro-green rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-50">
            <div>
              <p className="text-sm font-bold text-slate-900">Market Price Alerts</p>
              <p className="text-xs text-slate-500">Get notified when crop prices reach your target.</p>
            </div>
            <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-bold text-slate-900">Data Sharing</p>
              <p className="text-xs text-slate-500">Share anonymized data to improve global AI models.</p>
            </div>
            <div className="w-12 h-6 bg-agro-green rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button className="px-6 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600">Discard Changes</button>
        <button className="px-6 py-2 bg-agro-green text-white rounded-xl text-sm font-bold shadow-lg shadow-agro-green/20">Save Settings</button>
      </div>
    </div>
  );
};
