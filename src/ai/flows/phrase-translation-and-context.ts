'use server';

/**
 * @fileOverview Translates a phrase from a given language to English and provides contextual information for its use.
 *
 * - translateAndProvideContext - A function that translates a phrase to English and provides context.
 * - TranslateAndProvideContextInput - The input type for the translateAndProvideContext function.
 * - TranslateAndProvideContextOutput - The return type for the translateAndProvideContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateAndProvideContextInputSchema = z.object({
  phrase: z.string().describe('The phrase to translate into English.'),
  nativeLanguage: z.string().describe('The native language of the phrase.'),
});
export type TranslateAndProvideContextInput = z.infer<typeof TranslateAndProvideContextInputSchema>;

const TranslateAndProvideContextOutputSchema = z.object({
  translatedPhrase: z.string().describe('The translated phrase in English.'),
  contextualInformation: z.string().describe('Contextual information on how to use the phrase in a daily routine with a child.'),
});
export type TranslateAndProvideContextOutput = z.infer<typeof TranslateAndProvideContextOutputSchema>;

export async function translateAndProvideContext(input: TranslateAndProvideContextInput): Promise<TranslateAndProvideContextOutput> {
  return translateAndProvideContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateAndProvideContextPrompt',
  input: {schema: TranslateAndProvideContextInputSchema},
  output: {schema: TranslateAndProvideContextOutputSchema},
  prompt: `You are a helpful assistant that translates phrases from a given language to English and provides contextual information on how to use them in a daily routine with a child.

Translate the following phrase from {{nativeLanguage}} to English: {{phrase}}.

Provide contextual information on how a parent who doesn't speak English fluently can use the translated phrase in a daily routine with their child. Be specific and provide examples related to common household activities.

Output the translated phrase and the contextual information in the following JSON format:
{
  "translatedPhrase": "<translated phrase>",
  "contextualInformation": "<contextual information>"
}`,
});

const translateAndProvideContextFlow = ai.defineFlow(
  {
    name: 'translateAndProvideContextFlow',
    inputSchema: TranslateAndProvideContextInputSchema,
    outputSchema: TranslateAndProvideContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
