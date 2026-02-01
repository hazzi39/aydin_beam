import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Hero = () => {
  const interactiveClasses = "transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Building Stronger Engineers, From First Principles
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              I'm Aydin, a PhD-level structural engineer and global technical specialist. My mission is to mentor the next generation of engineers, demystifying complex concepts and fostering true technical excellence.
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button size="lg" asChild className={interactiveClasses}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
            </Button>
            <Button size="lg" variant="outline" asChild className={interactiveClasses}>
              <a href="#about">Learn More</a>
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-center">
            <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-primary/10 shadow-soft-xl">
                <AvatarImage src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="AydinBeam" />
                <AvatarFallback>AB</AvatarFallback>
            </Avatar>
        </div>
      </div>
    </section>
  );
};

export default Hero;
