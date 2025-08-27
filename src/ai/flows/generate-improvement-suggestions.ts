'use server';

/**
 * @fileOverview Generates AI-powered suggestions for improving CQC assessment ratings based on provided notes.
 *
 * - generateImprovementSuggestions - A function that takes assessment notes as input and returns improvement suggestions.
 * - ImprovementSuggestionsInput - The input type for the generateImprovementSuggestions function.
 * - ImprovementSuggestionsOutput - The return type for the generateImprovementSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImprovementSuggestionsInputSchema = z.object({
  assessmentNotes: z
    .string()
    .describe('The assessment notes for a specific CQC question.'),
});
export type ImprovementSuggestionsInput = z.infer<typeof ImprovementSuggestionsInputSchema>;

const ImprovementSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('AI-powered suggestions for improving the rating based on CQC best practices.'),
});
export type ImprovementSuggestionsOutput = z.infer<typeof ImprovementSuggestionsOutputSchema>;

export async function generateImprovementSuggestions(
  input: ImprovementSuggestionsInput
): Promise<ImprovementSuggestionsOutput> {
  return generateImprovementSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improvementSuggestionsPrompt',
  input: {schema: ImprovementSuggestionsInputSchema},
  output: {schema: ImprovementSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide suggestions for improving CQC assessment ratings.

  Based on the following assessment notes, provide actionable suggestions on how to improve the rating based on CQC best practices.

  Assessment Notes: {{{assessmentNotes}}}

  Suggestions:`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateImprovementSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateImprovementSuggestionsFlow',
    inputSchema: ImprovementSuggestionsInputSchema,
    outputSchema: ImprovementSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
