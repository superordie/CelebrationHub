import type { Event } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === event.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
      <CardHeader className="p-0">
        {placeholder && (
          <div className="aspect-[3/2] w-full relative">
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              className="object-cover"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
      </CardHeader>
      <div className="flex flex-col flex-1 p-6">
        <CardTitle className="font-headline text-2xl mb-2">{event.name}</CardTitle>
        <CardDescription className="flex items-center text-muted-foreground mb-1">
          <Calendar className="h-4 w-4 mr-2" />
          {new Date(event.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </CardDescription>
        <CardDescription className="flex items-center text-muted-foreground mb-4">
          <Clock className="h-4 w-4 mr-2" />
          {event.time}
        </CardDescription>
        <CardContent className="p-0 flex-1">
          <p className="flex items-start text-sm">
            <MapPin className="h-4 w-4 mr-2 mt-1 flex-shrink-0" />
            <span>{event.location}</span>
          </p>
        </CardContent>
      </div>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full">
          <Link href={`/events/${event.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
