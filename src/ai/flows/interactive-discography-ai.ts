'use server';

/**
 * @fileOverview An AI agent for answering questions about Metallica's discography.
 *
 * - askMetallicaDiscography - A function that handles questions about Metallica's albums and tracks.
 * - MetallicaDiscographyInput - The input type for the askMetallicaDiscography function.
 * - MetallicaDiscographyOutput - The return type for the askMetallicaDiscography function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MetallicaDiscographyInputSchema = z.object({
  query: z.string().describe('The question about Metallica albums or tracks.'),
});
export type MetallicaDiscographyInput = z.infer<typeof MetallicaDiscographyInputSchema>;

const MetallicaDiscographyOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about Metallica albums or tracks.'),
});
export type MetallicaDiscographyOutput = z.infer<typeof MetallicaDiscographyOutputSchema>;

export async function askMetallicaDiscography(input: MetallicaDiscographyInput): Promise<MetallicaDiscographyOutput> {
  return metallicaDiscographyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'metallicaDiscographyPrompt',
  input: {schema: MetallicaDiscographyInputSchema},
  output: {schema: MetallicaDiscographyOutputSchema},
  prompt: `You are a Metallica expert. A user is asking a question about Metallica's discography.
  Answer the question based on your knowledge. If you do not know the answer, say you do not know.

  Question: {{{query}}}
  `,
});

const metallicaDiscographyFlow = ai.defineFlow(
  {
    name: 'metallicaDiscographyFlow',
    inputSchema: MetallicaDiscographyInputSchema,
    outputSchema: MetallicaDiscographyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
