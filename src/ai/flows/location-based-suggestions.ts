'use server';

/**
 * @fileOverview Suggests nearby cities with available AQI data when data is unavailable for the user's location.
 *
 * - suggestNearbyCities - A function that suggests nearby cities with available AQI data.
 * - SuggestNearbyCitiesInput - The input type for the suggestNearbyCities function.
 * - SuggestNearbyCitiesOutput - The return type for the suggestNearbyCities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNearbyCitiesInputSchema = z.object({
  city: z.string().describe('The city for which AQI data is unavailable.'),
});
export type SuggestNearbyCitiesInput = z.infer<typeof SuggestNearbyCitiesInputSchema>;

const SuggestNearbyCitiesOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of nearby cities with available AQI data.'),
});
export type SuggestNearbyCitiesOutput = z.infer<typeof SuggestNearbyCitiesOutputSchema>;

export async function suggestNearbyCities(input: SuggestNearbyCitiesInput): Promise<SuggestNearbyCitiesOutput> {
  return suggestNearbyCitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNearbyCitiesPrompt',
  input: {schema: SuggestNearbyCitiesInputSchema},
  output: {schema: SuggestNearbyCitiesOutputSchema},
  prompt: `You are an air quality advisor AI. When given a city name for which air quality data is unavailable, you will suggest up to 3 nearby cities for which data might be available.

City: {{{city}}}`,
});

const suggestNearbyCitiesFlow = ai.defineFlow(
  {
    name: 'suggestNearbyCitiesFlow',
    inputSchema: SuggestNearbyCitiesInputSchema,
    outputSchema: SuggestNearbyCitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
