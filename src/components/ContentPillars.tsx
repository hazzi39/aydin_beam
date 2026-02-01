import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Code, BrainCircuit, Building2 } from 'lucide-react';

const ContentPillars = () => {
  const pillars = [
    {
      icon: <Code className="h-8 w-8 text-primary mb-4" />,
      title: 'The Technical Flex',
      description: 'Deep dives into complex structural engineering problems, showcasing practical, high-level expertise. We\'ll explore advanced analysis, material science, and innovative design techniques.',
    },
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary mb-4" />,
      title: 'The Logic',
      description: 'Explaining the "why" behind the codes and principles. We move beyond formulas to build a first-principles understanding of structural behavior, making you a more intuitive and effective engineer.',
    },
    {
      icon: <Building2 className="h-8 w-8 text-primary mb-4" />,
      title: 'Landmark Projects',
      description: 'Case studies and analysis of significant structures from around the world. We\'ll deconstruct iconic projects to learn from their successes and challenges, applying those lessons to our own work.',
    },
  ];

  return (
    <section id="content" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold">Content Pillars</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Building Knowledge on Instagram</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My content is structured around three core pillars to provide comprehensive and engaging insights for engineers at every career stage.
            </p>
          </div>
        </div>
        <div className="@container">
          <div className="grid gap-6 md:grid-cols-2 @5xl:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="flex flex-col shadow-soft-md transition-all duration-300 hover:shadow-soft-lg hover:scale-[1.02]">
                <CardHeader>
                  {pillar.icon}
                  <CardTitle>{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{pillar.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentPillars;
