import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AIPlannerClient } from "@/components/ai-planner-client";

export default function AIPlannerPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'ai-planner-hero');

  return (
    <>
      <section className="relative w-full border-b bg-secondary/50">
         <div className="container mx-auto px-4 py-12 md:py-20 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
                AI Party Idea Generator
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Stuck in a creative rut? Describe your event and let our AI brainstorm brilliant ideas for themes, activities, food, and decorations.
            </p>
         </div>
         {heroImage && <Image 
            src={heroImage.imageUrl} 
            alt={heroImage.description} 
            data-ai-hint={heroImage.imageHint}
            fill
            className="absolute inset-0 z-[-1] h-full w-full object-cover opacity-10"
         />}
      </section>

      <section className="container mx-auto px-4 py-12">
        <AIPlannerClient />
      </section>
    </>
  );
}
