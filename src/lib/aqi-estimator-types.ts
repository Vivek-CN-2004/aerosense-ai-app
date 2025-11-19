import { z } from 'zod';

export const OfflineAqiEstimatorInputSchema = z.object({
  visibility: z.string().describe("User's observation of visibility."),
  smokeSmell: z.string().describe("User's observation of smoke smell."),
  dustLevel: z.string().describe("User's observation of dust level."),
  trafficDensity: z.string().describe("User's observation of traffic density."),
  weatherType: z.string().describe("User's observation of the weather."),
});
export type OfflineAqiEstimatorInput = z.infer<
  typeof OfflineAqiEstimatorInputSchema
>;

export const OfflineAqiEstimatorOutputSchema = z.object({
  estimatedAqi: z.string().describe('The estimated AQI range, e.g., "150-200".'),
  aqiCategory: z.string().describe('The AQI category, e.g., "Unhealthy".'),
  reason: z
    .string()
    .describe('The reasoning for the estimation based on the inputs.'),
  healthImpactSummary: z
    .string()
    .describe('A summary of potential health impacts.'),
  safetyRecommendations: z
    .string()
    .describe('A list of safety recommendations.'),
  generalPollutionTips: z
    .string()
    .describe('A list of general pollution reduction tips.'),
});
export type OfflineAqiEstimatorOutput = z.infer<
  typeof OfflineAqiEstimatorOutputSchema
>;
