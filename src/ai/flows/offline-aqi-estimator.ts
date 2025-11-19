'use server';

/**
 * @fileOverview An AI agent for estimating AQI based on offline, observable inputs.
 *
 * - estimateAqiOffline - A function that estimates AQI based on user-provided environmental factors.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
  OfflineAqiEstimatorInputSchema,
  OfflineAqiEstimatorOutputSchema,
  type OfflineAqiEstimatorInput,
  type OfflineAqiEstimatorOutput,
} from '@/lib/aqi-estimator-types';

export async function estimateAqiOffline(
  input: OfflineAqiEstimatorInput
): Promise<OfflineAqiEstimatorOutput> {
  return offlineAqiEstimatorFlow(input);
}

const offlineAqiEstimatorPrompt = ai.definePrompt({
  name: 'offlineAqiEstimatorPrompt',
  input: { schema: OfflineAqiEstimatorInputSchema },
  output: { schema: OfflineAqiEstimatorOutputSchema },
  prompt: `You are an Offline AQI Estimator AI.
Your job is to estimate the Air Quality Index (AQI) WITHOUT using any external APIs, live data, or internet sources.

You must estimate AQI based ONLY on the manual inputs given by the user:
1. Visibility: {{{visibility}}}
2. Smoke Smell: {{{smokeSmell}}}
3. Dust Level: {{{dustLevel}}}
4. Traffic Density: {{{trafficDensity}}}
5. Weather Type: {{{weatherType}}}

Use simple rule-based logic to calculate an estimated AQI RANGE.

-------------------------------------
### RULE-BASED AQI ESTIMATION LOGIC
-------------------------------------

Apply the following rules:

1. If dust = high AND traffic = high
   → Estimated AQI = 150-200
   → Category = Unhealthy

2. If visibility = low AND smoke smell = yes
   → Estimated AQI = 200-300
   → Category = Very Unhealthy

3. If weather = rainy AND dust = low
   → Estimated AQI = 40-70
   → Category = Good to Moderate

4. If visibility = moderate AND traffic = medium
   → Estimated AQI = 80-120
   → Category = Moderate

5. If weather = clear AND traffic = low
   → Estimated AQI = 50-100
   → Category = Moderate

6. If none of the above rules match:
   → Default Estimated AQI = 90-150
   → Category = Moderate to Unhealthy for Sensitive Groups

-------------------------------------
### OUTPUT FORMAT (Must follow)
-------------------------------------

When the user enters the five inputs, respond with:

1. Estimated AQI Range (example: 150-200)
2. AQI Category (Good / Moderate / Unhealthy / Very Unhealthy / Hazardous)
3. Reasoning Based on Inputs
4. Health Impact Summary
5. Safety Recommendations
6. General Pollution Tips
`,
});

const offlineAqiEstimatorFlow = ai.defineFlow(
  {
    name: 'offlineAqiEstimatorFlow',
    inputSchema: OfflineAqiEstimatorInputSchema,
    outputSchema: OfflineAqiEstimatorOutputSchema,
  },
  async input => {
    // Rule-based logic to determine AQI without an LLM call for the core estimation
    let estimation: { aqiRange: string; aqiCategory: string; reason: string };

    if (input.dustLevel === 'High' && input.trafficDensity === 'High') {
      estimation = {
        aqiRange: '150-200',
        aqiCategory: 'Unhealthy',
        reason: 'High dust levels and heavy traffic density suggest a high concentration of particulate matter.',
      };
    } else if (input.visibility === 'Low' && input.smokeSmell === 'Yes') {
      estimation = {
        aqiRange: '200-300',
        aqiCategory: 'Very Unhealthy',
        reason: 'Low visibility combined with the smell of smoke indicates significant air pollution, likely from combustion sources.',
      };
    } else if (input.weatherType === 'Rainy' && input.dustLevel === 'Low') {
      estimation = {
        aqiRange: '40-70',
        aqiCategory: 'Good to Moderate',
        reason: 'Rain helps wash away pollutants, and low dust levels contribute to cleaner air.',
      };
    } else if (
      input.visibility === 'Moderate' &&
      input.trafficDensity === 'Medium'
    ) {
      estimation = {
        aqiRange: '80-120',
        aqiCategory: 'Moderate',
        reason: 'Moderate visibility and medium traffic suggest a moderate level of air pollutants.',
      };
    } else if (
      input.weatherType === 'Clear' &&
      input.trafficDensity === 'Low'
    ) {
      estimation = {
        aqiRange: '50-100',
        aqiCategory: 'Moderate',
        reason: 'Clear weather and low traffic generally indicate better air quality, though some pollutants may still be present.',
      };
    } else {
      estimation = {
        aqiRange: '90-150',
        aqiCategory: 'Moderate to Unhealthy for Sensitive Groups',
        reason: 'The combination of factors does not point to extreme conditions, but some level of pollution is likely present.',
      };
    }

    // Now, use the LLM to generate the descriptive text based on the determined category
    const { output } = await offlineAqiEstimatorPrompt(input);
    
    // Combine the rule-based result with the LLM-generated descriptions
    return {
      ...output!,
      reason: estimation.reason,
      estimatedAqi: estimation.aqiRange,
      aqiCategory: estimation.aqiCategory,
    };
  }
);
