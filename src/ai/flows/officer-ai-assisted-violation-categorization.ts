'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-assisted violation categorization.
 * It takes officer notes as input and suggests standardized violation categories and a formal description.
 *
 * - officerAIAssistedViolationCategorization - A function that handles the AI-assisted categorization process.
 * - OfficerAIAssistedViolationCategorizationInput - The input type for the function.
 * - OfficerAIAssistedViolationCategorizationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const OfficerAIAssistedViolationCategorizationInputSchema = z.object({
  officerNotes: z.string().describe('Free-text notes from the reporting officer about the violation.'),
});
export type OfficerAIAssistedViolationCategorizationInput = z.infer<typeof OfficerAIAssistedViolationCategorizationInputSchema>;

const OfficerAIAssistedViolationCategorizationOutputSchema = z.object({
  suggestedCategories: z.array(z.string()).describe('A list of suggested standardized violation categories based on the officer notes. Examples: "Dress Code", "Tardy", "Electronic Device", "Disruption".'),
  formalDescription: z.string().describe('A pre-filled, formal description of the violation, standardized from the officer notes.'),
});
export type OfficerAIAssistedViolationCategorizationOutput = z.infer<typeof OfficerAIAssistedViolationCategorizationOutputSchema>;

const categorizeViolationPrompt = ai.definePrompt({
  name: 'categorizeViolationPrompt',
  input: { schema: OfficerAIAssistedViolationCategorizationInputSchema },
  output: { schema: OfficerAIAssistedViolationCategorizationOutputSchema },
  prompt: `You are an AI assistant designed to help officers categorize student violations and generate formal descriptions based on their free-text notes.
Your goal is to ensure consistency and standardization in reporting.

Based on the provided officer notes, do the following:
1. Identify and suggest up to 3 standardized violation categories from a common list (e.g., "Dress Code", "Tardy", "Electronic Device", "Disruption", "Academic Dishonesty", "Property Damage", "Verbal Altercation", "Physical Altercation", "Unauthorized Area").
2. Create a concise, formal description of the violation, suitable for official records.

Officer Notes: {{{officerNotes}}}`,
});

const officerAIAssistedViolationCategorizationFlow = ai.defineFlow(
  {
    name: 'officerAIAssistedViolationCategorizationFlow',
    inputSchema: OfficerAIAssistedViolationCategorizationInputSchema,
    outputSchema: OfficerAIAssistedViolationCategorizationOutputSchema,
  },
  async (input) => {
    const { output } = await categorizeViolationPrompt(input);
    return output!;
  }
);

export async function officerAIAssistedViolationCategorization(
  input: OfficerAIAssistedViolationCategorizationInput
): Promise<OfficerAIAssistedViolationCategorizationOutput> {
  return officerAIAssistedViolationCategorizationFlow(input);
}
