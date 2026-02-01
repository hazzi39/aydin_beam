import { Award, Users, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold">About Me</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">The Friendly Expert</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              After years in a high-level role at a global consulting firm, I've seen where engineers get stuck. My goal is to bridge the gap between academic theory and real-world application, helping you build a career on a solid technical foundation, not just project management spreadsheets. This is my act of professional stewardship.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
          <div className="grid gap-2 text-center p-6 rounded-lg transition-all duration-300 hover:bg-accent/50 hover:shadow-soft-md">
            <Award className="h-10 w-10 mx-auto text-primary" />
            <h3 className="text-lg font-bold">PhD-Level Authority</h3>
            <p className="text-sm text-muted-foreground">
              Content grounded in deep academic knowledge and extensive practical experience on landmark projects.
            </p>
          </div>
          <div className="grid gap-2 text-center p-6 rounded-lg transition-all duration-300 hover:bg-accent/50 hover:shadow-soft-md">
            <Users className="h-10 w-10 mx-auto text-primary" />
            <h3 className="text-lg font-bold">Peer-to-Peer Tone</h3>
            <p className="text-sm text-muted-foreground">
              Approachable, non-pretentious, and collaborative. We're all here to learn and grow together.
            </p>
          </div>
          <div className="grid gap-2 text-center p-6 rounded-lg transition-all duration-300 hover:bg-accent/50 hover:shadow-soft-md">
            <Target className="h-10 w-10 mx-auto text-primary" />
            <h3 className="text-lg font-bold">Championing Excellence</h3>
            <p className="text-sm text-muted-foreground">
              All content is designed to be "corporate-safe" and framed as a positive contribution to the engineering profession.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
