import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Activity, 
  BrainCircuit, 
  Bell, 
  Settings, 
  Users,
  Sprout,
  Droplets,
  Thermometer,
  Wind,
  Zap,
  ChevronRight,
  LogOut,
  UserCircle,
  ShoppingBag,
  Store as StoreIcon,
  Bug,
  ShieldAlert,
  TrendingUp,
  Edit3,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { UserRole, Field, SensorData, Alert, User } from './types';
import { Auth } from './components/Auth';
import { Store } from './components/Store';
import { VendorDashboard } from './components/Vendor';
import { SettingsView } from './components/Settings';
import { UsersView } from './components/Users';

// Mock Data
const MOCK_FIELDS: Field[] = [
  { id: 'f1', name: 'North Field', crop: 'Corn', area: 50, healthScore: 88, yieldPrediction: 450, status: 'healthy', pestRisk: 'low', diseaseRisk: 'low' },
  { id: 'f2', name: 'East Valley', crop: 'Soybeans', area: 35, healthScore: 65, yieldPrediction: 210, status: 'stress', pestRisk: 'medium', diseaseRisk: 'high' },
  { id: 'f3', name: 'Hillside', crop: 'Wheat', area: 20, healthScore: 92, yieldPrediction: 180, status: 'healthy', pestRisk: 'low', diseaseRisk: 'low' },
];

const MOCK_SENSORS: SensorData[] = [
  { id: 's1', type: 'soil_moisture', value: 32, unit: '%', status: 'normal', lastUpdated: '2 mins ago', fieldId: 'f1' },
  { id: 's2', type: 'temperature', value: 24.5, unit: '°C', status: 'normal', lastUpdated: '5 mins ago', fieldId: 'f1' },
  { id: 's3', type: 'soil_moisture', value: 18, unit: '%', status: 'warning', lastUpdated: '1 min ago', fieldId: 'f2' },
  { id: 's4', type: 'ph', value: 6.2, unit: 'pH', status: 'normal', lastUpdated: '10 mins ago', fieldId: 'f3' },
];

const MOCK_ALERTS: Alert[] = [
  { id: 'a1', type: 'irrigation', severity: 'high', message: 'Low soil moisture detected in East Valley. Irrigation recommended.', timestamp: '10 mins ago', isRead: false },
  { id: 'a2', type: 'pest', severity: 'medium', message: 'Potential pest activity detected via drone imagery in North Field.', timestamp: '1 hour ago', isRead: false },
];

// --- Components ---

const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  user,
  onLogout
}: { 
  activeTab: string, 
  setActiveTab: (tab: string) => void,
  user: User,
  onLogout: () => void
}) => {
  const menuItems = [
    { id: 'store', label: 'Marketplace', icon: StoreIcon, roles: ['customer', 'farmer', 'vendor', 'admin', 'technician'] },
    { id: 'dashboard', label: 'Management', icon: LayoutDashboard, roles: ['farmer', 'technician', 'admin'] },
    { id: 'vendor', label: 'Vendor Portal', icon: ShoppingBag, roles: ['vendor', 'admin'] },
    { id: 'map', label: 'Field Map', icon: MapIcon, roles: ['farmer', 'admin', 'technician'] },
    { id: 'sensors', label: 'IoT Network', icon: Activity, roles: ['farmer', 'technician', 'admin'] },
    { id: 'ai', label: 'AI Insights', icon: BrainCircuit, roles: ['farmer', 'admin'] },
    { id: 'users', label: 'User Management', icon: Users, roles: ['admin'] },
    { id: 'alerts', label: 'Alerts', icon: Bell, roles: ['farmer', 'technician', 'admin', 'customer'], badge: 2 },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['admin', 'technician', 'farmer', 'customer', 'vendor'] },
  ];

  return (
    <div className="w-64 bg-agro-green h-screen text-white flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="bg-white p-2 rounded-lg">
          <Sprout className="text-agro-green w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">AgroAI</h1>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto no-scrollbar">
        {menuItems.filter(item => item.roles.includes(user.role)).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-white/10 text-white shadow-sm" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-agro-accent" : "group-hover:text-agro-accent")} />
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-agro-accent/20 flex items-center justify-center border border-agro-accent/40">
            <UserCircle className="w-6 h-6 text-agro-accent" />
          </div>
          <div>
            <p className="text-sm font-semibold truncate w-32">{user.name}</p>
            <p className="text-[10px] text-white/40 capitalize">{user.role}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-white/60 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

