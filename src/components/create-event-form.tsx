'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import Image from 'next/image';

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
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Event } from '@/lib/types';
import { generateAIImage } from '@/lib/actions';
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

export function CreateEventForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [minDate, setMinDate] = useState<Date | undefined>(undefined);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Set minDate on the client to avoid hydration mismatch
    setMinDate(new Date(new Date().setHours(0, 0, 0, 0)));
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

  const handleGenerateImage = async () => {
    const { name, description } = form.getValues();
    if (!name || !description) {
      toast({
        variant: 'destructive',
        title: 'Name and Description needed',
        description:
          'Please fill out the event name and description before generating an image.',
      });
      return;
    }

    setIsGenerating(true);
    setImageUrl(null);

    try {
      const response = await generateAIImage({
        prompt: `A vibrant, high-quality, professional photo for an event called "${name}", that is about "${description}". The image should be appealing and suitable for an event listing.`,
      });
      if (response.success && response.data?.imageUrl) {
        setImageUrl(response.data.imageUrl);
      } else {
        let description = 'Could not generate an image. Please try again.';
        if (response.error?.includes('billed users')) {
          description = 'This feature requires a billing-enabled Google Cloud project.';
        }
        toast({
          variant: 'destructive',
          title: 'Image generation failed.',
          description,
        });
      }
    } catch (error) {
      console.error('Failed to generate image:', error);
      toast({
        variant: 'destructive',
        title: 'Image generation failed.',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);

    try {
      const storedEvents = localStorage.getItem('events');
      const events: Event[] = storedEvents ? JSON.parse(storedEvents) : [];

      const defaultImageUrl = PlaceHolderImages.find(
        (p) => p.id === 'event-1'
      )?.imageUrl;

      const newEvent: Event = {
        id: new Date().getTime().toString(),
        name: values.name,
        date: format(values.date, 'yyyy-MM-dd'),
        time: values.time,
        location: values.location,
        description: values.description,
        imageUrl: imageUrl || defaultImageUrl!,
      };

      const updatedEvents = [newEvent, ...events];
      localStorage.setItem('events', JSON.stringify(updatedEvents));

      toast({
        title: 'Event Created!',
        description: 'Your event has been created successfully.',
      });

      router.push('/');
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
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            minDate ? date < minDate : false
                          }
                          initialFocus
                        />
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
            
            <FormItem>
              <FormLabel>Event Image</FormLabel>
              <Card>
                <CardContent className="pt-6">
                  <div className="grid gap-4">
                    {isGenerating && (
                      <div className="flex flex-col items-center justify-center h-48 bg-muted rounded-md">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                        <p className="text-muted-foreground">
                          Generating your image...
                        </p>
                      </div>
                    )}
                    {!isGenerating && imageUrl && (
                      <div className="relative aspect-[3/2] w-full rounded-md overflow-hidden">
                        <Image
                          src={imageUrl}
                          alt="Generated event image"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    {!isGenerating && !imageUrl && (
                      <div className="flex flex-col items-center justify-center h-48 bg-muted/50 border-dashed border-2 rounded-md">
                        <p className="text-muted-foreground">
                          Generate an image with AI
                        </p>
                      </div>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGenerateImage}
                      disabled={isGenerating}
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      {isGenerating
                        ? 'Generating...'
                        : imageUrl
                        ? 'Generate Another Image'
                        : 'Generate Image with AI'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </FormItem>

            <Button type="submit" className="w-full" disabled={loading || isGenerating}>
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
