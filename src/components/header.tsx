import Link from 'next/link';
import { PartyPopper, PlusCircle, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <PartyPopper className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              CelebrationHub
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/ai-planner">
                <Wand2 className="h-4 w-4" />
                <span className="hidden sm:inline ml-2">AI Planner</span>
              </Link>
            </Button>
            <Button className="hidden sm:flex">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Event
            </Button>
             <Button size="icon" className="sm:hidden">
              <PlusCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
