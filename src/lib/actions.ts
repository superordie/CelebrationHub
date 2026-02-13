'use server';

import {
  aiEventPlanningAssistant,
  AiEventPlanningAssistantInput,
  AiEventPlanningAssistantOutput,
} from '@/ai/flows/ai-event-planning-assistant-flow';
import {
  selectEventImage,
  SelectEventImageInput,
  SelectEventImageOutput,
} from '@/ai/flows/ai-select-image-flow';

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

export async function getAIImageId(
  input: SelectEventImageInput
): Promise<{
  success: boolean;
  data?: SelectEventImageOutput;
  error?: string;
}> {
  try {
    const output = await selectEventImage(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error('AI image selection failed, falling back to random.', e);
    const imageIds = ['event-1', 'event-2', 'event-3', 'event-4'] as const;
    const randomImageId =
      imageIds[Math.floor(Math.random() * imageIds.length)];
    return { success: true, data: { imageId: randomImageId } };
  }
}
