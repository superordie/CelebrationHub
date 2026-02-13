'use server';
/**
 * @fileOverview An AI flow to select an appropriate event image.
 *
 * - selectEventImage - A function that selects an image ID based on event details.
 * - SelectEventImageInput - The input type for the selectEventImage function.
 * - SelectEventImageOutput - The return type for the selectEventImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SelectEventImageInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  eventDescription: z.string().describe('The description of the event.'),
});
export type SelectEventImageInput = z.infer<typeof SelectEventImageInputSchema>;

const SelectEventImageOutputSchema = z.object({
  imageId: z.enum(['event-1', 'event-2', 'event-3', 'event-4']).describe("The selected image ID. Must be one of the provided options."),
});
export type SelectEventImageOutput = z.infer<typeof SelectEventImageOutputSchema>;

export async function selectEventImage(input: SelectEventImageInput): Promise<SelectEventImageOutput> {
  return selectEventImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'selectEventImagePrompt',
  input: { schema: SelectEventImageInputSchema },
  output: { schema: SelectEventImageOutputSchema },
  prompt: `You are an assistant that selects the best image for an event.
Based on the event name and description, choose the most appropriate image ID from the following list.

Here are the descriptions for each image ID:
- 'event-1': A birthday party scene with balloons and cake.
- 'event-2': A summer BBQ party in a backyard.
- 'event-3': A corporate event with people networking.
- 'event-4': A wedding reception with floral decorations.

Event Name: {{{eventName}}}
Event Description: {{{eventDescription}}}

Select only one image ID from the list ['event-1', 'event-2', 'event-3', 'event-4'] and provide your response as a JSON object that adheres to the following schema:
{{jsonSchema output.schema}}`,
});

const selectEventImageFlow = ai.defineFlow(
  {
    name: 'selectEventImageFlow',
    inputSchema: SelectEventImageInputSchema,
    outputSchema: SelectEventImageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
