
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/components/event-card';
import { initialEvents, guestsByEvent, tasksByEvent } from '@/lib/data';
import type { Event } from '@/lib/types';
import { Calendar, PlusCircle, LayoutGrid, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming'>('all');
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      let allEvents: any[] = JSON.parse(storedEvents);
      // Migration to ensure all required fields are present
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
        if (!event.tasks) {
          event.tasks = tasksByEvent[event.id] || [];
        }
        if (!event.budget) {
          event.budget = { total: 5000, items: [] };
        }
        return event;
      });
      setEvents(migratedEvents as Event[]);
      localStorage.setItem('events', JSON.stringify(migratedEvents));
    } else {
      const initialSeed = initialEvents.map(event => ({
        ...event,
        guests: guestsByEvent[event.id] || [],
        tasks: tasksByEvent[event.id] || [],
        budget: { total: 5000, items: [] }
      }));
      localStorage.setItem('events', JSON.stringify(initialSeed));
      setEvents(initialSeed);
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

  const today = isMounted ? new Date() : new Date(0);
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = events.filter((event) => {
    const eventDate = new Date(event.date.replace(/-/g, '/'));
    return eventDate >= today;
  });

  const displayedEvents = filter === 'upcoming' ? upcomingEvents : events;

  if (!isMounted) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-8">
          Dashboard
        </h1>
        <div className="grid gap-4 md:grid-cols-2">
          <button 
            onClick={() => setFilter('all')}
            className="text-left transition-transform hover:scale-[1.02] focus:outline-none"
          >
            <Card className={cn(
              "border-2 transition-colors",
              filter === 'all' ? "border-primary bg-primary/5" : "border-transparent"
            )}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                <LayoutGrid className={cn("h-4 w-4", filter === 'all' ? "text-primary" : "text-muted-foreground")} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{events.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Click to view all</p>
              </CardContent>
            </Card>
          </button>
          
          <button 
            onClick={() => setFilter('upcoming')}
            className="text-left transition-transform hover:scale-[1.02] focus:outline-none"
          >
            <Card className={cn(
              "border-2 transition-colors",
              filter === 'upcoming' ? "border-primary bg-primary/5" : "border-transparent"
            )}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                <Clock className={cn("h-4 w-4", filter === 'upcoming' ? "text-primary" : "text-muted-foreground")} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{upcomingEvents.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Click to filter upcoming</p>
              </CardContent>
            </Card>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h2 className="font-headline text-3xl font-bold text-foreground">
          {filter === 'all' ? 'Your Events' : 'Upcoming Events'}
        </h2>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Tabs 
            value={filter} 
            onValueChange={(v) => setFilter(v as 'all' | 'upcoming')}
            className="w-full md:w-auto"
          >
            <TabsList className="grid w-full grid-cols-2 md:w-[300px]">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <Button asChild className="hidden md:flex">
            <Link href="/create-event">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Event
            </Link>
          </Button>
        </div>
      </div>

      {displayedEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedEvents.map((event) => (
            <EventCard key={event.id} event={event} onDelete={handleDeleteEvent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/50">
          <h2 className="font-headline text-2xl font-semibold mb-2">
            {filter === 'all' ? 'No events yet!' : 'No upcoming events!'}
          </h2>
          <p className="text-muted-foreground mb-6">
            {filter === 'all' 
              ? 'Get the party started by creating your first event.' 
              : 'Try checking your past events or create a new one!'}
          </p>
          <Button asChild>
            <Link href="/create-event">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Event
            </Link>
          </Button>
        </div>
      )}

      <Button asChild className="md:hidden fixed bottom-6 right-6 shadow-2xl rounded-full h-14 w-14 p-0">
        <Link href="/create-event">
          <PlusCircle className="h-6 w-6" />
          <span className="sr-only">Create Event</span>
        </Link>
      </Button>
    </div>
  );
}
