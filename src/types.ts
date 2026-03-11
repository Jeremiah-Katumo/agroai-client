export type UserRole = 'farmer' | 'technician' | 'admin' | 'customer' | 'vendor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'fertilizer' | 'pesticide' | 'cure' | 'tool' | 'seed';
  image: string;
  vendorId: string;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface SensorData {
  id: string;
  type: 'soil_moisture' | 'temperature' | 'humidity' | 'ph' | 'co2' | 'light';
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  lastUpdated: string;
  fieldId: string;
}

export interface Field {
  id: string;
  name: string;
  crop: string;
  area: number; // in hectares
  healthScore: number; // 0-100
  yieldPrediction: number; // in tons
  status: 'healthy' | 'stress' | 'disease';
  pestRisk: 'low' | 'medium' | 'high';
  diseaseRisk: 'low' | 'medium' | 'high';
}

export interface Alert {
  id: string;
  type: 'irrigation' | 'pest' | 'disease' | 'sensor_failure';
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface PredictionData {
  date: string;
  predictedYield: number;
  actualYield?: number;
}
