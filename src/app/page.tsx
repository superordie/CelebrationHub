'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/components/event-card';
import { initialEvents } from '@/lib/data';
import type { Event } from '@/lib/types';
import { PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      let allEvents: any[] = JSON.parse(storedEvents);
      // Simple migration for old data structure
      const migratedEvents = allEvents.map((e: any) => {
        if (e.imageId && !e.imageUrl) {
          const placeholder = PlaceHolderImages.find((p) => p.id === e.imageId);
          return { ...e, imageUrl: placeholder?.imageUrl || '', imageId: undefined };
        }
        return e;
      });
      setEvents(migratedEvents as Event[]);
      localStorage.setItem('events', JSON.stringify(migratedEvents));
    } else {
      localStorage.setItem('events', JSON.stringify(initialEvents));
      setEvents(initialEvents);
    }
  }, []);

  const handleDeleteEvent = (eventId: string) => {
    const updatedEvents = events.filter((event) => event.id !== eventId);
    setEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    toast({
      title: 'Event Deleted',
      description: 'The event has been successfully removed.',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
          Your Events
        </h1>
        <Button asChild>
          <Link href="/create-event">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Event
          </Link>
        </Button>
      </div>

      {events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onDelete={handleDeleteEvent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <h2 className="font-headline text-2xl font-semibold mb-2">
            No events yet!
          </h2>
          <p className="text-muted-foreground mb-4">
            Get the party started by creating your first event.
          </p>
          <Button asChild>
            <Link href="/create-event">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Event
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
