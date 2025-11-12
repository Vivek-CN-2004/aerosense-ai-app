'use server';

/**
 * @fileOverview Flow for generating personalized recommendations and preventive tips based on AQI and pollutant levels.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AqiCategorySchema = z.enum([
  'Good',
  'Moderate',
  'Unhealthy for Sensitive Groups',
  'Unhealthy',
  'Very Unhealthy',
  'Hazardous',
]);

const PersonalizedRecommendationsInputSchema = z.object({
  city: z.string().describe('The city for which to provide recommendations.'),
  aqiValue: z.number().describe('The AQI value for the city.'),
  aqiCategory: AqiCategorySchema.describe('The AQI category for the city.'),
  mainPollutants: z
    .string()
    .describe('The main pollutants affecting the air quality in the city.'),
  userProfile: z
    .string()
    .optional()
    .describe('Optional user profile information for personalized tips.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  healthImpactSummary: z
    .string()
    .describe('A summary of the potential health impacts.'),
  recommendedActions: z
    .string()
    .describe('A list of recommended actions to take.'),
  preventiveTips: z
    .string()
    .describe('A list of preventive tips to follow.'),
  trendSuggestion: z
    .string()
    .optional()
    .describe('A suggestion for an AQI trend, if available.'),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const personalizedRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are AeroSense, an AI assistant providing personalized air quality recommendations.

Based on the following information about the air quality in {{city}}, provide a health impact summary, recommended actions, and preventive tips.

AQI Value: {{aqiValue}}
AQI Category: {{aqiCategory}}
Main Pollutants: {{mainPollutants}}

Consider the following user profile information when generating the tips (if available): {{userProfile}}

Format the output as follows:

Health Impact Summary: [A concise summary of potential health impacts]
Recommended Actions: [A list of actionable steps to take]
Preventive Tips: [A list of preventive measures to follow]
Trend Suggestion: [A suggestion for an AQI trend, if available]`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedRecommendationsPrompt(input);
    return output!;
  }
);
