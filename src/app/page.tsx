import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PartyPopper, ArrowRight } from 'lucide-react';

export default function IntroPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center px-4">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1517457373958-b7bdd4e87205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="People enjoying a celebration"
          fill
          className="object-cover"
          data-ai-hint="celebration party"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="text-white">
        <div className="mb-8">
          <PartyPopper className="h-24 w-24 text-primary" />
        </div>
        <h1 className="font-headline text-5xl md:text-7xl font-bold">
          Welcome to CelebrationHub
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/80">
          Your all-in-one platform for planning, managing, and collaborating on
          events. From birthday parties to corporate gatherings, we've got you
          covered.
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/dashboard">
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
