"use server";

import { analyzeVitalSigns, AnalyzeVitalSignsInput, AnalyzeVitalSignsOutput } from "@/ai/flows/analyze-vital-signs";
import { generatePersonalizedRecommendations, GeneratePersonalizedRecommendationsInput, GeneratePersonalizedRecommendationsOutput } from "@/ai/flows/generate-personalized-recommendations";

export async function getAnalysis(
  input: AnalyzeVitalSignsInput
): Promise<AnalyzeVitalSignsOutput> {
  return await analyzeVitalSigns(input);
}

export async function getRecommendations(
    input: GeneratePersonalizedRecommendationsInput
): Promise<GeneratePersonalizedRecommendationsOutput> {
    return await generatePersonalizedRecommendations(input);
}
