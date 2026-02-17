'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Event } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const formSchema = z.object({
  name: z.string().min(3, 'Please provide an event name.'),
  date: z.date({
    required_error: 'A date is required.',
  }),
  time: z.string().min(1, 'A time is required.'),
  location: z.string().min(3, 'A location is required.'),
  description: z.string().min(10, 'Please provide a short description.'),
});

function getEventImageUrl(eventName: string): string {
    const eventImages = PlaceHolderImages.filter(p => p.id.startsWith('event-'));
    const defaultImage = eventImages.find(p => p.id === 'event-1');

    if (!eventImages.length) {
        // Fallback to a generic placeholder if no event images are found
        return defaultImage?.imageUrl || 'https://placehold.co/600x400';
    }

    const name = eventName.toLowerCase();
    const keywords: {key: string, imageId: string}[] = [
        { key: 'birthday', imageId: 'event-1' },
        { key: 'bbq', imageId: 'event-2' },
        { key: 'barbecue', imageId: 'event-2' },
        { key: 'corporate', imageId: 'event-3' },
        { key: 'conference', imageId: 'event-3' },
        { key: 'launch', imageId: 'event-3' },
        { key: 'wedding', imageId: 'event-4' },
    ];

    for (const item of keywords) {
        if (name.includes(item.key)) {
            const image = eventImages.find(p => p.id === item.imageId);
            if (image) return image.imageUrl;
        }
    }

    // Fallback to a random image from the event images if no keyword matches
    const randomIndex = Math.floor(Math.random() * eventImages.length);
    return eventImages[randomIndex]?.imageUrl || defaultImage!.imageUrl;
}

export function CreateEventForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      time: '19:00',
      location: '',
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);

    try {
      const storedEvents = localStorage.getItem('events');
      const events: Event[] = storedEvents ? JSON.parse(storedEvents) : [];

      const newEvent: Event = {
        id: new Date().getTime().toString(),
        name: values.name,
        date: format(values.date, 'yyyy-MM-dd'),
        time: values.time,
        location: values.location,
        description: values.description,
        imageUrl: getEventImageUrl(values.name),
        guests: [],
      };

      const updatedEvents = [newEvent, ...events];
      localStorage.setItem('events', JSON.stringify(updatedEvents));

      toast({
        title: 'Event Created!',
        description: 'Your event has been created successfully.',
      });

      router.push('/dashboard');
    } catch (error) {
      console.error('Failed to save event:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not save the event.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-center">
          Event Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Summer Party" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        {isClient && (
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date(new Date().setHours(0, 0, 0, 0))
                            }
                            initialFocus
                          />
                        )}
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Central Park" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us a little bit about your event"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Event...
                </>
              ) : (
                'Create Event'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