const FieldMapView = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Interactive Field Map</h2>
          <p className="text-slate-500">Spatial visualization of crop health and sensor locations</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium flex items-center gap-2">
            <Wind className="w-4 h-4" /> Weather Overlay
          </button>
          <button className="px-4 py-2 bg-agro-green text-white rounded-lg text-sm font-medium">
            Drone Scan
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm h-[600px] relative overflow-hidden">
        {/* Simulated Map */}
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
          <svg viewBox="0 0 800 600" className="w-full h-full">
            <path d="M100,100 L400,100 L450,300 L150,350 Z" fill="#8BC34A" fillOpacity="0.4" stroke="#2D5A27" strokeWidth="2" className="cursor-pointer hover:fill-opacity-60 transition-all" />
            <text x="200" y="220" className="text-xs font-bold fill-agro-green pointer-events-none">North Field (Corn)</text>
            
            <path d="M420,110 L700,150 L680,400 L460,350 Z" fill="#FFC107" fillOpacity="0.4" stroke="#FF9800" strokeWidth="2" className="cursor-pointer hover:fill-opacity-60 transition-all" />
            <text x="520" y="260" className="text-xs font-bold fill-amber-800 pointer-events-none">East Valley (Soybeans)</text>
            
            <path d="M160,370 L440,370 L420,550 L100,520 Z" fill="#4CAF50" fillOpacity="0.4" stroke="#1B5E20" strokeWidth="2" className="cursor-pointer hover:fill-opacity-60 transition-all" />
            <text x="220" y="480" className="text-xs font-bold fill-green-900 pointer-events-none">Hillside (Wheat)</text>

            {/* Sensor Pins */}
            <circle cx="250" cy="200" r="6" fill="#2D5A27" className="animate-pulse" />
            <circle cx="550" cy="250" r="6" fill="#F44336" className="animate-pulse" />
            <circle cx="280" cy="450" r="6" fill="#2D5A27" className="animate-pulse" />
          </svg>
        </div>

        {/* Map Controls */}
        <div className="absolute top-8 right-8 flex flex-col gap-2">
          <div className="bg-white p-2 rounded-lg shadow-lg border border-slate-100 flex flex-col gap-2">
            <button className="p-2 hover:bg-slate-50 rounded-md"><Zap className="w-4 h-4 text-slate-600" /></button>
            <button className="p-2 hover:bg-slate-50 rounded-md"><Activity className="w-4 h-4 text-slate-600" /></button>
            <button className="p-2 hover:bg-slate-50 rounded-md"><Droplets className="w-4 h-4 text-slate-600" /></button>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100">
          <h4 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-wider">Map Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-agro-accent/40 border border-agro-green" />
              <span className="text-[10px] font-medium text-slate-600">Optimal Health</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-amber-400/40 border border-amber-600" />
              <span className="text-[10px] font-medium text-slate-600">Stress Detected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-agro-green animate-pulse" />
              <span className="text-[10px] font-medium text-slate-600">Active Sensor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SensorView = ({ sensors, onAdd, onEdit, onDelete }: { sensors: SensorData[], onAdd: () => void, onEdit: (s: SensorData) => void, onDelete: (id: string) => void }) => {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">IoT Sensor Network</h2>
          <p className="text-slate-500">Real-time telemetry from field-deployed ESP32 nodes</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onAdd}
            className="px-4 py-2 bg-agro-green text-white rounded-lg text-sm font-medium"
          >
            Add Node
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sensors.map((sensor) => (
          <div key={sensor.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                sensor.status === 'normal' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
              )}>
                {sensor.type === 'soil_moisture' && <Droplets className="w-5 h-5" />}
                {sensor.type === 'temperature' && <Thermometer className="w-5 h-5" />}
                {sensor.type === 'ph' && <Activity className="w-5 h-5" />}
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                sensor.status === 'normal' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
              )}>
                {sensor.status}
              </span>
            </div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{sensor.type.replace('_', ' ')}</p>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-2xl font-bold text-slate-900">{sensor.value}</p>
              <p className="text-sm font-medium text-slate-500">{sensor.unit}</p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
              <span className="text-[10px] text-slate-400">Node: {sensor.id}</span>
              <span className="text-[10px] text-slate-400">{sensor.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">All Nodes</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">Node ID</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Value</th>
              <th className="px-6 py-3">Connectivity</th>
              <th className="px-6 py-3">Battery</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sensors.map(sensor => (
              <tr key={sensor.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{sensor.id}</td>
                <td className="px-6 py-4 text-sm text-slate-500 capitalize">{sensor.type.replace('_', ' ')}</td>
                <td className="px-6 py-4 text-sm font-bold text-slate-700">{sensor.value}{sensor.unit}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      <div className="w-1 h-2 bg-agro-accent rounded-full" />
                      <div className="w-1 h-3 bg-agro-accent rounded-full" />
                      <div className="w-1 h-4 bg-agro-accent rounded-full" />
                    </div>
                    <span className="text-xs text-slate-500">LoRaWAN</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-4 border border-slate-300 rounded-sm p-0.5 relative">
                      <div className="h-full bg-green-500 rounded-sm" style={{ width: '85%' }} />
                      <div className="absolute -right-1 top-1 w-1 h-2 bg-slate-300 rounded-r-sm" />
                    </div>
                    <span className="text-xs text-slate-500">85%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-xs text-slate-700">Online</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onEdit(sensor)} className="p-1 text-slate-400 hover:text-agro-green"><Edit3 className="w-4 h-4" /></button>
                    <button onClick={() => onDelete(sensor.id)} className="p-1 text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AIInsightsView = () => {
  const yieldData = [
    { year: '2021', actual: 400, predicted: 380 },
    { year: '2022', actual: 420, predicted: 430 },
    { year: '2023', actual: 390, predicted: 410 },
    { year: '2024', actual: 450, predicted: 440 },
    { year: '2025', predicted: 480 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">AI Predictive Analytics</h2>
          <p className="text-slate-500">Hybrid models (LSTM + XGBoost) for yield and health forecasting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Yield Prediction Forecast</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip />
                <Line type="monotone" dataKey="actual" stroke="#2D5A27" strokeWidth={3} dot={{ r: 4, fill: '#2D5A27' }} />
                <Line type="monotone" dataKey="predicted" stroke="#8BC34A" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#8BC34A' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-agro-green" />
              <span className="text-xs text-slate-500">Actual Yield</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-agro-accent border-dashed border-t" />
              <span className="text-xs text-slate-500">AI Prediction</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Computer Vision Health Analysis</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative rounded-xl overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/crop1/400/300" 
                className="w-full h-40 object-cover" 
                referrerPolicy="no-referrer"
                alt="Drone scan 1"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-bold">View Analysis</span>
              </div>
              <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                HEALTHY
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/crop2/400/300" 
                className="w-full h-40 object-cover" 
                referrerPolicy="no-referrer"
                alt="Drone scan 2"
              />
              <div className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                STRESS DETECTED
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-agro-accent/20 flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4 text-agro-accent" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">EfficientNet-B0 Analysis</p>
                  <p className="text-[10px] text-slate-500">Confidence: 98.4%</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Recent drone imagery indicates a 12% increase in leaf wetness in the East Valley. 
              Model predicts a 15% risk of fungal growth if current humidity levels persist.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';

const DashboardView = ({ fields, onAdd, onEdit, onDelete }: { fields: Field[], onAdd: () => void, onEdit: (f: Field) => void, onDelete: (id: string) => void }) => {
  const stats = [
    { label: 'Yield Prediction', value: '840 tons', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Disease Risk', value: 'High (East)', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Pest Activity', value: 'Medium', icon: Bug, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Avg Health', value: '82%', icon: Activity, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const chartData = [
    { name: 'Mon', moisture: 32, temp: 22 },
    { name: 'Tue', moisture: 30, temp: 24 },
    { name: 'Wed', moisture: 28, temp: 25 },
    { name: 'Thu', moisture: 35, temp: 23 },
    { name: 'Fri', moisture: 33, temp: 21 },
    { name: 'Sat', moisture: 31, temp: 22 },
    { name: 'Sun', moisture: 29, temp: 24 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Farm Management</h2>
          <p className="text-slate-500">Real-time status and predictive insights</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Export Report
          </button>
          <button 
            onClick={onAdd}
            className="px-4 py-2 bg-agro-green text-white rounded-lg text-sm font-medium hover:bg-agro-green/90 transition-colors"
          >
            Add Field
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">Environmental Trends</h3>
            <select className="text-xs bg-slate-50 border-none rounded-md px-2 py-1">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8BC34A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8BC34A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="moisture" stroke="#8BC34A" fillOpacity={1} fill="url(#colorMoisture)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Field Health & Risk</h3>
          <div className="space-y-4">
            {fields.map(field => (
              <div key={field.id} className="p-4 rounded-xl border border-slate-50 bg-slate-50/50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-sm text-slate-900">{field.name}</p>
                    <p className="text-xs text-slate-500">{field.crop}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      field.status === 'healthy' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {field.status}
                    </span>
                    <div className="flex gap-1">
                      <button onClick={() => onEdit(field)} className="p-1 text-slate-400 hover:text-agro-green"><Edit3 className="w-3 h-3" /></button>
                      <button onClick={() => onDelete(field.id)} className="p-1 text-slate-400 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-500 flex items-center gap-1"><ShieldAlert className="w-3 h-3" /> Disease Risk</span>
                    <span className={cn("font-bold", field.diseaseRisk === 'high' ? 'text-red-500' : 'text-slate-700')}>{field.diseaseRisk.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-500 flex items-center gap-1"><Bug className="w-3 h-3" /> Pest Risk</span>
                    <span className={cn("font-bold", field.pestRisk === 'high' ? 'text-red-500' : 'text-slate-700')}>{field.pestRisk.toUpperCase()}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-3">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", field.healthScore > 80 ? "bg-agro-accent" : "bg-amber-500")}
                    style={{ width: `${field.healthScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('store');
  const [fields, setFields] = useState<Field[]>(MOCK_FIELDS);
  const [sensors, setSensors] = useState<SensorData[]>(MOCK_SENSORS);

  // Field Management
  const [isAddingField, setIsAddingField] = useState(false);
  const [editingField, setEditingField] = useState<Field | null>(null);
  const [newField, setNewField] = useState<Partial<Field>>({
    name: '',
    crop: '',
    area: 0,
    healthScore: 100,
    yieldPrediction: 0,
    status: 'healthy',
    pestRisk: 'low',
    diseaseRisk: 'low'
  });

  const handleAddField = (e: React.FormEvent) => {
    e.preventDefault();
    const field: Field = {
      ...newField as Field,
      id: 'f' + Date.now()
    };
    setFields([...fields, field]);
    setIsAddingField(false);
    setNewField({ name: '', crop: '', area: 0, healthScore: 100, yieldPrediction: 0, status: 'healthy', pestRisk: 'low', diseaseRisk: 'low' });
  };

  const handleEditField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingField) return;
    setFields(fields.map(f => f.id === editingField.id ? editingField : f));
    setEditingField(null);
  };

  const handleDeleteField = (id: string) => {
    if (confirm('Are you sure you want to delete this field?')) {
      setFields(fields.filter(f => f.id !== id));
    }
  };

  // Sensor Management
  const [isAddingSensor, setIsAddingSensor] = useState(false);
  const [editingSensor, setEditingSensor] = useState<SensorData | null>(null);
  const [newSensor, setNewSensor] = useState<Partial<SensorData>>({
    type: 'soil_moisture',
    value: 0,
    unit: '%',
    status: 'normal',
    lastUpdated: 'Just now',
    fieldId: 'f1'
  });

  const handleAddSensor = (e: React.FormEvent) => {
    e.preventDefault();
    const sensor: SensorData = {
      ...newSensor as SensorData,
      id: 's' + Date.now()
    };
    setSensors([...sensors, sensor]);
    setIsAddingSensor(false);
    setNewSensor({ type: 'soil_moisture', value: 0, unit: '%', status: 'normal', lastUpdated: 'Just now', fieldId: 'f1' });
  };

  const handleEditSensor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSensor) return;
    setSensors(sensors.map(s => s.id === editingSensor.id ? editingSensor : s));
    setEditingSensor(null);
  };

  const handleDeleteSensor = (id: string) => {
    if (confirm('Are you sure you want to delete this sensor node?')) {
      setSensors(sensors.filter(s => s.id !== id));
    }
  };

  const handleLogin = (role: UserRole) => {
    setUser({
      id: 'u1',
      email: 'farmer@agroai.com',
      name: 'Jeremiah Kurwah',
      role: role
    });
    // Set default tab based on role
    if (role === 'customer') setActiveTab('store');
    else if (role === 'vendor') setActiveTab('vendor');
    else if (role === 'admin') setActiveTab('dashboard');
    else if (role === 'technician') setActiveTab('sensors');
    else setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('store');
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-agro-light">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={handleLogout} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-600">System Online</span>
            </div>
            <div className="text-xs text-slate-400 font-medium hidden sm:block">
              Last Sync: {new Date().toLocaleTimeString()}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 bg-white rounded-xl border border-slate-200 shadow-sm relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900">{user.name}</p>
                <p className="text-[10px] text-slate-500 capitalize">{user.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-agro-green flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'store' && <Store />}
            {activeTab === 'dashboard' && <DashboardView fields={fields} onAdd={() => setIsAddingField(true)} onEdit={setEditingField} onDelete={handleDeleteField} />}
            {activeTab === 'vendor' && <VendorDashboard />}
            {activeTab === 'map' && <FieldMapView />}
            {activeTab === 'sensors' && <SensorView sensors={sensors} onAdd={() => setIsAddingSensor(true)} onEdit={setEditingSensor} onDelete={handleDeleteSensor} />}
            {activeTab === 'ai' && <AIInsightsView />}
            {activeTab === 'users' && <UsersView />}
            {activeTab === 'settings' && <SettingsView role={user.role} />}
            {activeTab === 'alerts' && (
              <div className="max-w-3xl mx-auto space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Notifications & Alerts</h2>
                {MOCK_ALERTS.map(alert => (
                  <div key={alert.id} className={cn(
                    "p-6 rounded-2xl border shadow-sm flex gap-4",
                    alert.severity === 'high' ? "bg-red-50 border-red-100" : "bg-white border-slate-100"
                  )}>
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                      alert.severity === 'high' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {alert.type === 'irrigation' ? <Droplets className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900">{alert.message}</h4>
                        <span className="text-[10px] text-slate-400 font-medium">{alert.timestamp}</span>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button className="px-4 py-1.5 bg-agro-green text-white text-xs font-bold rounded-lg">Take Action</button>
                        <button className="px-4 py-1.5 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg">Dismiss</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Field Modal */}
        {(isAddingField || editingField) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => { setIsAddingField(false); setEditingField(null); }} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-3xl shadow-2xl relative overflow-hidden">
              <form onSubmit={isAddingField ? handleAddField : handleEditField} className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">{isAddingField ? 'Add New Field' : 'Edit Field'}</h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Field Name</label>
                    <input required type="text" value={isAddingField ? newField.name : editingField?.name} onChange={e => isAddingField ? setNewField({...newField, name: e.target.value}) : setEditingField({...editingField!, name: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Crop Type</label>
                      <input required type="text" value={isAddingField ? newField.crop : editingField?.crop} onChange={e => isAddingField ? setNewField({...newField, crop: e.target.value}) : setEditingField({...editingField!, crop: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Area (Acres)</label>
                      <input required type="number" value={isAddingField ? newField.area : editingField?.area} onChange={e => isAddingField ? setNewField({...newField, area: parseFloat(e.target.value)}) : setEditingField({...editingField!, area: parseFloat(e.target.value)})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                      <select value={isAddingField ? newField.status : editingField?.status} onChange={e => isAddingField ? setNewField({...newField, status: e.target.value as any}) : setEditingField({...editingField!, status: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                        <option value="healthy">Healthy</option>
                        <option value="stress">Stress</option>
                        <option value="warning">Warning</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Pest Risk</label>
                      <select value={isAddingField ? newField.pestRisk : editingField?.pestRisk} onChange={e => isAddingField ? setNewField({...newField, pestRisk: e.target.value as any}) : setEditingField({...editingField!, pestRisk: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Disease Risk</label>
                      <select value={isAddingField ? newField.diseaseRisk : editingField?.diseaseRisk} onChange={e => isAddingField ? setNewField({...newField, diseaseRisk: e.target.value as any}) : setEditingField({...editingField!, diseaseRisk: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => { setIsAddingField(false); setEditingField(null); }} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-agro-green text-white rounded-xl font-bold">{isAddingField ? 'Add Field' : 'Save Changes'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {/* Sensor Modal */}
        {(isAddingSensor || editingSensor) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => { setIsAddingSensor(false); setEditingSensor(null); }} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-3xl shadow-2xl relative overflow-hidden">
              <form onSubmit={isAddingSensor ? handleAddSensor : handleEditSensor} className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">{isAddingSensor ? 'Add New Node' : 'Edit Node'}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Sensor Type</label>
                      <select value={isAddingSensor ? newSensor.type : editingSensor?.type} onChange={e => isAddingSensor ? setNewSensor({...newSensor, type: e.target.value as any}) : setEditingSensor({...editingSensor!, type: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                        <option value="soil_moisture">Soil Moisture</option>
                        <option value="temperature">Temperature</option>
                        <option value="ph">Soil pH</option>
                        <option value="humidity">Humidity</option>
                        <option value="co2">CO2</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Field ID</label>
                      <select value={isAddingSensor ? newSensor.fieldId : editingSensor?.fieldId} onChange={e => isAddingSensor ? setNewSensor({...newSensor, fieldId: e.target.value}) : setEditingSensor({...editingSensor!, fieldId: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                        {fields.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Current Value</label>
                      <input required type="number" value={isAddingSensor ? newSensor.value : editingSensor?.value} onChange={e => isAddingSensor ? setNewSensor({...newSensor, value: parseFloat(e.target.value)}) : setEditingSensor({...editingSensor!, value: parseFloat(e.target.value)})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Unit</label>
                      <input required type="text" value={isAddingSensor ? newSensor.unit : editingSensor?.unit} onChange={e => isAddingSensor ? setNewSensor({...newSensor, unit: e.target.value}) : setEditingSensor({...editingSensor!, unit: e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                    <select value={isAddingSensor ? newSensor.status : editingSensor?.status} onChange={e => isAddingSensor ? setNewSensor({...newSensor, status: e.target.value as any}) : setEditingSensor({...editingSensor!, status: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                      <option value="normal">Normal</option>
                      <option value="warning">Warning</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => { setIsAddingSensor(false); setEditingSensor(null); }} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-agro-green text-white rounded-xl font-bold">{isAddingSensor ? 'Add Node' : 'Save Changes'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
