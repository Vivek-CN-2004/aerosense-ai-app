'use server';

/**
 * @fileOverview An AI agent for assessing the health impacts of AQI.
 *
 * - assessHealthImpact - A function that assesses the health impacts based on AQI value and category.
 * - HealthImpactAssessmentInput - The input type for the assessHealthImpact function.
 * - HealthImpactAssessmentOutput - The return type for the assessHealthImpact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthImpactAssessmentInputSchema = z.object({
  aqiValue: z.number().describe('The AQI value.'),
  aqiCategory: z.string().describe('The AQI category (e.g., Good, Moderate, Unhealthy).'),
  mainPollutants: z.string().describe('The main pollutants contributing to the AQI.'),
});
export type HealthImpactAssessmentInput = z.infer<typeof HealthImpactAssessmentInputSchema>;

const HealthImpactAssessmentOutputSchema = z.object({
  healthImpactSummary: z.string().describe('A summary of the potential health impacts associated with the AQI.'),
  recommendedActions: z.string().describe('Recommended actions to mitigate the health impacts.'),
  preventiveTips: z.string().describe('Preventive tips to reduce exposure to pollutants.'),
});
export type HealthImpactAssessmentOutput = z.infer<typeof HealthImpactAssessmentOutputSchema>;

export async function assessHealthImpact(input: HealthImpactAssessmentInput): Promise<HealthImpactAssessmentOutput> {
  return assessHealthImpactFlow(input);
}

const healthImpactPrompt = ai.definePrompt({
  name: 'healthImpactPrompt',
  input: {schema: HealthImpactAssessmentInputSchema},
  output: {schema: HealthImpactAssessmentOutputSchema},
  prompt: `You are an expert air quality advisor. Given the following air quality information, provide a summary of the potential health impacts, recommended actions, and preventive tips.

AQI Value: {{{aqiValue}}}
AQI Category: {{{aqiCategory}}}
Main Pollutants: {{{mainPollutants}}}

Health Impact Summary: Summarize the potential health impacts, emphasizing specific risks for sensitive groups (e.g., children, elderly, people with respiratory issues). Be brief and specific.

Recommended Actions: List specific actions people can take to protect their health based on the current AQI category and pollutants. Be brief and specific.

Preventive Tips: Provide general tips for reducing exposure to air pollutants. Be brief and specific.`,
});

const assessHealthImpactFlow = ai.defineFlow(
  {
    name: 'assessHealthImpactFlow',
    inputSchema: HealthImpactAssessmentInputSchema,
    outputSchema: HealthImpactAssessmentOutputSchema,
  },
  async input => {
    const {output} = await healthImpactPrompt(input);
    return output!;
  }
);
