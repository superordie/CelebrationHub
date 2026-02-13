'use server';

import {
  aiEventPlanningAssistant,
  AiEventPlanningAssistantInput,
  AiEventPlanningAssistantOutput,
} from '@/ai/flows/ai-event-planning-assistant-flow';

export async function getAIPlan(
  input: AiEventPlanningAssistantInput
): Promise<{
  success: boolean;
  data?: AiEventPlanningAssistantOutput;
  error?: string;
}> {
  try {
    const output = await aiEventPlanningAssistant(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'An unknown error occurred.' };
  }
}
