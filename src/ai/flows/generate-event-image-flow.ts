'use server';
/**
 * @fileOverview An AI flow to generate an event image.
 *
 * - generateEventImage - A function that generates an image based on a prompt.
 * - GenerateEventImageInput - The input type for the generateEventImage function.
 * - GenerateEventImageOutput - The return type for the generateEventImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateEventImageInputSchema = z.object({
  prompt: z.string().describe('A text prompt to generate an image from.'),
});
export type GenerateEventImageInput = z.infer<
  typeof GenerateEventImageInputSchema
>;

const GenerateEventImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateEventImageOutput = z.infer<
  typeof GenerateEventImageOutputSchema
>;

export async function generateEventImage(
  input: GenerateEventImageInput
): Promise<GenerateEventImageOutput> {
  return generateEventImageFlow(input);
}

const generateEventImageFlow = ai.defineFlow(
  {
    name: 'generateEventImageFlow',
    inputSchema: GenerateEventImageInputSchema,
    outputSchema: GenerateEventImageOutputSchema,
  },
  async ({ prompt }) => {
    const response = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt,
    });

    const media = response.media;

    if (!media || !media.url) {
      // It's possible for generation to succeed without returning an image
      // (e.g. if the prompt is unsafe).
      console.error('Image generation succeeded but did not return an image.', response);
      throw new Error('The image could not be generated. The prompt may be unsafe or the model may be unavailable.');
    }

    return { imageUrl: media.url };
  }
);
