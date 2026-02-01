import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

const CTA = () => {
  const interactiveClasses = "transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center flex flex-col items-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Ready to Elevate Your Engineering Career?
        </h2>
        <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl mt-4">
          Join a community of forward-thinking engineers. Follow me on Instagram for daily insights, technical tips, and career advice.
        </p>
        <div className="mt-6">
          <Button size="lg" variant="secondary" asChild className={interactiveClasses}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Instagram className="h-5 w-5" />
              Follow @AydinBeam
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
