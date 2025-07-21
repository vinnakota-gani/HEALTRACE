'use server';

/**
 * @fileOverview A vital sign anomaly detection AI agent.
 *
 * - analyzeVitalSigns - A function that handles the vital signs analysis process.
 * - AnalyzeVitalSignsInput - The input type for the analyzeVitalSigns function.
 * - AnalyzeVitalSignsOutput - The return type for the analyzeVitalSigns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeVitalSignsInputSchema = z.object({
  vitalSignsData: z
    .string()
    .describe(
      'A batch of vital signs data, e.g., from a CSV export, containing readings for ECG, EEG, PPG, body temperature, and other vital signs.'
    ),
});
export type AnalyzeVitalSignsInput = z.infer<typeof AnalyzeVitalSignsInputSchema>;

const AnalyzeVitalSignsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the analysis, highlighting potential health risks and areas of concern based on the vital signs data.'
    ),
  anomalies: z
    .array(z.string())
    .describe('A list of specific anomalies detected in the vital signs data.'),
});
export type AnalyzeVitalSignsOutput = z.infer<typeof AnalyzeVitalSignsOutputSchema>;

export async function analyzeVitalSigns(
  input: AnalyzeVitalSignsInput
): Promise<AnalyzeVitalSignsOutput> {
  return analyzeVitalSignsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeVitalSignsPrompt',
  input: {schema: AnalyzeVitalSignsInputSchema},
  output: {schema: AnalyzeVitalSignsOutputSchema},
  prompt: `You are a medical expert specializing in analyzing vital signs data to identify potential health risks.

  Analyze the following vital signs data and generate a summary of your findings, highlighting any potential areas of concern and specific anomalies detected. If data includes multiple readings for the same vital sign, identify any trends (increasing or decreasing rapidly) and potential risks from these trends.

  Vital Signs Data:
  {{vitalSignsData}}`,
});

const analyzeVitalSignsFlow = ai.defineFlow(
  {
    name: 'analyzeVitalSignsFlow',
    inputSchema: AnalyzeVitalSignsInputSchema,
    outputSchema: AnalyzeVitalSignsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
