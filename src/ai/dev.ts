import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-recommendations.ts';
import '@/ai/flows/location-based-suggestions.ts';
import '@/ai/flows/health-impact-assessment.ts';
import '@/ai/flows/offline-aqi-estimator.ts';
