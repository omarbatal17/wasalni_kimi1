export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type Screen = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'home' 
  | 'results' 
  | 'bus-route' 
  | 'metro-route' 
  | 'train-route' 
  | 'navigation' 
  | 'trips' 
  | 'saved' 
  | 'profile' 
  | 'settings';

export type TransportMode = 'all' | 'bus' | 'metro' | 'train' | 'tram';

export interface RouteOption {
  id: string;
  mode: TransportMode;
  duration: number;
  price: number;
  transfers: number;
  departureTime: string;
  arrivalTime: string;
  co2Saved?: number;
  isAiRecommended?: boolean;
}

export interface SavedLocation {
  id: string;
  name: string;
  address: string;
  type: 'home' | 'work' | 'favorite';
}

export interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  duration: number;
  price: number;
  modes: TransportMode[];
  status: 'completed' | 'cancelled' | 'upcoming';
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  rating: number;
  co2Saved: number;
  tripsCount: number;
  memberSince: string;
}
