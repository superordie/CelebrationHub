'use server';

import {
  aiEventPlanningAssistant,
  AiEventPlanningAssistantInput,
  AiEventPlanningAssistantOutput,
} from '@/ai/flows/ai-event-planning-assistant-flow';
import {
  generateEventImage,
  GenerateEventImageInput,
  GenerateEventImageOutput,
} from '@/ai/flows/generate-event-image-flow';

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

export async function generateAIImage(
  input: GenerateEventImageInput
): Promise<{
  success: boolean;
  data?: GenerateEventImageOutput;
  error?: string;
}> {
  try {
    const output = await generateEventImage(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error('AI image generation failed.', e);
    return {
      success: false,
      error: e.message || 'An unknown error occurred.',
    };
  }
}
