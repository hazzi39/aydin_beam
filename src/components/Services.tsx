import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Wrench } from 'lucide-react';

const Services = () => {
  const interactiveClasses = "transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold">Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Accelerate Your Technical Growth</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Ready to move beyond the basics? I offer services designed to deepen your expertise and help you stand out.
            </p>
          </div>
        </div>
        <div className="@container">
          <div className="grid gap-8 @3xl:grid-cols-2 max-w-4xl mx-auto">
            <Card className="flex flex-col shadow-soft-md transition-all duration-300 hover:shadow-soft-lg">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Mic className="h-8 w-8 text-primary" />
                  <CardTitle>1:1 Coaching Calls</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Personalized mentoring sessions to tackle your specific challenges, review your work, and chart a path for technical career growth. Avoid the "Project Management trap" and become the go-to technical expert on your team.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className={`w-full ${interactiveClasses}`}>
                  <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">Book a Free Intro Call</a>
                </Button>
              </CardFooter>
            </Card>
            <Card className="flex flex-col shadow-soft-md transition-all duration-300 hover:shadow-soft-lg border-dashed">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Wrench className="h-8 w-8 text-primary" />
                  <CardTitle>Engineering Tools</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  A suite of powerful, intuitive structural engineering tools is under development. These resources will streamline your workflows and enhance your design capabilities. Coming soon to dummymembers.com.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full" disabled>
                  Coming Soon
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
