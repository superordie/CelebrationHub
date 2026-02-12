import { AiPlannerForm } from '@/components/ai-planner-form';
import { Wand2 } from 'lucide-react';

export default function AiPlannerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
          <Wand2 className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
          AI Event Planning Assistant
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Stuck for ideas? Describe your event and let our AI assistant generate
          personalized themes, activities, decorations, and a planning
          checklist for you.
        </p>
      </div>

      <AiPlannerForm />
    </div>
  );
}
