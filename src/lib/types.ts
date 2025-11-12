export interface Pollutant {
  name: 'PM2.5' | 'PM10' | 'O3' | 'NO2' | 'SO2' | 'CO' | 'CO2' | 'Pb';
  value: number;
  unit: string;
}

export interface AqiData {
  id: number;
  city: string;
  aqi: number;
  category: string;
  className: string;
  pollutants: Pollutant[];
  mainPollutants: string;
  recordedAt: string;
  trend?: 'rising' | 'falling' | 'stable';
  trendReason?: string;
}

export interface HealthRecs {
  healthImpactSummary: string;
  recommendedActions: string;
  preventiveTips: string;
  trendSuggestion?: string;
}

export type CityAqiData = {
  city: string;
  aqi: number;
  category: string;
};

export type Alert = {
  id: number;
  message: string;
  issuedBy: string; // Admin username
  createdAt: string;
};
