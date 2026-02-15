import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function IntroPage() {
  const bgImage = PlaceHolderImages.find((p) => p.id === 'event-4');

  return (
    <div className="relative flex-1 flex flex-col">
      {bgImage && (
         <div className="absolute inset-0 z-[-1]">
          <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            data-ai-hint={bgImage.imageHint}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}
      <div className="flex-1 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">
          Plan Your Perfect Event
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl">
          The ultimate platform for organizing, managing, and collaborating on any celebration.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/dashboard">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
