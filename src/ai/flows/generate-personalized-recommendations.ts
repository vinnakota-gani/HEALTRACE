// 'use server'
'use server';
/**
 * @fileOverview A flow to generate personalized health recommendations based on detected anomalies and trends in vital signs.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized health recommendations.
 * - GeneratePersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - GeneratePersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRecommendationsInputSchema = z.object({
  vitalSignsData: z.string().describe('A stringified JSON array of objects containing vital signs data, including ECG, EEG, PPG, body temperature, and other relevant measurements.'),
  detectedAnomalies: z.string().describe('A stringified JSON array of objects containing information about detected anomalies in the vital signs data.'),
});
export type GeneratePersonalizedRecommendationsInput = z.infer<
  typeof GeneratePersonalizedRecommendationsInputSchema
>;

const GeneratePersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A stringified JSON array of personalized health recommendations based on the detected anomalies and trends in the vital signs data.'),
});
export type GeneratePersonalizedRecommendationsOutput = z.infer<
  typeof GeneratePersonalizedRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: GeneratePersonalizedRecommendationsInput
): Promise<GeneratePersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRecommendationsPrompt',
  input: {
    schema: GeneratePersonalizedRecommendationsInputSchema,
  },
  output: {
    schema: GeneratePersonalizedRecommendationsOutputSchema,
  },
  prompt: `You are an AI health assistant. Generate personalized and actionable health recommendations based on the provided vital signs data and detected anomalies. 

Consider trends and patterns in the data to provide proactive advice.

Vital Signs Data: {{{vitalSignsData}}}
Detected Anomalies: {{{detectedAnomalies}}}

Based on this data, generate personalized health recommendations. Return a JSON array of recommendations.
`,
});

const generatePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationsFlow',
    inputSchema: GeneratePersonalizedRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
