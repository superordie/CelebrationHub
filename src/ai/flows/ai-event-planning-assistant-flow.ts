'use server';
/**
 * @fileOverview An AI event planning assistant that suggests themes, activities, decorations, and checklist items.
 *
 * - aiEventPlanningAssistant - A function that generates event planning suggestions.
 * - AiEventPlanningAssistantInput - The input type for the aiEventPlanningAssistant function.
 * - AiEventPlanningAssistantOutput - The return type for the aiEventPlanningAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiEventPlanningAssistantInputSchema = z.object({
  eventType: z.string().describe('The type of event to plan (e.g., Birthday Party, Wedding, Corporate Event).'),
  guestCount: z.number().describe('The estimated number of guests attending the event.'),
});
export type AiEventPlanningAssistantInput = z.infer<typeof AiEventPlanningAssistantInputSchema>;

const AiEventPlanningAssistantOutputSchema = z.object({
  themes: z.array(z.string()).describe('A list of personalized event theme suggestions.'),
  activities: z.array(z.string()).describe('A list of activity ideas suitable for the event.'),
  decorations: z.array(z.string()).describe('A list of decoration suggestions for the event.'),
  checklist: z.array(z.string()).describe('A list of essential checklist items for planning the event.'),
});
export type AiEventPlanningAssistantOutput = z.infer<typeof AiEventPlanningAssistantOutputSchema>;

export async function aiEventPlanningAssistant(input: AiEventPlanningAssistantInput): Promise<AiEventPlanningAssistantOutput> {
  return aiEventPlanningAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiEventPlanningAssistantPrompt',
  input: { schema: AiEventPlanningAssistantInputSchema },
  output: { schema: AiEventPlanningAssistantOutputSchema },
  prompt: `You are an AI event planning assistant. Your task is to generate personalized suggestions for event themes, activity ideas, decoration lists, and task checklists based on the event details provided.

Event Type: {{{eventType}}}
Guest Count: {{{guestCount}}}

Please provide suggestions that are creative, practical, and suitable for the given event type and guest count. Ensure the output is a JSON object with the following structure:
{{jsonSchema output.schema}}`,
});

const aiEventPlanningAssistantFlow = ai.defineFlow(
  {
    name: 'aiEventPlanningAssistantFlow',
    inputSchema: AiEventPlanningAssistantInputSchema,
    outputSchema: AiEventPlanningAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
