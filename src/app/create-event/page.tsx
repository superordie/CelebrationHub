import { CreateEventForm } from '@/components/create-event-form';
import { PlusCircle } from 'lucide-react';

export default function CreateEventPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
          <PlusCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
          Create a New Event
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Fill in the details below to get your next event up and running.
        </p>
      </div>

      <CreateEventForm />
    </div>
  );
}
