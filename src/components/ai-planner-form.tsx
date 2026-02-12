'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { getAIPlan } from '@/lib/actions';
import type { AiEventPlanningAssistantOutput } from '@/ai/flows/ai-event-planning-assistant-flow';
import { Loader2, Lightbulb, PartyPopper, Paintbrush, CheckSquare } from 'lucide-react';

const formSchema = z.object({
  eventType: z.string().min(3, 'Please describe the event type.'),
  guestCount: z.coerce.number().min(1, 'At least one guest is required.'),
});

export function AiPlannerForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiEventPlanningAssistantOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      eventType: '',
      guestCount: 10,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setResult(null);

    const response = await getAIPlan(values);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || 'Failed to get suggestions.');
    }

    setLoading(false);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-center">
          Let's Plan Your Event
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="eventType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Type</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Kids Birthday Party, Tech Conference"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="guestCount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Guests</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Ideas...
                </>
              ) : (
                'Get Suggestions'
              )}
            </Button>
          </form>
        </Form>
        
        {error && <div className="mt-8 text-center text-destructive">{error}</div>}

        {result && (
          <div className="mt-12">
            <h3 className="font-headline text-3xl text-center mb-6">
              Your Personalized Plan
            </h3>
            <Accordion type="multiple" className="w-full" defaultValue={['themes', 'activities']}>
              <AccordionItem value="themes">
                <AccordionTrigger className="text-xl font-semibold">
                  <Lightbulb className="mr-3 h-5 w-5 text-accent" />
                  Theme Ideas
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-6 space-y-2">
                    {result.themes.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="activities">
                <AccordionTrigger className="text-xl font-semibold">
                  <PartyPopper className="mr-3 h-5 w-5 text-accent" />
                  Activity Suggestions
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-6 space-y-2">
                    {result.activities.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="decorations">
                <AccordionTrigger className="text-xl font-semibold">
                  <Paintbrush className="mr-3 h-5 w-5 text-accent" />
                  Decoration List
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-6 space-y-2">
                    {result.decorations.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="checklist">
                <AccordionTrigger className="text-xl font-semibold">
                  <CheckSquare className="mr-3 h-5 w-5 text-accent" />
                  Planning Checklist
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-6 space-y-2">
                    {result.checklist.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
