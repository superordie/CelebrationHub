'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/components/event-card';
import { initialEvents, guestsByEvent } from '@/lib/data';
import type { Event } from '@/lib/types';
import { Calendar, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      let allEvents: any[] = JSON.parse(storedEvents);
      // Simple migration for old data structure
      const migratedEvents = allEvents.map((e: any) => {
        let event = { ...e };
        if (event.imageId && !event.imageUrl) {
          const placeholder = PlaceHolderImages.find((p) => p.id === event.imageId);
          event.imageUrl = placeholder?.imageUrl || '';
          delete event.imageId;
        }
        if (!event.guests) {
          event.guests = guestsByEvent[event.id] || [];
        }
        return event;
      });
      setEvents(migratedEvents as Event[]);
      localStorage.setItem('events', JSON.stringify(migratedEvents));
    } else {
      const eventsWithGuests = initialEvents.map(event => ({
        ...event,
        guests: guestsByEvent[event.id] || []
      }));
      localStorage.setItem('events', JSON.stringify(eventsWithGuests));
      setEvents(eventsWithGuests);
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

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcomingEvents = events.filter(
    (event) => new Date(event.date.replace(/-/g, '/')) >= today
  );

  return (
    <div className="container mx-auto px-4 py-8">
       <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-8">
          Dashboard
        </h1>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Events
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingEvents.length}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <h1 className="font-headline text-3xl font-bold text-foreground">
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
