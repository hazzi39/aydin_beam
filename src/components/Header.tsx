import { Beaker, Instagram, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Header = () => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Content', href: '#content' },
    { name: 'Services', href: '#services' },
  ];

  const interactiveClasses = "transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className={`flex items-center gap-2 rounded-md ${interactiveClasses}`}>
          <Beaker className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">AydinBeam</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium text-muted-foreground transition-colors hover:text-primary rounded-md ${interactiveClasses}`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" size="icon" asChild className={interactiveClasses}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild className={interactiveClasses}>
            <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">Book a Call</a>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className={`md:hidden ${interactiveClasses}`}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 py-6">
              <a href="#" className={`flex items-center gap-2 mb-4 rounded-md ${interactiveClasses}`}>
                <Beaker className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">AydinBeam</span>
              </a>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-lg font-medium rounded-md ${interactiveClasses}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                 <Button asChild className={interactiveClasses}>
                    <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">Book a Call</a>
                </Button>
                <Button variant="outline" asChild className={interactiveClasses}>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <Instagram className="h-4 w-4" />
                        <span>Instagram</span>
                    </a>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
