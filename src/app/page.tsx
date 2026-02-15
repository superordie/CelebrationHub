import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PartyPopper, ArrowRight } from 'lucide-react';

export default function IntroPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="mb-8">
        <PartyPopper className="h-24 w-24 text-primary" />
      </div>
      <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground">
        Welcome to CelebrationHub
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
        Your all-in-one platform for planning, managing, and collaborating on events. From birthday parties to corporate gatherings, we've got you covered.
      </p>
      <Button asChild size="lg" className="mt-10">
        <Link href="/dashboard">
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </Button>
    </div>
  );
}
